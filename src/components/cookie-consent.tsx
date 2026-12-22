"use client";

import { useEffect } from "react";
import Link from "next/link";
import Script from "next/script";
import { Button } from "@/components/ui/button";
import { useCookieConsent } from "@/hooks/use-cookie-consent";
import { contactClickEvent, trackAnalyticsEvent } from "@/lib/free-tool-feedback";

const GA_ID = "G-SJB5J4ZTW7";

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

export function AnalyticsScripts() {
  const { consent } = useCookieConsent();

  useEffect(() => {
    if (typeof window === "undefined" || typeof window.gtag !== "function") {
      return;
    }
    if (consent === "accepted") {
      window.gtag("consent", "update", {
        analytics_storage: "granted",
        ad_storage: "denied",
        ad_user_data: "denied",
        ad_personalization: "denied",
      });
    } else if (consent === "rejected") {
      window.gtag("consent", "update", {
        analytics_storage: "denied",
        ad_storage: "denied",
        ad_user_data: "denied",
        ad_personalization: "denied",
      });
    }
  }, [consent]);

  useEffect(() => {
    if (consent !== "accepted") return;
    const onClick = (event: MouseEvent) => {
      const link = event.target instanceof Element ? event.target.closest("a") : null;
      const eventName = link && contactClickEvent(link.href);
      // Solo la ruta: el enlace de WhatsApp puede llevar datos de la consulta.
      if (eventName) trackAnalyticsEvent(eventName, { page_path: window.location.pathname });
    };
    // En captura, para que ningún stopPropagation oculte el clic.
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, [consent]);

  if (consent !== "accepted") return null;

  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
        strategy="afterInteractive"
      />
      <Script id="google-analytics" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          window.gtag = gtag;
          gtag('consent', 'default', {
            analytics_storage: 'granted',
            ad_storage: 'denied',
            ad_user_data: 'denied',
            ad_personalization: 'denied'
          });
          gtag('js', new Date());
          gtag('config', '${GA_ID}', { anonymize_ip: true });
        `}
      </Script>
    </>
  );
}

export function CookieConsentBanner() {
  const { consent, updateConsent, resetConsent } = useCookieConsent();

  if (consent) {
    return (
      <button
        type="button"
        onClick={resetConsent}
        className="cookie-settings fixed bottom-3 left-3 z-[100] rounded-full border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-700 shadow-lg hover:bg-slate-50"
        aria-label="Cambiar configuración de cookies"
      >
        Cookies
      </button>
    );
  }

  return (
    <aside
      className="sticky bottom-3 z-[100] mx-auto my-3 w-[calc(100%-1.5rem)] max-w-3xl rounded-xl border border-slate-200 bg-white p-3 font-sans shadow-xl md:p-4"
      aria-label="Configuración de cookies"
    >
      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div className="flex max-w-xl flex-wrap items-center gap-x-1 text-xs leading-relaxed text-slate-700 md:text-sm">
          <p>Cookies técnicas.</p>
          <p>Analítica opcional de Google y Meta.</p>
          <Link
            href="/legal/cookies"
            className="font-semibold text-primary underline underline-offset-2"
          >
            Más información
          </Link>
        </div>
        <div className="flex shrink-0 flex-col gap-2 min-[400px]:flex-row min-[400px]:justify-center">
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => updateConsent("rejected")}
          >
            Rechazar opcionales
          </Button>
          <Button
            type="button"
            size="sm"
            className="bg-accent text-white hover:bg-accent/90"
            onClick={() => updateConsent("accepted")}
          >
            Aceptar analítica
          </Button>
        </div>
      </div>
    </aside>
  );
}
