
"use client";

import Image from "next/image";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowRight, FileCheck, ShieldCheck } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

interface ServiceCardProps {
  title: string;
  description: string;
  imageUrl: string;
  imageAlt: string;
  imageHint: string;
  detailedContent?: {
    subtitle: string;
    points: string[];
    technicalNote: string;
  };
}

export function ServiceCard({ title, description, imageUrl, imageAlt, imageHint, detailedContent }: ServiceCardProps) {
  return (
    <Card className="group overflow-hidden border bg-white shadow-sm">
      <div className="relative h-48 w-full overflow-hidden">
        <Image
          src={imageUrl}
          alt={imageAlt}
          fill
          sizes="(min-width: 1024px) 400px, (min-width: 768px) 50vw, 100vw"
          className="object-cover"
          data-ai-hint={imageHint}
        />
        <div className="absolute inset-0 bg-primary/20 group-hover:bg-primary/10 transition-colors" />
      </div>
      <CardHeader className="pt-6">
        <CardTitle className="text-xl font-bold font-headline text-primary group-hover:text-accent transition-colors">
          {title}
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <p className="text-sm text-muted-foreground line-clamp-3">
          {description}
        </p>
        
        {detailedContent ? (
          <Dialog>
            <DialogTrigger asChild>
              <Button variant="link" className="p-0 text-accent font-semibold group-hover:translate-x-1 transition-transform">
                Ver detalle del Informe <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-4xl">
              <DialogHeader>
                <div className="flex items-center gap-2 text-accent mb-2">
                  <FileCheck className="h-6 w-6" />
                  <span className="text-xs font-bold uppercase tracking-widest">Documentación técnica</span>
                </div>
                <DialogTitle className="text-2xl md:text-3xl font-headline text-primary uppercase">
                  {title}
                </DialogTitle>
                <DialogDescription className="text-base text-muted-foreground pt-2">
                  {detailedContent.subtitle}
                </DialogDescription>
              </DialogHeader>
              
              <div className="mt-2 grid grid-cols-1 gap-6 md:grid-cols-2">
                <div className="relative h-44 overflow-hidden rounded-lg border bg-slate-50 md:h-full md:min-h-[320px]">
                  <Image
                    src={imageUrl}
                    alt={imageAlt}
                    fill
                    sizes="(min-width: 768px) 440px, 90vw"
                    className="object-contain p-4"
                  />
                </div>
                <div className="space-y-8">
                  <div className="space-y-4">
                    <h3 className="font-bold text-primary flex items-center gap-2 text-lg">
                      <ShieldCheck className="h-6 w-6 text-accent" /> Aspectos principales
                    </h3>
                    <ul className="space-y-4">
                      {detailedContent.points.map((point, i) => (
                        <li key={i} className="text-sm flex gap-3 text-muted-foreground leading-relaxed">
                          <span className="h-2 w-2 rounded-full bg-accent mt-1.5 shrink-0" />
                          {point}
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  <div className="p-5 bg-muted/50 rounded-xl border-l-4 border-accent shadow-sm">
                    <p className="text-xs italic text-primary font-medium leading-relaxed">
                      "{detailedContent.technicalNote}"
                    </p>
                  </div>

                  <div className="flex flex-col gap-3">
                    <Button className="h-12 w-full bg-primary px-3 text-base font-bold hover:bg-primary/90" asChild>
                      <a href="/#tramites">Solicitar evaluación técnica</a>
                    </Button>
                    <p className="text-xs text-center text-muted-foreground">
                      El alcance, los formatos de entrega y la necesidad de visado se confirman tras revisar el expediente.
                    </p>
                  </div>
                </div>
              </div>
            </DialogContent>
          </Dialog>
        ) : (
          <Button variant="link" className="p-0 text-accent font-semibold group-hover:translate-x-1 transition-transform" asChild>
            <a href="/#tramites">Más información <ArrowRight className="ml-2 h-4 w-4" /></a>
          </Button>
        )}
      </CardContent>
    </Card>
  );
}
