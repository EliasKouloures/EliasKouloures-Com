import type { Metadata } from "next";
import { caseStudies } from "../authority-data";
import { WorkPage } from "../components/WorkPage";

export const metadata: Metadata = {
  title: "Projekte für KI, Innovation & Transformation",
  description:
    "12 Projekte von Elias Kouloures mit Ausgangslage, Umsetzung und Ergebnis. Von CRM-Automatisierung und KI-Workshops bis zum Start neuer Unternehmen.",
  alternates: {
    canonical: "/projekte/",
    languages: { en: "/work/", de: "/projekte/", "x-default": "/work/" },
  },
};

export default function GermanWorkPage() {
  return (
    <>
      <WorkPage language="de" />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "CollectionPage",
            "@id": "https://eliaskouloures.com/projekte/#page",
            url: "https://eliaskouloures.com/projekte/",
            name: "Ausgewählte Projekte von Elias Kouloures",
            inLanguage: "de",
            mainEntity: {
              "@type": "ItemList",
              itemListElement: caseStudies.map((item, index) => ({
                "@type": "ListItem",
                position: index + 1,
                url: `https://eliaskouloures.com/projekte/#${item.id}`,
                name: `${item.client}: ${item.title.de}`,
                description: item.id === "galapagos" ? item.result.de : undefined,
              })),
            },
          }),
        }}
      />
    </>
  );
}
