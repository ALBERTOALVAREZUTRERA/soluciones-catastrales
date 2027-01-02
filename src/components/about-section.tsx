import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ProfilePhoto } from "@/components/profile-photo";
import { COLEGIACION } from "@/lib/legal-config";

export function AboutSection() {
  return (
    <section className="border-y border-slate-200 bg-slate-50 py-10 md:py-16">
      <div className="container mx-auto flex items-start gap-4 px-4 md:items-center md:gap-10 md:px-8">
        <ProfilePhoto />
        <div className="max-w-2xl">
          <h2 className="font-headline text-2xl font-bold text-primary md:text-3xl">Alberto Álvarez Utrera.</h2>
          <p className="mt-1 font-semibold text-accent">Ingeniero Técnico Forestal.</p>
          {COLEGIACION && <p className="text-sm text-slate-700">{COLEGIACION}</p>}
          <p className="mt-3 text-slate-700">
            Trabajo en topografía, Catastro, Registro de la Propiedad e informes periciales. Tengo el despacho en Andújar y atiendo cada consulta personalmente.
          </p>
          <Button variant="outline" className="mt-4 h-auto min-h-11 whitespace-normal border-primary/30 font-bold text-primary" asChild>
            <Link href="/sobre-mi">Conocer mi trayectoria profesional</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
