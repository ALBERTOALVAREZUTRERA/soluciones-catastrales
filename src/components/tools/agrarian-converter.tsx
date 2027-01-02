"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowLeftRight, FileText, Info, Scale, Share2 } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { whatsappUrl } from "@/components/shared/whatsapp-fallback";
import {
  UNIDADES_AGRARIAS,
  convertMetricToTraditional,
  convertTraditionalToMetric,
  evaluateDiscrepancyWithCatastro,
  getAgrarianUnit,
} from "@/data/medidas-agrarias";
import { notifyFreeToolSuccess } from "@/lib/free-tool-feedback";

function formatDecimal(value: number, maxDecimals = 2) {
  return value.toLocaleString("es-ES", {
    minimumFractionDigits: maxDecimals === 4 ? 4 : 2,
    maximumFractionDigits: maxDecimals,
  });
}

export function AgrarianConverter() {
  const [unitId, setUnitId] = useState<string>("cuerda-jaen");
  const [unidades, setUnidades] = useState<string>("2");
  const [celemines, setCelemines] = useState<string>("6");
  const [cuartillos, setCuartillos] = useState<string>("0");
  const [catastroSqm, setCatastroSqm] = useState<string>("");

  const [reverseSqm, setReverseSqm] = useState<string>("10000");

  const selectedUnit = useMemo(() => getAgrarianUnit(unitId), [unitId]);

  const parsedMain = Number.parseFloat(unidades.replace(",", ".")) || 0;
  const parsedCelemines = Number.parseFloat(celemines.replace(",", ".")) || 0;
  const parsedCuartillos = Number.parseFloat(cuartillos.replace(",", ".")) || 0;
  const parsedCatastro = Number.parseFloat(catastroSqm.replace(",", ".")) || 0;
  const parsedReverseSqm = Number.parseFloat(reverseSqm.replace(",", ".")) || 0;

  const directResult = useMemo(
    () =>
      convertTraditionalToMetric(
        unitId,
        parsedMain,
        parsedCelemines,
        parsedCuartillos,
      ),
    [unitId, parsedMain, parsedCelemines, parsedCuartillos],
  );

  const discrepancy = useMemo(
    () => evaluateDiscrepancyWithCatastro(directResult.metrosCuadrados, parsedCatastro),
    [directResult.metrosCuadrados, parsedCatastro],
  );

  const reverseBreakdown = useMemo(
    () => convertMetricToTraditional(parsedReverseSqm, unitId),
    [parsedReverseSqm, unitId],
  );

  const handleDownloadPdf = async () => {
    const { jsPDF } = await import("jspdf");
    const doc = new jsPDF();
    const date = new Date().toLocaleDateString("es-ES");

    doc.setFillColor(30, 41, 59);
    doc.rect(0, 0, 210, 36, "F");
    doc.setTextColor(255, 255, 255);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(15);
    doc.text("FICHA ORIENTATIVA DE EQUIVALENCIA AGRARIA", 105, 16, { align: "center" });
    doc.setFont("helvetica", "normal");
    doc.setFontSize(10);
    doc.text("Tablas históricas R.O. 9 de diciembre de 1852 · Sistema Métrico Decimal", 105, 25, {
      align: "center",
    });

    doc.setTextColor(30, 41, 59);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(11);
    doc.text("1. DATOS DE ENTRADA SEGÚN TÍTULO ANTIGUO", 15, 50);

    doc.setFont("helvetica", "normal");
    doc.setFontSize(10);
    doc.text(`Fecha de emisión: ${date}`, 15, 58);
    doc.text(`Unidad histórica seleccionada: ${selectedUnit.nombre}`, 15, 65);
    doc.text(`Referencia documental: ${selectedUnit.fuenteHistorica}`, 15, 72);

    const inputSummary = selectedUnit.admiteCelemines
      ? `${parsedMain} unidades, ${parsedCelemines} celemines y ${parsedCuartillos} cuartillos`
      : `${parsedMain} unidades`;
    doc.text(`Cabida consignada: ${inputSummary}`, 15, 79);

    doc.setFont("helvetica", "bold");
    doc.setFontSize(11);
    doc.text("2. EQUIVALENCIA MATEMÁTICA ORIENTATIVA", 15, 93);

    doc.setFillColor(248, 250, 252);
    doc.setDrawColor(203, 213, 225);
    doc.roundedRect(15, 98, 180, 32, 2, 2, "FD");
    doc.setFontSize(13);
    doc.text(`Superficie en metros cuadrados: ${formatDecimal(directResult.metrosCuadrados)} m²`, 20, 109);
    doc.setFontSize(11);
    doc.text(`Superficie en hectáreas: ${formatDecimal(directResult.hectareas, 4)} ha`, 20, 118);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(10);
    doc.text(
      `Expresión agraria clásica: ${directResult.haEnteras} ha, ${directResult.areas} a, ${formatDecimal(directResult.centiareas)} ca`,
      20,
      125,
    );

    let nextY = 142;
    if (discrepancy) {
      doc.setFont("helvetica", "bold");
      doc.setFontSize(11);
      doc.text("3. COMPARACIÓN FRENTE A SUPERFICIE CATASTRAL", 15, nextY);
      nextY += 8;
      doc.setFont("helvetica", "normal");
      doc.setFontSize(10);
      doc.text(`Superficie consultada en Catastro: ${formatDecimal(parsedCatastro)} m²`, 15, nextY);
      nextY += 7;
      doc.text(
        `Diferencia: ${discrepancy.diffSqm >= 0 ? "+" : ""}${formatDecimal(discrepancy.diffSqm)} m² (${formatDecimal(discrepancy.diffPercent)} %)`,
        15,
        nextY,
      );
      nextY += 8;
      const lines = doc.splitTextToSize(discrepancy.orientacionTecnica, 180);
      doc.text(lines, 15, nextY);
      nextY += lines.length * 6 + 6;
    }

    doc.setFont("helvetica", "italic");
    doc.setFontSize(9);
    doc.setTextColor(80, 90, 105);
    const noteLines = doc.splitTextToSize(
      "Nota técnica: Esta conversión matemática tiene carácter estrictamente orientativo. Para escrituras públicas, herencias, segregaciones o expedientes ante Catastro y Registro de la Propiedad es imprescindible realizar una medición topográfica georreferenciada en coordenadas UTM ETRS89.",
      180,
    );
    doc.text(noteLines, 15, nextY);

    doc.setDrawColor(203, 213, 225);
    doc.line(15, 277, 195, 277);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(8);
    doc.setTextColor(30, 41, 59);
    doc.text(
      "Soluciones Catastrales y Registrales · Ing. Alberto Álvarez Utrera · Tel. 665 890 608",
      105,
      282,
      { align: "center" },
    );
    doc.setFont("helvetica", "normal");
    doc.setTextColor(37, 99, 235);
    doc.text(
      "Medición de fincas, archivos GML y coordinación Catastro-Registro en www.solucionescatastrales.app",
      105,
      287,
      { align: "center" },
    );
    doc.link(40, 283, 130, 6, { url: "https://www.solucionescatastrales.app/herramientas/conversor-medidas-agrarias" });

    doc.save(`Equivalencia_Agraria_${selectedUnit.id}.pdf`);
    notifyFreeToolSuccess("Conversor de medidas agrarias antiguas");
  };

  const whatsappShareCalculation = `https://wa.me/?text=${encodeURIComponent(
    `Equivalencia orientativa (${selectedUnit.nombre}): ${formatDecimal(directResult.metrosCuadrados)} m² (${formatDecimal(directResult.hectareas, 4)} ha). Compruébalo gratis en https://www.solucionescatastrales.app/herramientas/conversor-medidas-agrarias`,
  )}`;

  return (
    <div className="space-y-8">
      <Card className="shadow-xl border-slate-200 overflow-hidden rounded-2xl">
        <CardHeader className="bg-slate-900 text-white p-6 md:p-8">
          <CardTitle className="text-2xl font-bold flex items-center gap-2.5">
            <Scale className="h-6 w-6 text-accent" aria-hidden="true" />
            Calculadora de Equivalencias Históricas (R.O. 1852)
          </CardTitle>
          <CardDescription className="text-slate-300">
            Convierta cuerdas de Jaén, fanegas, celemines, aranzadas o marjales a metros cuadrados y hectáreas, o compruebe la diferencia frente al Catastro actual.
          </CardDescription>
        </CardHeader>

        <CardContent className="p-6 md:p-8 bg-white space-y-6">
          <div className="space-y-2">
            <Label htmlFor="agrarian-unit" className="text-base font-semibold text-slate-800">
              Medida tradicional que figura en la escritura o nota simple
            </Label>
            <Select value={unitId} onValueChange={setUnitId}>
              <SelectTrigger id="agrarian-unit" className="h-12 text-base">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {UNIDADES_AGRARIAS.map((unit) => (
                  <SelectItem key={unit.id} value={unit.id}>
                    {unit.nombre} — {formatDecimal(unit.metrosCuadrados)} m²
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <p className="text-xs text-slate-600">
              <strong>{selectedUnit.provinciaAmbito}</strong> · {selectedUnit.fuenteHistorica}. {selectedUnit.notas}
            </p>
          </div>

          <Tabs defaultValue="directo" className="w-full">
            <TabsList className="grid w-full grid-cols-1 sm:grid-cols-2 h-auto gap-1 p-1">
              <TabsTrigger value="directo" className="py-2.5 font-semibold">
                De escritura antigua a m² y hectáreas
              </TabsTrigger>
              <TabsTrigger value="inverso" className="py-2.5 font-semibold">
                De m² (Catastro) a cuerdas / fanegas
              </TabsTrigger>
            </TabsList>

            <TabsContent value="directo" className="pt-6 space-y-6">
              <div className="grid gap-4 sm:grid-cols-3">
                <div className="space-y-2">
                  <Label htmlFor="agrarian-main">Unidades principales</Label>
                  <Input
                    id="agrarian-main"
                    type="number"
                    min={0}
                    step="any"
                    value={unidades}
                    onChange={(e) => setUnidades(e.target.value)}
                  />
                </div>

                {selectedUnit.admiteCelemines && (
                  <>
                    <div className="space-y-2">
                      <Label htmlFor="agrarian-celemines">Celemines (0 a 11)</Label>
                      <Input
                        id="agrarian-celemines"
                        type="number"
                        min={0}
                        max={11}
                        step="any"
                        value={celemines}
                        onChange={(e) => setCelemines(e.target.value)}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="agrarian-cuartillos">Cuartillos (0 a 3)</Label>
                      <Input
                        id="agrarian-cuartillos"
                        type="number"
                        min={0}
                        max={3}
                        step="any"
                        value={cuartillos}
                        onChange={(e) => setCuartillos(e.target.value)}
                      />
                    </div>
                  </>
                )}
              </div>

              <div className="grid gap-4 md:grid-cols-3">
                <div className="rounded-xl border-2 border-primary/20 bg-primary/5 p-5">
                  <p className="text-xs font-bold uppercase tracking-wider text-slate-600">
                    Metros cuadrados
                  </p>
                  <p className="mt-1 text-3xl font-extrabold text-primary">
                    {formatDecimal(directResult.metrosCuadrados)} m²
                  </p>
                </div>

                <div className="rounded-xl border-2 border-emerald-200 bg-emerald-50/70 p-5">
                  <p className="text-xs font-bold uppercase tracking-wider text-emerald-900">
                    Hectáreas (ha)
                  </p>
                  <p className="mt-1 text-3xl font-extrabold text-emerald-800">
                    {formatDecimal(directResult.hectareas, 4)} ha
                  </p>
                </div>

                <div className="rounded-xl border border-slate-200 bg-slate-50 p-5">
                  <p className="text-xs font-bold uppercase tracking-wider text-slate-600">
                    Formato registral clásico
                  </p>
                  <p className="mt-2 text-lg font-bold text-slate-900">
                    {directResult.haEnteras} ha · {directResult.areas} a ·{" "}
                    {formatDecimal(directResult.centiareas)} ca
                  </p>
                </div>
              </div>

              <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-5 space-y-4">
                <div className="space-y-1">
                  <Label htmlFor="agrarian-catastro-sqm" className="font-bold text-primary flex items-center gap-2">
                    <ArrowLeftRight className="h-4 w-4 text-accent" aria-hidden="true" />
                    Comparar con la superficie que figura hoy en Catastro (opcional, en m²)
                  </Label>
                  <p className="text-xs text-slate-600">
                    Introduzca los metros cuadrados que aparecen en la Sede Electrónica del Catastro para comprobar el porcentaje de discrepancia.
                  </p>
                </div>
                <Input
                  id="agrarian-catastro-sqm"
                  type="number"
                  min={0}
                  step="any"
                  placeholder="Ej.: 14250"
                  value={catastroSqm}
                  onChange={(e) => setCatastroSqm(e.target.value)}
                  className="max-w-xs bg-white"
                />

                {discrepancy && (
                  <div className="rounded-xl border border-amber-300 bg-amber-50 p-4 space-y-3 text-sm text-slate-800">
                    <p className="font-bold text-primary">
                      Diferencia detectada:{" "}
                      {discrepancy.diffSqm >= 0 ? "+" : ""}
                      {formatDecimal(discrepancy.diffSqm)} m² (
                      {formatDecimal(discrepancy.diffPercent)} % respecto al título).
                    </p>
                    <p className="leading-relaxed">{discrepancy.orientacionTecnica}</p>
                    <div className="flex flex-wrap gap-3 pt-1">
                      <a
                        href={whatsappUrl(
                          `Hola, mi escritura indica ${unidades} (${selectedUnit.nombre} ≈ ${formatDecimal(directResult.metrosCuadrados)} m²) y Catastro marca ${formatDecimal(parsedCatastro)} m². Quiero presupuesto para medir o coordinar la finca.`,
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-10 items-center justify-center rounded-md bg-[#116b40] px-4 py-2 text-xs font-bold text-white hover:bg-[#0d5432]"
                      >
                        Consultar este desajuste por WhatsApp
                      </a>
                      <Link
                        href="/servicios/medicion-de-fincas"
                        className="inline-flex min-h-10 items-center justify-center rounded-md border border-primary/30 bg-white px-4 py-2 text-xs font-semibold text-primary hover:bg-primary/5"
                      >
                        Ver servicio de medición de fincas
                      </Link>
                    </div>
                  </div>
                )}
              </div>

              <div className="flex flex-col sm:flex-row flex-wrap justify-end gap-3 pt-2">
                <Button
                  asChild
                  variant="outline"
                  className="gap-2 border-[#25D366] text-[#116b40] hover:bg-[#25D366]/10"
                >
                  <a href={whatsappShareCalculation} target="_blank" rel="noopener noreferrer">
                    <Share2 className="h-4 w-4" aria-hidden="true" />
                    Compartir conversión por WhatsApp
                  </a>
                </Button>
                <Button
                  type="button"
                  onClick={handleDownloadPdf}
                  className="gap-2 bg-primary text-white hover:bg-primary/90"
                >
                  <FileText className="h-4 w-4" aria-hidden="true" />
                  Descargar ficha en PDF
                </Button>
              </div>
            </TabsContent>

            <TabsContent value="inverso" className="pt-6 space-y-6">
              <div className="max-w-sm space-y-2">
                <Label htmlFor="agrarian-reverse-sqm">
                  Superficie conocida en metros cuadrados (m²)
                </Label>
                <Input
                  id="agrarian-reverse-sqm"
                  type="number"
                  min={0}
                  step="any"
                  value={reverseSqm}
                  onChange={(e) => setReverseSqm(e.target.value)}
                />
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                <div className="rounded-xl border-2 border-primary/20 bg-primary/5 p-5">
                  <p className="text-xs font-bold uppercase tracking-wider text-slate-600">
                    En {selectedUnit.nombre} (decimal)
                  </p>
                  <p className="mt-1 text-3xl font-extrabold text-primary">
                    {formatDecimal(reverseBreakdown.unidadesDecimal, 4)} unidades
                  </p>
                </div>

                {selectedUnit.admiteCelemines && (
                  <div className="rounded-xl border-2 border-emerald-200 bg-emerald-50/70 p-5">
                    <p className="text-xs font-bold uppercase tracking-wider text-emerald-900">
                      Desglose tradicional en escritura
                    </p>
                    <p className="mt-2 text-xl font-bold text-emerald-900">
                      {reverseBreakdown.unidadesEnteras} unidades ·{" "}
                      {reverseBreakdown.celeminesEnteros} celemines ·{" "}
                      {formatDecimal(reverseBreakdown.cuartillosDecimal)} cuartillos
                    </p>
                  </div>
                )}
              </div>
            </TabsContent>
          </Tabs>

          <div className="flex items-start gap-3 rounded-xl border border-slate-200 bg-slate-50 p-4 text-xs leading-relaxed text-slate-600">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
            <p>
              <strong>Advertencia técnica:</strong> En determinados municipios existieron marcos locales específicos distintos de la media provincial de 1852. Antes de otorgar escritura de compraventa, herencia o rectificación de cabida, compruebe siempre los linderos materiales sobre el terreno mediante levantamiento topográfico georreferenciado.
            </p>
          </div>
        </CardContent>
      </Card>

      <Card className="border-slate-200 rounded-2xl overflow-hidden">
        <CardHeader className="bg-slate-50 border-b border-slate-200">
          <CardTitle className="text-lg font-bold text-primary">
            Tabla rápida de equivalencias oficiales en Andalucía y Marco Real
          </CardTitle>
        </CardHeader>
        <CardContent className="p-0 overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-100 text-slate-700">
              <tr>
                <th className="px-4 py-3 font-bold">Unidad tradicional</th>
                <th className="px-4 py-3 font-bold">Ámbito habitual</th>
                <th className="px-4 py-3 font-bold text-right">Metros cuadrados (m²)</th>
                <th className="px-4 py-3 font-bold text-right">Hectáreas (ha)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 bg-white">
              {UNIDADES_AGRARIAS.map((unit) => (
                <tr key={unit.id} className="hover:bg-slate-50">
                  <td className="px-4 py-3 font-semibold text-primary">{unit.nombre}</td>
                  <td className="px-4 py-3 text-slate-600">{unit.provinciaAmbito}</td>
                  <td className="px-4 py-3 text-right font-mono font-semibold text-slate-900">
                    {formatDecimal(unit.metrosCuadrados)} m²
                  </td>
                  <td className="px-4 py-3 text-right font-mono text-slate-700">
                    {formatDecimal(unit.metrosCuadrados / 10_000, 4)} ha
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </CardContent>
      </Card>
    </div>
  );
}
