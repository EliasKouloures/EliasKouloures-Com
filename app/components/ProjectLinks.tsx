import { caseLabel, caseStudies, clientReferences } from "../authority-data";
import type { Language } from "../site-data";
import { Link } from "./StaticLink";

export function ProjectLinks({ language }: { language: Language }) {
  const german = language === "de";
  const path = german ? "/projekte/" : "/work/";
  return (
    <nav
      className="landing-wordmarks"
      lang={language}
      aria-label={german ? "Ausgewählte Projekte" : "Selected projects"}
    >
      {clientReferences.map((item) => (
        <Link href={`${path}#${item.id}`} key={item.id}>
          {caseLabel(item, language)}
        </Link>
      ))}
      <Link href={path}>
        {german ? `Alle ${caseStudies.length} Projekte` : `All ${caseStudies.length} projects`}
      </Link>
    </nav>
  );
}
