import Link from "next/link";
import { Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { ContactForm } from "@/components/contact-form";
import { SectionHeading } from "@/components/shared/section-heading";
import { whatsappUrl } from "@/components/shared/whatsapp-fallback";
import { GOOGLE_BUSINESS_MAPS_URL } from "@/lib/site-config";

const LINK = "flex min-h-11 items-center font-semibold text-primary underline-offset-4 hover:underline";

export function ProcessPortal() {
  return (
    <section className="border-t border-slate-200 bg-white py-10 md:py-16">
      <div className="container mx-auto grid gap-8 px-4 md:px-8 lg:grid-cols-[2fr_3fr]">
        <div>
          <SectionHeading title="Consulte su caso.">
            Cuéntenos qué ocurre. Le diremos qué pasos puede dar y, si hace falta un trabajo técnico, le enviaremos un presupuesto previo.
          </SectionHeading>
          <address className="space-y-1 text-sm not-italic text-slate-700">
            <div className="flex items-center gap-3">
              <Phone className="h-5 w-5 shrink-0 text-accent" aria-hidden="true" />
              <a href="tel:+34665890608" className={LINK}>665 890 608</a>
            </div>
            <div className="flex items-center gap-3">
              <MessageCircle className="h-5 w-5 shrink-0 text-accent" aria-hidden="true" />
              <a href={whatsappUrl("Hola, quiero consultar un caso catastral o registral.")} target="_blank" rel="noopener noreferrer" className={LINK}>Escribir por WhatsApp</a>
            </div>
            <div className="flex items-center gap-3">
              <Mail className="h-5 w-5 shrink-0 text-accent" aria-hidden="true" />
              <a href="mailto:alberto@solucionescatastrales.app" className={LINK}><span>alberto@<wbr />solucionescatastrales.app</span></a>
            </div>
            <div className="flex items-center gap-3">
              <MapPin className="h-5 w-5 shrink-0 text-accent" aria-hidden="true" />
              <a href={GOOGLE_BUSINESS_MAPS_URL} target="_blank" rel="noopener noreferrer" className={LINK}>Calle Nueva nº 5, Andújar (Jaén)</a>
            </div>
            <p className="flex min-h-11 items-center gap-3">
              <Clock className="h-5 w-5 shrink-0 text-accent" aria-hidden="true" />
              Lunes a viernes, de 9:00 a 14:00 y de 17:00 a 20:00.
            </p>
          </address>
          <p className="mt-3 text-sm text-slate-700">
            ¿Ya sabe qué trabajo necesita?{" "}
            <Link href="/presupuesto" className="font-semibold text-primary underline underline-offset-4">Solicite el presupuesto paso a paso.</Link>
          </p>
        </div>
        <div id="tramites" className="scroll-mt-24 rounded-lg border border-slate-200 bg-slate-50 p-4 md:p-6">
          <ContactForm formName="tramites" />
        </div>
      </div>
    </section>
  );
}
