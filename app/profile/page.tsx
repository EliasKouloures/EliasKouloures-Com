import type { Metadata } from "next";
import { ProfilePage } from "../components/ProfilePage";
import { profile } from "../site-data";

export const metadata: Metadata = {
  title: `${profile.title.en} in Berlin`,
  description: `${profile.headline.en} | ${profile.formats}`,
  alternates: {
    canonical: "/profile/",
    languages: { en: "/profile/", de: "/profil/", "x-default": "/profile/" },
  },
};

export default function EnglishProfilePage() {
  return (
    <>
      <ProfilePage language="en" />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "ProfilePage",
            "@id": "https://eliaskouloures.com/profile/#page",
            url: "https://eliaskouloures.com/profile/",
            name: `Elias Kouloures · ${profile.title.en}`,
            inLanguage: "en",
            mainEntity: {
              "@id": "https://eliaskouloures.com/#elias-kouloures",
            },
          }),
        }}
      />
    </>
  );
}
