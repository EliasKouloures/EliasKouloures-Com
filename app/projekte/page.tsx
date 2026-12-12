import type { Metadata } from "next";
import { caseLabel, caseStudies } from "../authority-data";
import { WorkPage } from "../components/WorkPage";

export const metadata: Metadata = {
  title: "Projekte für KI, Innovation & Transformation",
  description:
    `${caseStudies.length} Projekte von Elias Kouloures, vom KI-Prototyp für Samsungs Vertrieb über die Kickstarter-Kampagne für COBI bis zu KI-Workshops und M&A-Due-Diligence.`,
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
                name: `${caseLabel(item, "de")}: ${item.title.de}`,
                description: item.result.de,
              })),
            },
          }),
        }}
      />
    </>
  );
}
