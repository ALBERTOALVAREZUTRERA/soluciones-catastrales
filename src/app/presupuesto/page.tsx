import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { WhatsAppButton } from "@/components/whatsapp-button";
import { TopographyQuiz } from "@/components/topography-quiz";
import { createPageMetadata } from "@/lib/site-config";

export const metadata = createPageMetadata({
  title: "Presupuesto de topografía y trámites catastrales",
  description:
    "Indique el tipo de finca y el trabajo que necesita, y solicite un presupuesto previo y sin compromiso de topografía, Catastro o Registro de la Propiedad en Jaén y Andalucía.",
  path: "/presupuesto",
});

export default function PresupuestoPage() {
  return (
    <main id="contenido-principal" tabIndex={-1} className="min-h-screen bg-slate-50 font-body">
      <Navbar />
      <TopographyQuiz />
      <Footer />
      <WhatsAppButton />
    </main>
  );
}
