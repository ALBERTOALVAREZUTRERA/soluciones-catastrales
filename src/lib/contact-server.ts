import nodemailer from "nodemailer";
import { isIP } from "node:net";
import { z } from "zod";
import { MAX_ADJUNTOS, MAX_BYTES_ENVIO } from "@/lib/adjuntos";

const MAX_REQUEST_BYTES = 16 * 1024;
/** Adjuntos, datos y cabeceras del formulario multiparte. */
const MAX_MULTIPART_BYTES = MAX_BYTES_ENVIO + 64 * 1024;
const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000;
const RATE_LIMIT_MAX_REQUESTS = 5;
const RATE_LIMIT_MAX_ENTRIES = 10_000;
const RATE_LIMIT_CLEANUP_INTERVAL_MS = 60 * 1000;

type RateLimitEntry = {
  count: number;
  resetAt: number;
};

export type RateLimitResult = {
  allowed: boolean;
  limit: number;
  remaining: number;
  resetAfterSeconds: number;
  retryAfterSeconds: number;
};

declare global {
  // eslint-disable-next-line no-var
  var contactRateLimitStore: Map<string, RateLimitEntry> | undefined;
  // eslint-disable-next-line no-var
  var contactRateLimitLastCleanup: number | undefined;
}

const rateLimitStore =
  globalThis.contactRateLimitStore ??
  (globalThis.contactRateLimitStore = new Map<string, RateLimitEntry>());

const optionalEmail = z.union([
  z.string().trim().email("El email no es válido").max(254),
  z.literal(""),
]);

export const contactRequestSchema = z
  .object({
    name: z.string().trim().min(2).max(100),
    email: optionalEmail.default(""),
    phone: z.string().trim().max(30).default(""),
    type: z.string().trim().min(2).max(120),
    municipality: z.string().trim().max(100).default(""),
    ref: z
      .string()
      .trim()
      .max(20)
      .regex(/^[A-Za-z0-9]*$/, "La referencia catastral no es válida")
      .default(""),
    message: z.string().trim().min(5).max(4_000),
    privacyAccepted: z.literal(true),
    website: z.string().max(200).default(""),
  })
  .strict()
  .refine((data) => Boolean(data.email || data.phone), {
    message: "Debe indicar un email o teléfono de contacto",
    path: ["email"],
  });

export const leadMagnetRequestSchema = z
  .object({
    name: z.string().trim().min(2).max(100),
    contact: z.string().trim().min(5).max(254),
    privacyAccepted: z.literal(true),
    website: z.string().max(200).default(""),
  })
  .strict();

export class ContactRequestError extends Error {
  constructor(
    message: string,
    public readonly status: number,
  ) {
    super(message);
  }
}

const mimeOf = (req: Request) =>
  req.headers.get("content-type")?.split(";")[0].trim().toLowerCase();

async function readLimitedBytes(req: Request, maxBytes: number, mime: string, mimeError: string) {
  const contentLength = Number(req.headers.get("content-length") || "0");
  if (contentLength > maxBytes) {
    throw new ContactRequestError("La solicitud es demasiado grande.", 413);
  }

  if (req.headers.get("sec-fetch-site") === "cross-site") {
    throw new ContactRequestError("Origen no permitido.", 403);
  }
  if (mimeOf(req) !== mime) {
    throw new ContactRequestError(mimeError, 415);
  }

  const reader = req.body?.getReader();
  if (!reader) throw new ContactRequestError("Falta el contenido.", 400);
  const chunks: Uint8Array[] = [];
  let bytes = 0;
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      bytes += value.byteLength;
      if (bytes > maxBytes) {
        void reader.cancel().catch(() => undefined);
        throw new ContactRequestError("La solicitud es demasiado grande.", 413);
      }
      chunks.push(value);
    }
  } finally {
    reader.releaseLock();
  }
  return Buffer.concat(chunks);
}

function parseJson(text: string): unknown {
  try {
    return JSON.parse(text);
  } catch {
    throw new ContactRequestError("El contenido enviado no es válido.", 400);
  }
}

export async function readLimitedJson(req: Request): Promise<unknown> {
  const body = await readLimitedBytes(req, MAX_REQUEST_BYTES, "application/json", "Se requiere contenido JSON.");
  return parseJson(body.toString("utf8"));
}

export type Adjunto = { filename: string; content: Buffer; contentType: string };

/** El tipo se decide por los primeros bytes, no por el nombre ni por lo que declare el navegador. */
function detectarTipo(content: Buffer) {
  if (content.subarray(0, 5).toString("latin1") === "%PDF-") return { ext: "pdf", contentType: "application/pdf" };
  if (content.subarray(0, 3).equals(Buffer.from([0xff, 0xd8, 0xff]))) return { ext: "jpg", contentType: "image/jpeg" };
  if (content.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]))) return { ext: "png", contentType: "image/png" };
  return null;
}

