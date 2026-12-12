import type { Metadata } from "next";
import { ServicePage } from "../components/ServicePage";
import { services } from "../site-data";

export const metadata: Metadata = {
  title: "Creative Direction & KI-Content-Produktion",
  description:
    "Kreativdirektion für Kampagnen, Filme und Bilder. Elias Kouloures entwickelt einzelne Medien und wiederverwendbare KI-Produktionsprozesse für Ihr Team.",
  alternates: {
    canonical: "/entwickeln/",
    languages: { en: "/create/", de: "/entwickeln/", "x-default": "/create/" },
  },
};

export default function EntwickelnPage() {
  return <ServicePage data={services.entwickeln} />;
}
