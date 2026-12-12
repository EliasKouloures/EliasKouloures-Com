import type { Metadata } from "next";
import { ServicePage } from "../components/ServicePage";
import { services } from "../site-data";

export const metadata: Metadata = {
  title: "KI-Beratung, Prozessautomatisierung & Krisenintervention",
  description:
    "Ihr KI-Pilot stockt, Anfragen bleiben liegen oder der Launch ist gefährdet? Elias Kouloures analysiert den Engpass und setzt die erste Verbesserung um.",
  alternates: {
    canonical: "/loesen/",
    languages: { en: "/solve/", de: "/loesen/", "x-default": "/solve/" },
  },
};

export default function LoesenPage() {
  return <ServicePage data={services.loesen} />;
}
