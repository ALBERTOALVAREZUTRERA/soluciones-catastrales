"use client";

import { useEffect, useId, useRef, useState } from "react";
import { CheckCircle, Loader2, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { HoneypotField, PrivacyConsent } from "@/components/shared/privacy-consent";
import { WhatsAppFallback } from "@/components/shared/whatsapp-fallback";
import { MAX_BYTES_ENVIO, reducirImagen, revisarAdjuntos } from "@/lib/adjuntos";
import { cleanReference, parsePhone } from "@/lib/contact-form";
import { trackAnalyticsEvent } from "@/lib/free-tool-feedback";

const EMPTY = { name: "", phone: "", email: "", municipality: "", ref: "", message: "" };

/** Formulario de contacto único de la web. */
export function ContactForm({ formName }: { formName: string }) {
  const id = useId();
  const confirmationRef = useRef<HTMLDivElement>(null);
  const [data, setData] = useState(EMPTY);
  const [privacyAccepted, setPrivacyAccepted] = useState(false);
  const [website, setWebsite] = useState("");
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [phoneError, setPhoneError] = useState("");
  const [files, setFiles] = useState<File[]>([]);
  const [filesError, setFilesError] = useState("");
  const [submitError, setSubmitError] = useState("");

  // El aviso es más corto que el formulario: sin esto, la vista queda más abajo.
  useEffect(() => {
    if (!submitted) return;
    confirmationRef.current?.scrollIntoView({ block: "center" });
    confirmationRef.current?.focus({ preventScroll: true });
  }, [submitted]);

  const field = (key: keyof typeof EMPTY) => ({
    id: `${id}-${key}`,
    name: key,
    value: data[key],
    onChange: (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      setData((current) => ({ ...current, [key]: key === "ref" ? cleanReference(event.target.value) : event.target.value })),
  });

  const addFiles = (event: React.ChangeEvent<HTMLInputElement>) => {
    const next = [...files, ...Array.from(event.target.files ?? [])];
    event.target.value = "";
    const error = revisarAdjuntos(next);
    setFilesError(error ?? "");
    if (!error) setFiles(next);
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitError("");
    const phone = parsePhone(data.phone);
    if (!phone) {
      setPhoneError("Escriba un teléfono de nueve cifras. Si no es español, añada el prefijo del país.");
      document.getElementById(`${id}-phone`)?.focus();
      return;
    }
    setPhoneError("");
    setFilesError("");
    setLoading(true);

    try {
      const datos = JSON.stringify({
        name: data.name,
        phone,
        email: data.email,
        type: "Consulta desde la web",
        municipality: data.municipality,
        ref: data.ref,
        message: data.message,
        privacyAccepted,
        website,
      });
      let request: RequestInit = { headers: { "Content-Type": "application/json" }, body: datos };
      if (files.length > 0) {
        const adjuntos = await Promise.all(files.map(reducirImagen));
        if (adjuntos.reduce((total, file) => total + file.size, 0) > MAX_BYTES_ENVIO) {
          setFilesError("Los archivos ocupan demasiado para enviarlos juntos. Quite alguno y mándelo después por WhatsApp o por correo electrónico.");
          return;
        }
        const form = new FormData();
        form.append("datos", datos);
        for (const file of adjuntos) form.append("adjuntos", file);
        request = { body: form };
      }
      const res = await fetch("/api/contact", { method: "POST", ...request });
      if (!res.ok) {
        const result = await res.json().catch(() => ({}));
        throw new Error(result.error || "No se pudo enviar la consulta.");
      }
      if (!website) trackAnalyticsEvent("generate_lead", { form_name: formName });
      setSubmitted(true);
      setData(EMPTY);
      setFiles([]);
      setPrivacyAccepted(false);
      setWebsite("");
    } catch (error) {
      setSubmitError(
        error instanceof Error && !(error instanceof TypeError)
          ? error.message
          : "No se pudo enviar la consulta. Compruebe la conexión e inténtelo de nuevo.",
      );
    } finally {
      setLoading(false);
    }
  };

  if (submitted) {
    return (
      <div ref={confirmationRef} tabIndex={-1} role="status" className="space-y-3 py-6 text-center outline-none">
        <CheckCircle className="mx-auto h-12 w-12 text-accent" aria-hidden="true" />
        <p className="text-xl font-bold text-primary">Consulta recibida.</p>
        <p className="text-slate-700">Alberto Álvarez la revisará personalmente y se pondrá en contacto con usted.</p>
        <Button type="button" variant="outline" className="h-11" onClick={() => setSubmitted(false)}>
          Enviar otra consulta
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="relative space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-1.5">
          <Label htmlFor={`${id}-name`}>Nombre</Label>
          <Input {...field("name")} autoComplete="name" className="h-11" required minLength={2} maxLength={100} />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor={`${id}-phone`}>Teléfono de contacto</Label>
          <Input
            {...field("phone")}
            type="tel"
            autoComplete="tel"
            className="h-11"
            required
            maxLength={30}
            aria-invalid={Boolean(phoneError)}
            aria-describedby={phoneError ? `${id}-phone-error` : undefined}
          />
          {phoneError && <p id={`${id}-phone-error`} role="alert" className="text-sm text-red-700">{phoneError}</p>}
        </div>
        <div className="space-y-1.5">
          <Label htmlFor={`${id}-email`}>Correo electrónico (opcional)</Label>
          <Input {...field("email")} type="email" autoComplete="email" className="h-11" maxLength={254} />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor={`${id}-municipality`}>Municipio de la finca</Label>
          <Input {...field("municipality")} autoComplete="off" className="h-11" required minLength={2} maxLength={100} />
        </div>
        <div className="space-y-1.5 sm:col-span-2">
          <Label htmlFor={`${id}-ref`}>Referencia catastral (opcional)</Label>
          <Input {...field("ref")} autoComplete="off" autoCapitalize="characters" spellCheck={false} className="h-11" />
        </div>
      </div>
      <div className="space-y-1.5">
        <Label htmlFor={`${id}-message`}>Descripción del problema</Label>
        <Textarea {...field("message")} className="min-h-24" required minLength={5} maxLength={4000} aria-describedby={`${id}-message-help`} />
        <p id={`${id}-message-help`} className="text-xs text-slate-600">No incluya documentos de identidad ni datos especialmente sensibles.</p>
      </div>
      <div className="space-y-1.5">
        <Label htmlFor={`${id}-files`}>Adjuntar recibo de IBI, carta de Catastro, nota simple o plano (opcional)</Label>
        <input
          id={`${id}-files`}
          type="file"
          multiple
          accept=".pdf,.jpg,.jpeg,.png"
          onChange={addFiles}
          disabled={loading}
          aria-invalid={Boolean(filesError)}
          aria-describedby={`${id}-files-help${filesError ? ` ${id}-files-error` : ""}`}
          className="block w-full text-sm text-slate-700 file:mr-3 file:min-h-11 file:cursor-pointer file:rounded-md file:border file:border-solid file:border-primary/30 file:bg-white file:px-4 file:font-semibold file:text-primary"
        />
        {files.length > 0 && (
          <ul className="space-y-1">
            {files.map((file, index) => (
              <li key={`${file.name}-${index}`} className="flex items-center justify-between gap-2 rounded border border-slate-200 bg-white pl-3 text-sm text-slate-700">
                <span className="min-w-0 truncate">{file.name}</span>
                <button
                  type="button"
                  aria-label={`Quitar ${file.name}`}
                  disabled={loading}
                  onClick={() => { setFiles(files.filter((_, i) => i !== index)); setFilesError(""); }}
                  className="flex h-11 w-11 shrink-0 items-center justify-center text-slate-600 hover:text-red-700"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </li>
            ))}
          </ul>
        )}
        {filesError && <p id={`${id}-files-error`} role="alert" className="text-sm text-red-700">{filesError}</p>}
        <p id={`${id}-files-help`} className="text-xs text-slate-600">
          Hasta tres archivos PDF, JPG o PNG de 10 MB como máximo. Puede tapar antes los datos que no quiera mostrar, como el DNI o la cuenta bancaria. Solo se usan para estudiar su consulta.
        </p>
      </div>
      <HoneypotField id={`${id}-website`} value={website} onChange={setWebsite} />
      <PrivacyConsent id={`${id}-privacy`} checked={privacyAccepted} onCheckedChange={setPrivacyAccepted} />
      {submitError && (
        <div>
          <p role="alert" className="text-sm text-red-700">{submitError}</p>
          <WhatsAppFallback
            lines={[
              `Nombre: ${data.name}`,
              `Teléfono: ${data.phone}`,
              `Municipio: ${data.municipality}`,
              data.ref ? `Referencia catastral: ${data.ref}` : "",
              `Consulta: ${data.message}`,
            ]}
          />
        </div>
      )}
      <Button type="submit" size="lg" className="w-full bg-accent font-bold text-white hover:bg-accent/90" disabled={loading} aria-busy={loading}>
        {loading ? <><Loader2 className="animate-spin" aria-hidden="true" /> Enviando…</> : "Solicitar primera orientación"}
      </Button>
    </form>
  );
}
