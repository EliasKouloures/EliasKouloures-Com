import type { Metadata } from "next";
import { ServicePage } from "../components/ServicePage";
import { services } from "../site-data";

export const metadata: Metadata = {
  title: "Creative Direction & AI Content Production",
  description:
    "Commission creative direction, campaigns, films and images or build a reusable AI production workflow with Elias Kouloures in Berlin.",
  alternates: {
    canonical: "/create/",
    languages: { en: "/create/", de: "/entwickeln/", "x-default": "/create/" },
  },
};

export default function CreatePage() {
  return <ServicePage data={services.create} />;
}
