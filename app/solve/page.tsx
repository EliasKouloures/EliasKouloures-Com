import type { Metadata } from "next";
import { ServicePage } from "../components/ServicePage";
import { services } from "../site-data";

export const metadata: Metadata = {
  title: "AI Consulting, Business Automation & Crisis Intervention",
  description:
    "Stalled AI pilot, unanswered enquiries or a launch at risk? Work with Elias Kouloures to diagnose the bottleneck, decide what to fix and implement the change.",
  alternates: {
    canonical: "/solve/",
    languages: { en: "/solve/", de: "/loesen/", "x-default": "/solve/" },
  },
};

export default function SolvePage() {
  return <ServicePage data={services.solve} />;
}
