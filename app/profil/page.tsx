import type { Metadata } from "next";
import { ProfilePage } from "../components/ProfilePage";
import { profile, profilePreview } from "../site-data";

export const metadata: Metadata = {
  title: `${profile.title.de} aus Berlin`,
  description: `${profile.headline.de} | ${profile.formats}`,
  ...profilePreview("de"),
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
            name: `Elias Kouloures · ${profile.title.de}`,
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
