import {
  Building2,
  Calculator,
  FileCode2,
  History,
  Map as MapIcon,
  Percent,
  Scale,
  SearchCheck,
  Trees,
} from "lucide-react";

export type Herramienta = {
  nombre: string;
  descripcion: string;
  href: string;
  Icon: typeof Calculator;
};

export const HERRAMIENTAS: Herramienta[] = [
  {
    nombre: "Visor catastral",
    descripcion: "Localice una parcela y su referencia sobre la cartografía oficial.",
    href: "/herramientas/visor-catastral",
    Icon: MapIcon,
  },
  {
    nombre: "Generador y conversor GML",
    descripcion: "Convierta DXF, SHP, KML o coordenadas en un GML de parcela.",
    href: "/herramientas/conversor-gml",
    Icon: FileCode2,
  },
  {
    nombre: "Calculadora rústica",
    descripcion: "Estime el valor catastral de olivares y fincas rústicas.",
    href: "/herramientas/calculadora-rustica",
    Icon: Trees,
  },
  {
    nombre: "Calculadora urbana",
    descripcion: "Estime el valor catastral de viviendas, locales y solares.",
    href: "/herramientas/calculadora",
    Icon: Calculator,
  },
  {
    nombre: "Ortofotografías históricas",
    descripcion: "Compare el parcelario y las fotografías aéreas de otros años.",
    href: "/herramientas/ortofotos-historicas",
    Icon: History,
  },
  {
    nombre: "Detector de errores catastrales",
    descripcion: "Compruebe si los datos de Catastro coinciden con su inmueble.",
    href: "/herramientas/detector-errores-catastrales",
    Icon: SearchCheck,
  },
  {
    nombre: "GML de edificio",
    descripcion: "Genere el GML de una construcción a partir de su plano DXF.",
    href: "/herramientas/conversor-edificio",
    Icon: Building2,
  },
  {
    nombre: "Cuerdas y fanegas a metros cuadrados",
    descripcion: "Convierta las medidas agrarias de una escritura antigua.",
    href: "/herramientas/conversor-medidas-agrarias",
    Icon: Scale,
  },
  {
    nombre: "Tipos de IBI por municipio",
    descripcion: "Consulte el tipo de IBI de los 97 municipios de Jaén.",
    href: "/ibi",
    Icon: Percent,
  },
];
