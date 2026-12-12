import type { Metadata } from "next";
import { ServicePage } from "../components/ServicePage";
import { services } from "../site-data";

const literacy = services.fortbilden.fixedPriceSection!.offers.find((offer) => offer.id === "ai-literacy")!;

export const metadata: Metadata = {
  title: "KI-Workshops, KI-Schulungen & Executive Briefings",
  description:
    `Praxisnahe KI-Workshops und Executive Briefings auf Deutsch und Englisch. KI-Basisschulung für bis zu 25 Personen für ${literacy.price} zzgl. USt. Online oder vor Ort.`,
  alternates: {
    canonical: "/fortbilden/",
    languages: { en: "/educate/", de: "/fortbilden/", "x-default": "/educate/" },
  },
};

export default function FortbildenPage() {
  return <ServicePage data={services.fortbilden} />;
}
