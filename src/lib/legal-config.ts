import { absoluteUrl, SITE_URL } from "@/lib/site-config";

const missing = (label: string) => `Pendiente de configurar: ${label}`;

export const LEGAL_IDENTITY = {
  taxId: process.env.LEGAL_TAX_ID?.trim() || missing("NIF"),
  professionalBody:
    process.env.LEGAL_PROFESSIONAL_BODY?.trim() ||
    missing("colegio profesional"),
  registrationNumber:
    process.env.LEGAL_REGISTRATION_NUMBER?.trim() ||
    missing("número de colegiado"),
};

const COLEGIADO = process.env.LEGAL_REGISTRATION_NUMBER?.trim() || "4468";
const COLEGIO = "Colegio Oficial de Ingenieros Técnicos Forestales";

/** Credencial de la portada y de «Sobre mí». */
export const CREDENCIAL = `Ingeniero Técnico Forestal · Colegiado n.º ${COLEGIADO} (COITF).`;

/** Persona de schema.org, la misma en toda la web. */
export const PERSONA_JSONLD = {
  "@type": "Person",
  "@id": `${SITE_URL}/#alberto`,
  name: "Alberto Álvarez Utrera",
  jobTitle: "Ingeniero Técnico Forestal",
  url: absoluteUrl("/sobre-mi"),
  identifier: {
    "@type": "PropertyValue",
    propertyID: "Número de colegiado (COITF)",
    value: COLEGIADO,
  },
  hasCredential: {
    "@type": "EducationalOccupationalCredential",
    name: `Colegiado n.º ${COLEGIADO}`,
    credentialCategory: "Colegiación profesional",
    recognizedBy: { "@type": "Organization", name: COLEGIO, alternateName: "COITF" },
  },
  worksFor: { "@id": `${SITE_URL}/#business` },
};
