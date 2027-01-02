"use client";

import { useState } from "react";
import { WhatsAppFallback } from "@/components/shared/whatsapp-fallback";
import { Button } from "@/components/ui/button";
import { trackAnalyticsEvent } from "@/lib/free-tool-feedback";
import { cleanReference, parsePhone } from "@/lib/contact-form";
import { HONORARIOS_DESDE, NECESIDADES, type NecesidadId, type Propiedad } from "@/data/honorarios";
import { Trees, Building2, MapPin, Calculator, FileWarning, LandPlot, AlertTriangle, Scale, CheckCircle2 } from "lucide-react";
import {
    HoneypotField,
    PrivacyConsent,
} from "@/components/shared/privacy-consent";

const PROPIEDADES: Record<Propiedad, string> = { rustica: "Rústica / Finca Agraria", urbana: "Urbana / Vivienda / Solar" };
const ICONOS = { escritura: Scale, linderos: AlertTriangle, ibi: Calculator, segregacion: LandPlot, notificacion: FileWarning, medicion: MapPin };

type QuizState = {
    property: Propiedad;
    need: NecesidadId;
    cadastralRef: string;
    phone: string;
    email: string;
    name: string;
};

const EMPTY: QuizState = { property: "rustica", need: "escritura", cadastralRef: "", phone: "", email: "", name: "" };

