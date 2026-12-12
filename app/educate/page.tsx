import type { Metadata } from "next";
import { ServicePage } from "../components/ServicePage";
import { services } from "../site-data";

const literacy = services.educate.fixedPriceSection!.offers.find((offer) => offer.id === "ai-literacy")!;

export const metadata: Metadata = {
  title: "AI Workshops, Executive Briefings & AI Literacy",
  description:
    `Practical AI workshops and executive briefings in German and English. AI literacy training for up to 25 people for ${literacy.price} plus VAT. Online or on-site.`,
  alternates: {
    canonical: "/educate/",
    languages: { en: "/educate/", de: "/fortbilden/", "x-default": "/educate/" },
  },
};

export default function EducatePage() {
  return <ServicePage data={services.educate} />;
}
