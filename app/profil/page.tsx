import type { Metadata } from "next";
import { ProfilePage } from "../components/ProfilePage";

export const metadata: Metadata = {
  title: "KI-Architekt & Executive Advisor in Berlin",
  description:
    "Lernen Sie Elias Kouloures kennen. Erfahrung in KI-Projekten, strategischer Beratung, Weiterbildung und kreativer Technologie in Deutschland und Europa.",
  alternates: {
    canonical: "/profil/",
    languages: { en: "/profile/", de: "/profil/", "x-default": "/profile/" },
  },
};

export default function GermanProfilePage() {
  return (
    <>
      <ProfilePage language="de" />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "ProfilePage",
            "@id": "https://eliaskouloures.com/profil/#page",
            url: "https://eliaskouloures.com/profil/",
            name: "Elias Kouloures · Architekt für angewandte KI & Executive Advisor",
            inLanguage: "de",
            mainEntity: {
              "@id": "https://eliaskouloures.com/#elias-kouloures",
            },
          }),
        }}
      />
    </>
  );
}
