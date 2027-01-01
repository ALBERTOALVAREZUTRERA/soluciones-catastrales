"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { trackAnalyticsEvent } from "@/lib/free-tool-feedback";
import { Download, BookOpen, CheckCircle2, ArrowRight } from "lucide-react";
import {
    HoneypotField,
    PrivacyConsent,
} from "@/components/shared/privacy-consent";

export function LeadMagnet() {
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);
    const [formData, setFormData] = useState({ name: "", contact: "" });
    const [privacyAccepted, setPrivacyAccepted] = useState(false);
    const [website, setWebsite] = useState("");
    const [submitError, setSubmitError] = useState("");

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);
        setSubmitError("");

        try {
            const res = await fetch('/api/lead-magnet', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    ...formData,
                    privacyAccepted,
                    website,
                }),
            });

            // Si falla el aviso interno (5xx) la guía se entrega igualmente.
            if (!res.ok && res.status < 500) {
                const result = await res.json().catch(() => ({}));
                throw new Error(result.error || "No se pudo procesar la solicitud.");
            }

            if (res.ok && !website) trackAnalyticsEvent("generate_lead", { form_name: "guia_gratuita" });
            setIsSuccess(true);
        } catch (error) {
            setSubmitError(
                error instanceof Error
                    ? error.message
                    : "No se pudo procesar la solicitud. Inténtelo de nuevo.",
            );
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <section id="guia-gratuita" className="py-16 relative overflow-hidden bg-slate-50">
            {/* Background Decorators */}
            <div className="absolute top-0 right-0 -mr-32 -mt-32 w-96 h-96 rounded-full bg-accent/10 blur-3xl point-events-none" />
            <div className="absolute bottom-0 left-0 -ml-32 -mb-32 w-80 h-80 rounded-full bg-blue-500/10 blur-3xl point-events-none" />

            <div className="container mx-auto px-4 md:px-8 relative z-10">
                <div className="bg-white rounded-3xl overflow-hidden shadow-2xl border flex flex-col lg:flex-row max-w-6xl mx-auto">

                    {/* Columna Izquierda: Texto y Beneficios */}
                    <div className="lg:w-3/5 p-8 md:p-12 lg:p-16 flex flex-col justify-center">
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-sm font-bold w-fit mb-6">
                            <BookOpen className="h-4 w-4" /> Guía gratuita
                        </div>

                        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold font-headline text-primary mb-6 leading-tight">
                            Los 5 errores catastrales que le hacen perder dinero <span className="text-accent underline decoration-4 underline-offset-4">(y cómo evitarlos)</span>
                        </h2>

                        <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                            Los errores de superficie, uso, antigüedad o linderos pueden aumentar el IBI y bloquear operaciones ante Notaría. Vea cómo revisar la información de su propiedad.
                        </p>

                        <ul className="space-y-4 mb-10">
                            {[
                                "Cómo detectar sobreprecios en el recibo del IBI.",
                                "Los requisitos del Notario para vender o heredar.",
                                "Qué hacer si su vecino ha movido la linde.",
                                "Cuándo es obligatorio el archivo GML y el IVGA."
                            ].map((benefit, idx) => (
                                <li key={idx} className="flex items-start gap-3">
                                    <CheckCircle2 className="h-6 w-6 text-accent shrink-0" />
                                    <span className="text-slate-700 font-medium">{benefit}</span>
                                </li>
                            ))}
                        </ul>

                        <div className="bg-slate-50 p-4 rounded-xl border border-slate-100 text-slate-600 text-sm border-l-4 border-l-primary">
                            Una revisión técnica permite comparar la realidad física, el recibo del IBI y la descripción catastral antes de iniciar una reclamación.
                        </div>
                    </div>

                    {/* Columna Derecha: Formulario */}
                    <div className="lg:w-2/5 bg-primary p-8 md:p-12 text-white flex flex-col justify-center relative">
                        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>

                        <div className="relative z-10">
                            {!isSuccess ? (
                                <>
                                    <div className="text-center mb-8">
                                        <h3 className="text-2xl font-bold mb-2">Descarga Inmediata</h3>
                                        <p className="text-blue-200 text-sm">Rellene el formulario para desbloquear la descarga inmediata del PDF.</p>
                                    </div>

                                    <form onSubmit={handleSubmit} className="space-y-4">
                                        <div>
                                            <label className="block text-sm font-medium text-blue-100 mb-1.5" htmlFor="name">Nombre completo</label>
                                            <input
                                                type="text"
                                                id="name"
                                                autoComplete="name"
                                                required
                                                maxLength={100}
                                                className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white placeholder-blue-300/50 focus:outline-none focus:ring-2 focus:ring-accent transition-all"
                                                placeholder="Ej: Laura García"
                                                value={formData.name}
                                                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                            />
                                        </div>

                                        <div>
                                            <label className="block text-sm font-medium text-blue-100 mb-1.5" htmlFor="contact">Teléfono o Email</label>
                                            <input
                                                type="text"
                                                id="contact"
                                                autoComplete="email"
                                                required
                                                maxLength={254}
                                                className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white placeholder-blue-300/50 focus:outline-none focus:ring-2 focus:ring-accent transition-all"
                                                placeholder="600 000 000 o email@ejemplo.com"
                                                value={formData.contact}
                                                onChange={(e) => setFormData({ ...formData, contact: e.target.value })}
                                            />
                                        </div>

                                        <HoneypotField
                                            id="lead-website"
                                            value={website}
                                            onChange={setWebsite}
                                        />
                                        <PrivacyConsent
                                            id="lead-privacy"
                                            checked={privacyAccepted}
                                            onCheckedChange={setPrivacyAccepted}
                                            tone="dark"
                                        />
                                        {submitError && (
                                            <p role="alert" className="text-sm text-red-200">
                                                {submitError}
                                            </p>
                                        )}

                                        <Button
                                            disabled={isSubmitting}
                                            aria-busy={isSubmitting}
                                            className="w-full bg-accent hover:bg-accent/90 text-white font-bold shadow-lg shadow-accent/20 h-14 text-base transition-all group"
                                        >
                                            {isSubmitting ? (
                                                <span className="flex items-center gap-2">
                                                    <svg className="animate-spin h-5 w-5 text-primary" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z"></path></svg>
                                                    Procesando...
                                                </span>
                                            ) : (
                                                <span className="flex items-center gap-2">
                                                    Recibir la guía gratuita <Download className="h-5 w-5 group-hover:translate-y-1 transition-transform" />
                                                </span>
                                            )}
                                        </Button>
                                    </form>
                                </>
                            ) : (
                                <div className="text-center py-10 animate-fade-in-up">
                                    <div className="w-20 h-20 bg-emerald-500 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg shadow-emerald-500/20">
                                        <CheckCircle2 className="h-10 w-10 text-white" />
                                    </div>
                                    <h3 className="text-2xl font-bold mb-3">Solicitud recibida.</h3>
                                    <p className="text-blue-100 mb-8 leading-relaxed">
                                        Hemos recibido su solicitud. Haga clic en el siguiente botón para descargar la guía gratuita de forma segura y al instante.
                                    </p>
                                    <div className="flex flex-col gap-4 max-w-xs mx-auto">
                                        <a
                                            href="/descargas/guia-supervivencia-catastral.pdf"
                                            download="Guia_Supervivencia_Catastro.pdf"
                                            className="w-full bg-emerald-700 hover:bg-emerald-600 text-white font-bold py-4 px-6 rounded-lg shadow-lg flex items-center justify-center gap-2 transition-all"
                                        >
                                            <Download className="h-5 w-5" /> Descargar PDF Ahora
                                        </a>
                                        <Button
                                            variant="outline"
                                            className="border-white/20 bg-transparent text-white hover:bg-white/10 hover:text-white inline-flex items-center font-bold px-8 pt-6 pb-6"
                                            onClick={() => {
                                                setIsSuccess(false);
                                                setPrivacyAccepted(false);
                                                setWebsite("");
                                            }}
                                        >
                                            Volver atrás
                                        </Button>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
}
