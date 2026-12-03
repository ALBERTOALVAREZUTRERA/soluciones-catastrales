"use client";

import { useState } from "react";
import Link from "next/link";
import dynamic from "next/dynamic";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Upload, Home, Download, Loader2, FileCode, CheckCircle2, Map as MapIcon, Zap, Sparkles, ShieldCheck } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { notifyFreeToolSuccess } from "@/lib/free-tool-feedback";
import { analyzeWithBackend, generateBuildingGMLWithBackend } from "@/lib/backend-api";
import type { GmlFeature } from "@/lib/gml-utils";

const GmlViewer = dynamic(() => import("./gml-viewer"), {
    ssr: false,
    loading: () => <div className="h-[400px] w-full bg-muted flex items-center justify-center text-muted-foreground">Cargando mapa...</div>
});

import { CoordinatesTable } from "./coordinates-table";

export function BuildingConverter() {
    const { toast } = useToast();
    const [file, setFile] = useState<File | null>(null);
    const [crs, setCrs] = useState("EPSG:25830");
    const [floors, setFloors] = useState(1);
    const [processing, setProcessing] = useState(false);
    const [features, setFeatures] = useState<GmlFeature[]>([]);
    const [gmlResult, setGmlResult] = useState<Blob | null>(null);

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files.length > 0) {
            setFile(e.target.files[0]);
            setFeatures([]);
            setGmlResult(null);
        }
    };

    const handleProcess = async () => {
        if (!file) {
            toast({ title: "Error", description: "Selecciona un archivo DXF, SHP (zip) o KMZ.", variant: "destructive" });
            return;
        }

        setProcessing(true);
        try {
            const response = await analyzeWithBackend(file, crs, 'BU');

            // MAPEO: El backend devuelve 'coordenadas_utm' e 'interiores_utm'
            // GmlViewer espera 'geometry' de tipo number[][][]
            const mappedFeatures = response.parcelas.map(p => ({
                id: p.id,
                geometry: [p.coordenadas_utm, ...(p.interiores_utm || [])],
                // Para el generador del backend
                coordenadas_utm: p.coordenadas_utm,
                interiores_utm: p.interiores_utm,
                referencia_catastral: p.referencia_catastral,
                capa_origen: p.capa_origen,
                has_conflict: p.has_conflict,
                is_hole: p.is_hole,
                nombre_archivo: p.nombre_archivo,
                // Para el componente GmlViewer (camelCase)
                area: p.area,
                hasConflict: p.has_conflict,
                isHole: p.is_hole,
                cadastralReference: p.referencia_catastral,
                capaOrigen: p.capa_origen
            }));

            setFeatures(mappedFeatures);
            toast({ title: "Análisis completo", description: `Se han detectado ${response.num_parcelas} geometrías de edificio.` });
        } catch (error) {
            toast({ title: "Error", description: error instanceof Error ? error.message : "Error al procesar", variant: "destructive" });
        } finally {
            setProcessing(false);
        }
    };

    const handleDownloadGML = async () => {
        if (features.length === 0) return;

        try {
            const buildingFeatures = features.map(feature => ({
                ...feature,
                numero_plantas: floors,
            }));
            const blob = await generateBuildingGMLWithBackend(buildingFeatures, crs);
            const url = URL.createObjectURL(blob);
            const a = document.createElement("a");
            a.href = url;
            const downloadName = (features[0].nombre_archivo || features[0].id || 'edificio').replace(/\.gml$/i, '');
            a.download = `${downloadName}.gml`;
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            URL.revokeObjectURL(url);

            toast({ title: "GML Generado", description: "El archivo GML de edificio ha sido descargado." });
            notifyFreeToolSuccess("Conversor GML de edificio");
        } catch (error) {
            toast({
                title: "Error",
                description: error instanceof Error ? error.message : "No se pudo generar el GML de edificio.",
                variant: "destructive"
            });
        }
    };

    return (
        <div className="max-w-4xl mx-auto p-4 md:p-8">

            {/* Instrucciones 3 Pasos (Estilo Calculadoras) */}
            <div className="grid md:grid-cols-3 gap-6 mb-8">
                <div className="bg-emerald-50 rounded-2xl p-6 border border-emerald-100 relative overflow-hidden group hover:shadow-md transition-shadow">
                    <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                        <Zap className="w-16 h-16 text-emerald-600" />
                    </div>
                    <div className="flex items-center gap-3 mb-3 relative z-10">
                        <div className="bg-emerald-100 text-emerald-700 w-8 h-8 rounded-full flex items-center justify-center font-bold">1</div>
                        <h3 className="font-bold text-emerald-900">Sube la Huella</h3>
                    </div>
                    <p className="text-sm text-emerald-800/80 relative z-10">
                        Dibuja la huella exacta de tu edificio en AutoCAD (línea cerrada) y sube el DXF.
                    </p>
                </div>

                <div className="bg-blue-50 rounded-2xl p-6 border border-blue-100 relative overflow-hidden group hover:shadow-md transition-shadow">
                    <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                        <Sparkles className="w-16 h-16 text-blue-600" />
                    </div>
                    <div className="flex items-center gap-3 mb-3 relative z-10">
                        <div className="bg-blue-100 text-blue-700 w-8 h-8 rounded-full flex items-center justify-center font-bold">2</div>
                        <h3 className="font-bold text-blue-900">Detección IA</h3>
                    </div>
                    <p className="text-sm text-blue-800/80 relative z-10">
                        El sistema detecta automáticamente tu dibujo y lo transforma en geometría analítica georreferenciada.
                    </p>
                </div>

                <div className="bg-purple-50 rounded-2xl p-6 border border-purple-100 relative overflow-hidden group hover:shadow-md transition-shadow">
                    <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                        <ShieldCheck className="w-16 h-16 text-purple-600" />
                    </div>
                    <div className="flex items-center gap-3 mb-3 relative z-10">
                        <div className="bg-purple-100 text-purple-700 w-8 h-8 rounded-full flex items-center justify-center font-bold">3</div>
                        <h3 className="font-bold text-purple-900">Preparado para validar</h3>
                    </div>
                    <p className="text-sm text-purple-800/80 relative z-10">
                        Descarga el archivo estructurado según INSPIRE y compruébalo en el servicio de validación de Catastro antes de aportarlo.
                    </p>
                </div>
            </div>

            <div className="bg-amber-50 border border-amber-200 p-4 rounded-xl mb-8 flex gap-3 shadow-sm">
                <Loader2 className="h-5 w-5 text-amber-600 shrink-0 mt-0.5" />
                <div className="text-sm text-amber-900">
                    <p className="font-bold mb-1">Nota Técnica:</p>
                    <p>Subir el archivo ZIP completo si usas Shapefiles terrestres, el archivo DXF directo si trabajas en AutoCAD, o archivos .KMZ / .KML exportados de Google Earth.</p>
                </div>
            </div>

            <Card className="shadow-2xl border-0 overflow-hidden rounded-2xl mb-8">
                <CardHeader className="bg-slate-900 text-white p-8 text-center">
                    <div className="flex flex-col items-center justify-center space-y-2">
                        <CardTitle className="text-2xl font-bold tracking-tight">Carga de Geometría de Edificio</CardTitle>
                        <CardDescription className="text-slate-400 font-medium">
                            Sube el archivo DXF, ZIP (con SHP) o KMZ que contiene la huella del edificio.
                        </CardDescription>
                    </div>
                </CardHeader>
                <CardContent className="space-y-6">
                    <div className="grid gap-4 md:grid-cols-3">
                        <div className="space-y-2">
                            <Label htmlFor="building-crs">Sistema de Coordenadas (EPSG)</Label>
                            <Select value={crs} onValueChange={setCrs}>
                                <SelectTrigger id="building-crs">
                                    <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="EPSG:25829">ETRS89 UTM 29N</SelectItem>
                                    <SelectItem value="EPSG:25830">ETRS89 UTM 30N</SelectItem>
                                    <SelectItem value="EPSG:25831">ETRS89 UTM 31N</SelectItem>
                                    <SelectItem value="EPSG:32628">WGS84 UTM 28N</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="building-floors">Máximo de plantas sobre rasante</Label>
                            <Input
                                id="building-floors"
                                type="number"
                                min={1}
                                max={200}
                                step={1}
                                value={floors}
                                onChange={(event) => {
                                    const value = Number.parseInt(event.target.value, 10);
                                    setFloors(Number.isInteger(value) ? Math.min(200, Math.max(1, value)) : 1);
                                }}
                            />
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="building-file">Archivo (DXF, ZIP, KMZ)</Label>
                            <div className="relative">
                                <Input
                                    id="building-file"
                                    type="file"
                                    accept=".dxf,.zip,.kmz,.kml"
                                    onChange={handleFileChange}
                                    className="cursor-pointer"
                                />
                            </div>
                        </div>
                    </div>

                    <Button
                        onClick={handleProcess}
                        disabled={!file || processing}
                        className="w-full h-12 text-lg font-bold bg-blue-600 hover:bg-blue-700"
                    >
                        {processing ? <Loader2 className="animate-spin mr-2" /> : <Upload className="mr-2" />}
                        Analizar Geometría
                    </Button>
                </CardContent>
            </Card>

            {features.length > 0 && (
                <div className="space-y-8 animate-fade-in">
                    <Card className="shadow-lg border-2 border-green-500/20">
                        <CardHeader className="bg-green-50">
                            <CardTitle className="text-xl flex items-center gap-2 text-green-700">
                                <CheckCircle2 className="h-6 w-6" />
                                Validación y Visualización
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="p-0">
                            <GmlViewer features={features} crs={crs} />
                            <div className="p-4 space-y-4">
                                <CoordinatesTable features={features} coordinateSystem={crs} />

                                {/* Soporte Técnico Persistente */}
                                <div className="mt-4 bg-blue-50/50 border border-blue-100 rounded-lg p-4 text-center">
                                    <p className="text-sm font-medium text-slate-700 mb-3">¿Necesitas un informe pericial o ayuda con la validación?</p>
                                    <Button size="sm" variant="outline" className="border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white font-bold uppercase text-[10px]" asChild>
                                        <Link href="/#tramites">
                                            Consultar con Alberto Álvarez
                                        </Link>
                                    </Button>
                                </div>
                            </div>
                        </CardContent>
                        <CardFooter className="p-6 bg-slate-50 flex justify-center gap-4">
                            <Button
                                size="lg"
                                variant="outline"
                                className="border-2 border-primary text-primary hover:bg-primary hover:text-white gap-2 font-bold px-8 h-12 text-lg"
                                onClick={handleDownloadGML}
                            >
                                <Download className="h-5 w-5" />
                                Descargar GML
                            </Button>
                            <Button
                                size="lg"
                                variant="outline"
                                className="border-2 border-emerald-600 text-emerald-600 hover:bg-emerald-600 hover:text-white gap-2 font-bold px-8 h-12 text-lg"
                                onClick={async () => {
                                    try {
                                        const { generateKMZWithBackend } = await import('@/lib/backend-api');
                                        const parcelasData = features.map(f => ({
                                            id: f.id || 'Edificio',
                                            referencia_catastral: f.cadastralReference || '',
                                            area: f.area || 0,
                                            coordenadas_utm: f.geometry[0],
                                            interiores_utm: f.geometry.slice(1)
                                        }));

                                        const kmzBlob = await generateKMZWithBackend(parcelasData, crs);
                                        const url = URL.createObjectURL(kmzBlob);
                                        const a = document.createElement('a');
                                        a.href = url;
                                        a.download = `edificio_kmz_${new Date().getTime()}.kmz`;
                                        document.body.appendChild(a);
                                        a.click();
                                        document.body.removeChild(a);
                                        URL.revokeObjectURL(url);
                                        toast({ title: "KMZ Generado", description: "Visto previa en Google Earth lista." });
                                        notifyFreeToolSuccess("Conversor GML de edificio");
                                    } catch (error) {
                                        toast({ title: "Error", description: "No se pudo generar el KMZ", variant: "destructive" });
                                    }
                                }}
                            >
                                <Download className="h-5 w-5" />
                                Descargar KMZ
                            </Button>
                            <Button
                                size="lg"
                                variant="outline"
                                className="border-2 border-red-600 text-red-600 hover:bg-red-600 hover:text-white gap-2 font-bold px-8 h-12 text-lg"
                                onClick={async () => {
                                    try {
                                        const { generateTechnicalReport } = await import('@/lib/report-generator');
                                        await generateTechnicalReport(features, crs);
                                        toast({ title: "Informe Generado", description: "PDF listo para Notaría/Registro." });
                                    } catch (error) {
                                        toast({ title: "Error", description: "No se pudo generar el PDF", variant: "destructive" });
                                    }
                                }}
                            >
                                <FileCode className="h-5 w-5" />
                                Descargar Informe PDF
                            </Button>
                        </CardFooter>
                    </Card>
                </div>
            )}
        </div>
    );
}
