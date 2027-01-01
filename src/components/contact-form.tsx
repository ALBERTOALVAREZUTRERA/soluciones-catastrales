"use client";

import { useEffect, useId, useRef, useState } from "react";
import { CheckCircle, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { HoneypotField, PrivacyConsent } from "@/components/shared/privacy-consent";
import { WhatsAppFallback } from "@/components/shared/whatsapp-fallback";
import { cleanReference, parseContact } from "@/lib/contact-form";
import { trackAnalyticsEvent } from "@/lib/free-tool-feedback";

const EMPTY = { name: "", contact: "", municipality: "", ref: "", message: "" };

/** Formulario de contacto único de la web. */
export function ContactForm({ formName }: { formName: string }) {
  const id = useId();
  const confirmationRef = useRef<HTMLDivElement>(null);
  const [data, setData] = useState(EMPTY);
  const [privacyAccepted, setPrivacyAccepted] = useState(false);
  const [website, setWebsite] = useState("");
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [contactError, setContactError] = useState("");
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

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitError("");
    const contact = parseContact(data.contact);
    if (!contact) {
      setContactError("Escriba un teléfono de al menos nueve cifras o un correo electrónico completo.");
      document.getElementById(`${id}-contact`)?.focus();
      return;
    }
    setContactError("");
    setLoading(true);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: data.name,
          ...contact,
          type: "Consulta desde la web",
          municipality: data.municipality,
          ref: data.ref,
          message: data.message,
          privacyAccepted,
          website,
        }),
      });
      if (!res.ok) {
        const result = await res.json().catch(() => ({}));
        throw new Error(result.error || "No se pudo enviar la consulta.");
      }
      if (!website) trackAnalyticsEvent("generate_lead", { form_name: formName });
      setSubmitted(true);
      setData(EMPTY);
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
          <Label htmlFor={`${id}-contact`}>Teléfono o correo electrónico</Label>
          <Input
            {...field("contact")}
            autoComplete="tel"
            className="h-11"
            required
            maxLength={254}
            aria-invalid={Boolean(contactError)}
            aria-describedby={contactError ? `${id}-contact-error` : undefined}
          />
          {contactError && <p id={`${id}-contact-error`} role="alert" className="text-sm text-red-700">{contactError}</p>}
        </div>
        <div className="space-y-1.5">
          <Label htmlFor={`${id}-municipality`}>Municipio de la finca</Label>
          <Input {...field("municipality")} autoComplete="off" className="h-11" required minLength={2} maxLength={100} />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor={`${id}-ref`}>Referencia catastral (opcional)</Label>
          <Input {...field("ref")} autoComplete="off" autoCapitalize="characters" spellCheck={false} className="h-11" />
        </div>
      </div>
      <div className="space-y-1.5">
        <Label htmlFor={`${id}-message`}>Descripción del problema</Label>
        <Textarea {...field("message")} className="min-h-24" required minLength={5} maxLength={4000} aria-describedby={`${id}-message-help`} />
        <p id={`${id}-message-help`} className="text-xs text-slate-600">No incluya documentos de identidad ni datos especialmente sensibles.</p>
      </div>
      <HoneypotField id={`${id}-website`} value={website} onChange={setWebsite} />
      <PrivacyConsent id={`${id}-privacy`} checked={privacyAccepted} onCheckedChange={setPrivacyAccepted} />
      {submitError && (
        <div>
          <p role="alert" className="text-sm text-red-700">{submitError}</p>
          <WhatsAppFallback
            lines={[
              `Nombre: ${data.name}`,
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
