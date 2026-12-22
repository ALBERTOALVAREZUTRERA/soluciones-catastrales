export const FREE_TOOL_SUCCESS_EVENT = "free-tool-download-success";
const SESSION_SHOWN_KEY = "soluciones-catastrales-review-prompt-shown";

export interface FreeToolSuccessDetail {
  toolName: string;
}

export function trackAnalyticsEvent(
  eventName: string,
  params?: Record<string, string | number>,
) {
  if (typeof window === "undefined") return;
  const gtag = (window as Window & { gtag?: (...args: unknown[]) => void }).gtag;
  if (typeof gtag === "function") {
    gtag("event", eventName, params ?? {});
  }
}

/**
 * Evento de contacto que corresponde a un enlace, o null si no lo es.
 * Los wa.me sin número son botones de compartir y no cuentan.
 */
export function contactClickEvent(href: string) {
  if (href.startsWith("tel:")) return "phone_click";
  if (href.startsWith("mailto:")) return "email_click";
  if (/^https:\/\/wa\.me\/\d/.test(href)) return "whatsapp_click";
  return null;
}

/**
 * Notifica la descarga o exportación completada de una herramienta gratuita.
 * Muestra el diálogo voluntario de apoyo como máximo una vez por sesión.
 */
export function notifyFreeToolSuccess(toolName: string) {
  if (typeof window === "undefined") return;

  trackAnalyticsEvent("tool_download_complete", {
    tool_name: toolName,
    page_path: window.location.pathname,
  });

  try {
    if (window.sessionStorage.getItem(SESSION_SHOWN_KEY) === "1") {
      return;
    }
    window.sessionStorage.setItem(SESSION_SHOWN_KEY, "1");
  } catch {
    // Si sessionStorage no está disponible en navegación restringida, continúa sin persistir.
  }

  window.setTimeout(() => {
    window.dispatchEvent(
      new CustomEvent<FreeToolSuccessDetail>(FREE_TOOL_SUCCESS_EVENT, {
        detail: { toolName },
      }),
    );
  }, 650);
}