export function TopographyQuiz() {
    const [step, setStep] = useState(1);
    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState(false);
    const [privacyAccepted, setPrivacyAccepted] = useState(false);
    const [website, setWebsite] = useState("");
    const [submitError, setSubmitError] = useState("");
    const [phoneError, setPhoneError] = useState("");
    const [data, setData] = useState<QuizState>(EMPTY);
    const propertyType = PROPIEDADES[data.property];
    const need = NECESIDADES.find(({ id }) => id === data.need) ?? NECESIDADES[0];
    const desde = HONORARIOS_DESDE[data.need][data.property];

    const nextStep = () => setStep((prev) => Math.min(prev + 1, 3));
    const prevStep = () => setStep((prev) => Math.max(prev - 1, 1));

    const selectPropertyType = (property: Propiedad) => {
        setData({ ...data, property });
        nextStep();
    };

    const selectProblem = (id: NecesidadId) => {
        setData({ ...data, need: id });
        nextStep();
    };

    const submitQuiz = async (e: React.FormEvent) => {
        e.preventDefault();
        setSubmitError("");
        const phone = parsePhone(data.phone);
        if (!phone) {
            setPhoneError("Escriba un teléfono de nueve cifras. Si no es español, añada el prefijo del país.");
            document.getElementById("quiz-phone")?.focus();
            return;
        }
        setPhoneError("");
        setLoading(true);

        try {
            const payload = {
                name: data.name || "Sin nombre",
                email: data.email,
                phone,
                type: "Presupuesto desde la web",
                ref: data.cadastralRef,
                message: `Solicitud de presupuesto.
        
Tipo de Propiedad: ${propertyType}
Problema o Necesidad: ${need.texto}`,
                privacyAccepted,
                website,
            };

            const res = await fetch("/api/contact", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(payload)
            });

            const result = await res.json().catch(() => ({}));
            if (!res.ok) {
                throw new Error(result.error || "No se pudo enviar la solicitud.");
            }
            if (!website) trackAnalyticsEvent("generate_lead", { form_name: "cuestionario" });
            setSuccess(true);
        } catch (error) {
            setSubmitError(
                error instanceof Error
                    ? error.message
                    : "No se pudo enviar la solicitud. Inténtelo de nuevo.",
            );
        } finally {
            setLoading(false);
        }
    };

    if (success) {
        return (
            <section className="py-20 bg-blue-50/50">
                <div className="container mx-auto px-4 max-w-2xl text-center">
                    <div className="bg-white rounded-3xl p-10 shadow-xl border border-blue-100 animate-fade-in-up">
                        <div className="w-20 h-20 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-6">
                            <CheckCircle2 className="h-10 w-10 text-emerald-600" />
                        </div>
                        <h1 className="text-3xl font-bold text-primary mb-4 font-headline">Solicitud recibida.</h1>
                        <p className="text-lg text-slate-600 mb-8">
                            Hemos recibido los detalles de su finca <strong>{propertyType.toLowerCase()}</strong>. Revisaremos la información y contactaremos con usted para concretar la posible solución y su alcance en el teléfono <strong>{data.phone}</strong>.
                        </p>
                        <Button onClick={() => { setSuccess(false); setStep(1); setPrivacyAccepted(false); setWebsite(""); setData(EMPTY); }} variant="outline" className="border-accent text-accent hover:bg-accent hover:text-white">
                            Enviar otra solicitud
                        </Button>
                    </div>
                </div>
            </section>
        );
    }

    return (
        <section className="py-10 md:py-16">
            <div className="container mx-auto px-4 max-w-4xl">
                <div className="text-center mb-10">
                    <div className="inline-block bg-accent/10 px-4 py-1.5 rounded-full text-accent font-bold text-sm tracking-wide uppercase mb-4">
                        Presupuesto previo
                    </div>
                    <h1 className="text-3xl md:text-4xl font-bold font-headline text-primary mb-4">
                        Solicite el presupuesto de su trabajo.
                    </h1>
                    <p className="text-lg text-slate-600">Responda a tres preguntas para que podamos preparar una primera orientación sobre su caso.</p>
                </div>

                <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-slate-100">
                    {/* Progress Bar */}
                    <div className="h-2 w-full bg-slate-100">
                        <div className="h-full bg-accent transition-all duration-500 ease-in-out" style={{ width: `${(step / 3) * 100}%` }} />
                    </div>

                    <div className="p-8 md:p-12">
                        {step === 1 && (
                            <div className="animate-fade-in-up">
                                <h2 className="text-2xl font-bold text-slate-800 mb-6 text-center">Paso 1: ¿Qué tipo de propiedad tiene?</h2>
                                <div className="grid sm:grid-cols-2 gap-4">
                                    <button type="button" onClick={() => selectPropertyType("rustica")} className="group flex flex-col items-center p-8 bg-slate-50 hover:bg-blue-50 border-2 border-transparent hover:border-accent rounded-2xl transition-all h-full">
                                        <div className="bg-white p-4 rounded-full shadow-sm group-hover:shadow-md mb-4 group-hover:scale-110 transition-transform">
                                            <Trees className="h-8 w-8 text-emerald-600" />
                                        </div>
                                        <span className="font-bold text-slate-800 text-lg">Rústica / Finca Agraria</span>
                                        <span className="text-sm text-slate-500 mt-2 text-center">Olivos, secano, parcelas de cultivo</span>
                                    </button>
                                    <button type="button" onClick={() => selectPropertyType("urbana")} className="group flex flex-col items-center p-8 bg-slate-50 hover:bg-blue-50 border-2 border-transparent hover:border-accent rounded-2xl transition-all h-full">
                                        <div className="bg-white p-4 rounded-full shadow-sm group-hover:shadow-md mb-4 group-hover:scale-110 transition-transform">
                                            <Building2 className="h-8 w-8 text-blue-600" />
                                        </div>
                                        <span className="font-bold text-slate-800 text-lg">Urbana / Vivienda</span>
                                        <span className="text-sm text-slate-500 mt-2 text-center">Pisos, casas, solares urbanos</span>
                                    </button>
                                </div>
                            </div>
                        )}

                        {step === 2 && (
                            <div className="animate-fade-in-up">
                                <button type="button" onClick={prevStep} className="min-h-11 text-sm text-slate-500 hover:text-accent mb-4 block">← Volver al paso anterior</button>
                                <h2 className="text-2xl font-bold text-slate-800 mb-6 text-center">Paso 2: ¿Cuál es el problema u objetivo principal?</h2>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                    {NECESIDADES.map(({ id, texto }) => {
                                        const Icon = ICONOS[id];
                                        return (
                                            <button
                                                type="button"
                                                key={id}
                                                onClick={() => selectProblem(id)}
                                                className="flex items-center gap-4 p-4 text-left border rounded-xl hover:border-accent hover:bg-accent/5 transition-all w-full group"
                                            >
                                                <Icon className="h-5 w-5 text-slate-400 group-hover:text-accent shrink-0" aria-hidden="true" />
                                                <span className="font-medium text-slate-700 group-hover:text-primary">{texto}</span>
                                            </button>
                                        );
                                    })}
                                </div>
                            </div>
                        )}

                        {step === 3 && (
                            <div className="animate-fade-in-up max-w-lg mx-auto">
                                <button type="button" onClick={prevStep} className="min-h-11 text-sm text-slate-500 hover:text-accent mb-4 block">← Volver al paso anterior</button>
                                <h2 className="text-2xl font-bold text-slate-800 mb-6 text-center">Paso 3: su presupuesto.</h2>

                                <div className="mb-6 rounded-xl border border-slate-200 bg-slate-50 p-5 text-slate-700">
                                    <p className="text-sm">{propertyType}. {need.texto}.</p>
                                    {desde !== null && (
                                        <p className="mt-2 text-lg font-bold text-primary">Presupuesto orientativo estimado: desde {desde.toLocaleString("es-ES")} € + IVA.</p>
                                    )}
                                    <p className="mt-3 text-sm font-semibold text-primary">De qué depende el precio en su caso.</p>
                                    <ul className="mt-1 list-disc space-y-1 pl-5 text-sm">
                                        {[...need.factores, "Desplazamiento hasta la finca o el inmueble."].map((factor) => <li key={factor}>{factor}</li>)}
                                    </ul>
                                </div>

                                <p className="mb-4 font-semibold text-slate-800">Déjenos su teléfono para revisar gratis su referencia catastral y confirmarle el presupuesto cerrado exacto sin compromiso.</p>

                                <form onSubmit={submitQuiz} className="space-y-4">
                                    <div>
                                        <label htmlFor="quiz-name" className="block text-sm font-semibold text-slate-700 mb-1">Nombre (o empresa)</label>
                                        <input id="quiz-name" type="text" autoComplete="name" required minLength={2} maxLength={100} className="w-full border-2 border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:border-accent" value={data.name} onChange={(e) => setData({ ...data, name: e.target.value })} />
                                    </div>
                                    <div>
                                        <label htmlFor="quiz-phone" className="block text-sm font-semibold text-slate-700 mb-1">Teléfono móvil</label>
                                        <input id="quiz-phone" type="tel" autoComplete="tel" required maxLength={30} aria-invalid={Boolean(phoneError)} aria-describedby={phoneError ? "quiz-phone-error" : undefined} className="w-full border-2 border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:border-accent" value={data.phone} onChange={(e) => setData({ ...data, phone: e.target.value })} />
                                        {phoneError && <p id="quiz-phone-error" role="alert" className="mt-1 text-sm text-red-700">{phoneError}</p>}
                                    </div>
                                    <div>
                                        <label htmlFor="quiz-email" className="block text-sm font-semibold text-slate-700 mb-1">Correo electrónico (opcional)</label>
                                        <input id="quiz-email" type="email" autoComplete="email" maxLength={254} className="w-full border-2 border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:border-accent" value={data.email} onChange={(e) => setData({ ...data, email: e.target.value })} />
                                    </div>
                                    <div>
                                        <label htmlFor="quiz-cadastral-ref" className="block text-sm font-semibold text-slate-700 mb-1">Referencia catastral (opcional)</label>
                                        <input id="quiz-cadastral-ref" type="text" autoComplete="off" autoCapitalize="characters" spellCheck={false} className="w-full border-2 border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:border-accent" value={data.cadastralRef} onChange={(e) => setData({ ...data, cadastralRef: cleanReference(e.target.value) })} />
                                    </div>
                                    <HoneypotField
                                        id="quiz-website"
                                        value={website}
                                        onChange={setWebsite}
                                    />
                                    <PrivacyConsent
                                        id="quiz-privacy"
                                        checked={privacyAccepted}
                                        onCheckedChange={setPrivacyAccepted}
                                    />
                                    {submitError && (
                                        <p role="alert" className="text-sm text-red-600">
                                            {submitError}
                                        </p>
                                    )}
                                    {submitError && (
                                        <WhatsAppFallback
                                            lines={[
                                                `Tipo de propiedad: ${propertyType}`,
                                                `Necesidad: ${need.texto}`,
                                                `Teléfono: ${data.phone}`,
                                            ]}
                                        />
                                    )}

                                    <div className="pt-4">
                                        <Button type="submit" disabled={loading} aria-busy={loading} className="w-full h-14 bg-accent hover:bg-accent/90 text-white text-lg font-bold shadow-xl shadow-accent/20">
                                            {loading ? "Enviando…" : "Solicitar presupuesto"}
                                        </Button>
                                    </div>
                                </form>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </section>
    );
}
