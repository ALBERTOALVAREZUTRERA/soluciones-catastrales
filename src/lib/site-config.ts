import type { Metadata } from "next";

const DEFAULT_SITE_URL = "https://www.solucionescatastrales.app";

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || DEFAULT_SITE_URL
).replace(/\/+$/, "");

export const SITE_NAME = "Soluciones Catastrales y Registrales";
export const SOCIAL_IMAGE_PATH = "/og-social.jpg";

export const GOOGLE_BUSINESS_MAPS_URL =
  process.env.NEXT_PUBLIC_GOOGLE_MAPS_URL ||
  "https://www.google.com/maps?cid=16908638816648134393";

export const GOOGLE_BUSINESS_REVIEW_URL =
  process.env.NEXT_PUBLIC_GOOGLE_REVIEW_URL ||
  "https://g.page/r/Cfl-sf1qjafqEBM/review";

export function absoluteUrl(path = "/") {
  return new URL(path, `${SITE_URL}/`).toString();
}

type PageMetadataOptions = {
  title: string;
  description: string;
  path: string;
  index?: boolean;
};

export function createPageMetadata({
  title,
  description,
  path,
  index = true,
}: PageMetadataOptions): Metadata {
  const canonical = absoluteUrl(path);
  const image = absoluteUrl(SOCIAL_IMAGE_PATH);

  return {
    title,
    description,
    alternates: {
      canonical,
    },
    robots: {
      index,
      follow: true,
      googleBot: {
        index,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1,
      },
    },
    openGraph: {
      title,
      description,
      url: canonical,
      siteName: SITE_NAME,
      locale: "es_ES",
      type: "website",
      images: [
        {
          url: image,
          width: 1200,
          height: 630,
          alt: `${SITE_NAME} — Topografía, GML e ingeniería catastral`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
  };
}

type ToolJsonLdOptions = PageMetadataOptions & {
  breadcrumbName?: string;
  faqs?: readonly { question: string; answer: string }[];
};

/** Datos estructurados de una herramienta gratuita (schema.org WebApplication + BreadcrumbList + FAQPage). */
export function toolJsonLd({
  title,
  description,
  path,
  breadcrumbName,
  faqs,
}: ToolJsonLdOptions) {
  const url = absoluteUrl(path);
  const webApp = {
    "@type": "WebApplication",
    name: title,
    description,
    url,
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web",
    inLanguage: "es-ES",
    isAccessibleForFree: true,
    offers: { "@type": "Offer", price: "0", priceCurrency: "EUR" },
    provider: { "@id": `${SITE_URL}/#business` },
  };

  if (!faqs?.length && !breadcrumbName) {
    return {
      "@context": "https://schema.org",
      ...webApp,
    };
  }

  const graph: Record<string, unknown>[] = [
    webApp,
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Inicio", item: absoluteUrl("/") },
        {
          "@type": "ListItem",
          position: 2,
          name: breadcrumbName || title,
          item: url,
        },
      ],
    },
  ];

  if (faqs && faqs.length > 0) {
    graph.push({
      "@type": "FAQPage",
      mainEntity: faqs.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: faq.answer,
        },
      })),
    });
  }

  return {
    "@context": "https://schema.org",
    "@graph": graph,
  };
}