/** Lee el formulario: JSON, o multiparte con «datos» (JSON) y hasta tres «adjuntos». */
export async function readContactRequest(req: Request): Promise<{ body: unknown; adjuntos: Adjunto[] }> {
  if (mimeOf(req) !== "multipart/form-data") return { body: await readLimitedJson(req), adjuntos: [] };

  const bytes = await readLimitedBytes(req, MAX_MULTIPART_BYTES, "multipart/form-data", "Formato no admitido.");
  const form = await new Response(new Uint8Array(bytes), {
    headers: { "content-type": req.headers.get("content-type") ?? "" },
  }).formData().catch(() => {
    throw new ContactRequestError("El contenido enviado no es válido.", 400);
  });

  const datos = form.get("datos");
  if (typeof datos !== "string" || datos.length > MAX_REQUEST_BYTES) {
    throw new ContactRequestError("El contenido enviado no es válido.", 400);
  }
  const files = form.getAll("adjuntos");
  if (files.length > MAX_ADJUNTOS) {
    throw new ContactRequestError(`Puede adjuntar un máximo de ${MAX_ADJUNTOS} archivos.`, 400);
  }

  const adjuntos = await Promise.all(files.map(async (file, index) => {
    const content = typeof file === "string" ? null : Buffer.from(await file.arrayBuffer());
    const tipo = content && detectarTipo(content);
    if (typeof file === "string" || !content || !tipo) {
      throw new ContactRequestError("Solo se admiten archivos PDF, JPG o PNG.", 415);
    }
    const base = file.name.replace(/\.[^.]*$/, "").replace(/[^\p{L}\p{N} _-]/gu, "_").trim().slice(0, 80);
    return { filename: `${base || `adjunto-${index + 1}`}.${tipo.ext}`, content, contentType: tipo.contentType };
  }));
  return { body: parseJson(datos), adjuntos };
}

export function isHoneypotFilled(body: unknown): boolean {
  if (!body || typeof body !== "object") return false;
  const website = (body as Record<string, unknown>).website;
  return typeof website === "string" && website.trim().length > 0;
}

export function checkRateLimit(
  req: Request,
  bucket: string,
): RateLimitResult {
  const now = Date.now();
  const lastCleanup = globalThis.contactRateLimitLastCleanup || 0;
  if (now - lastCleanup >= RATE_LIMIT_CLEANUP_INTERVAL_MS) {
    for (const [key, entry] of rateLimitStore) {
      if (entry.resetAt <= now) rateLimitStore.delete(key);
    }
    globalThis.contactRateLimitLastCleanup = now;
  }

  const forwardedFor = req.headers.get("x-forwarded-for")
    ?.split(",")[0]
    ?.trim();
  const realIp = req.headers.get("x-real-ip")?.trim();
  const clientIp = [forwardedFor, realIp].find((value) => value && isIP(value))
    || "unknown";
  const key = `${bucket}:${clientIp}`;
  const current = rateLimitStore.get(key);

  if (!current || current.resetAt <= now) {
    if (!current && rateLimitStore.size >= RATE_LIMIT_MAX_ENTRIES) {
      const oldestKey = rateLimitStore.keys().next().value;
      if (oldestKey) rateLimitStore.delete(oldestKey);
    }
    const resetAt = now + RATE_LIMIT_WINDOW_MS;
    rateLimitStore.set(key, {
      count: 1,
      resetAt,
    });
    return {
      allowed: true,
      limit: RATE_LIMIT_MAX_REQUESTS,
      remaining: RATE_LIMIT_MAX_REQUESTS - 1,
      resetAfterSeconds: Math.ceil(RATE_LIMIT_WINDOW_MS / 1000),
      retryAfterSeconds: 0,
    };
  }

  const resetAfterSeconds = Math.max(
    1,
    Math.ceil((current.resetAt - now) / 1000),
  );
  if (current.count >= RATE_LIMIT_MAX_REQUESTS) {
    return {
      allowed: false,
      limit: RATE_LIMIT_MAX_REQUESTS,
      remaining: 0,
      resetAfterSeconds,
      retryAfterSeconds: resetAfterSeconds,
    };
  }

  current.count += 1;
  return {
    allowed: true,
    limit: RATE_LIMIT_MAX_REQUESTS,
    remaining: RATE_LIMIT_MAX_REQUESTS - current.count,
    resetAfterSeconds,
    retryAfterSeconds: 0,
  };
}

export function rateLimitHeaders(result: RateLimitResult) {
  return {
    "RateLimit-Limit": String(result.limit),
    "RateLimit-Remaining": String(result.remaining),
    "RateLimit-Reset": String(result.resetAfterSeconds),
    ...(result.allowed
      ? {}
      : { "Retry-After": String(result.retryAfterSeconds) }),
  };
}

export function escapeHtml(value: string): string {
  return value.replace(
    /[&<>"']/g,
    (character) =>
      ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;",
      })[character] || character,
  );
}

export function createMailTransport() {
  const user = process.env.EMAIL_USER;
  const pass = process.env.EMAIL_PASS;
  if (!user || !pass) {
    throw new ContactRequestError(
      "El servicio de correo no está configurado.",
      503,
    );
  }

  const port = Number(process.env.SMTP_PORT) || 465;
  const connectionTimeout = boundedMilliseconds(
    process.env.SMTP_CONNECTION_TIMEOUT_MS,
    10_000,
  );
  const greetingTimeout = boundedMilliseconds(
    process.env.SMTP_GREETING_TIMEOUT_MS,
    10_000,
  );
  const socketTimeout = boundedMilliseconds(
    process.env.SMTP_SOCKET_TIMEOUT_MS,
    30_000,
  );
  return nodemailer.createTransport({
    host: process.env.SMTP_HOST || "smtp.ionos.es",
    port,
    secure: port === 465,
    auth: { user, pass },
    connectionTimeout,
    greetingTimeout,
    socketTimeout,
    disableFileAccess: true,
    disableUrlAccess: true,
  });
}

function boundedMilliseconds(value: string | undefined, fallback: number) {
  const parsed = Number(value);
  return Number.isFinite(parsed) && parsed >= 1_000 && parsed <= 120_000
    ? parsed
    : fallback;
}

export function getMailAddresses() {
  const sender = process.env.EMAIL_USER;
  if (!sender) {
    throw new ContactRequestError(
      "El servicio de correo no está configurado.",
      503,
    );
  }

  return {
    sender,
    recipient: process.env.CONTACT_EMAIL || sender,
  };
}
