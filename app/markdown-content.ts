import { caseLabel, caseStudies, clientReferences, whyHowWhat } from "./authority-data";
import { contact, services, type Language } from "./site-data";

export const canonicalOrigin = "https://eliaskouloures.com";

export function serviceMarkdown(slug: keyof typeof services) {
  const data = services[slug];
  const isGerman = data.language === "de";
  const { flagship, entryOffer, fixedPriceSection: prices } = data;
  const sections = [
    `# ${data.label} — ${data.title}`,
    data.intro,
    `Canonical: ${canonicalOrigin}/${data.slug}/`,
    `Language: ${data.language}`,
    "",
    ...(flagship ? [
      `## ${flagship.eyebrow}`,
      flagship.title,
      flagship.intro,
      `### ${flagship.signalHeading}`,
      ...flagship.signals.map((signal) => `- **${signal.title}** — ${signal.text}`),
      flagship.response,
    ] : []),
    ...(entryOffer ? [
      `## ${entryOffer.eyebrow}`,
      entryOffer.title,
      entryOffer.text,
    ] : []),
    ...(prices ? [
      `## ${prices.title}`,
      prices.intro,
      ...prices.offers.flatMap((offer) => [
        `### ${offer.title} · ${offer.price} ${offer.tax}`,
        offer.duration,
        offer.positioning,
        ...offer.bullets.map((bullet) => `- ${bullet}`),
      ]),
      `### ${prices.bundle.title} · ${prices.bundle.price} ${prices.bundle.tax}`,
      prices.bundle.text,
      prices.honesty,
    ] : []),
    `## ${data.capabilityHeading}`,
    data.capabilityIntro,
    ...data.capabilities.flatMap((item) => [
      `### ${item.title}`,
      item.text,
    ]),
    "",
    `## ${data.workHeading}`,
    data.workIntro,
    ...data.work.flatMap((item) => [
      `### ${item.situation ?? item.title}`,
      item.text,
      ...(item.caseId ? [
        `[${item.title}](${canonicalOrigin}/${isGerman ? "projekte" : "work"}/#${item.caseId})`,
      ] : []),
    ]),
    "",
    `## ${data.engagementHeading}`,
    ...(data.engagementIntro ? [data.engagementIntro] : []),
    ...data.engagements.flatMap((item) => [
      `### ${item.title} — ${item.timing}`,
      item.text,
    ]),
    "",
    `## ${isGerman ? "Kontakt" : "Contact"}`,
    `[${isGerman ? "Gespräch buchen" : "Book a call"}](${contact.calendar})`,
    `${isGerman ? "E-Mail" : "Email"}: ${contact.email}`,
  ];

  return sections.join("\n\n");
}

export function profileMarkdown(language: Language) {
  const isGerman = language === "de";
  return [
    `# ${
      isGerman
        ? "Elias Kouloures — Berater und Architekt für angewandte KI-Transformation"
        : "Elias Kouloures — Applied AI Architect & Executive Advisor"
    }`,
    isGerman
      ? "Ich verwandle komplexe, risikoreiche KI- und Business-Herausforderungen in funktionierende Systeme, gelebte Kompetenz und klare Marktkommunikation."
      : "I turn ambiguous, high-stakes AI and business challenges into deployed systems, adopted capabilities and clear market communication.",
    `Canonical: ${canonicalOrigin}/${isGerman ? "profil" : "profile"}/`,
    "",
    "## WHY",
    isGerman
      ? "Viele Kompetenzen. Ein Ziel."
      : "Multidisciplinary expertise. Single-minded focus.",
    whyHowWhat.why.statement[language],
    whyHowWhat.why.qualifier[language],
    "",
    "## HOW",
    isGerman
      ? "Erstprinzipien, Systemdenken und globale Erfahrung verbinden sich mit KI, IT, Business, Strategie, Kommunikation und Kreativität."
      : "First-principles and systems thinking combine with global experience across AI, IT, business, strategy, communication and creativity.",
    "",
    "## WHAT",
    isGerman ? "LÖSEN / FORTBILDEN / ENTWICKELN" : "SOLVE / EDUCATE / CREATE",
    "",
    // The three pillars with their evidence, so search and AI retrieval can
    // read the proof that used to be locked inside a keynote image.
    ...whyHowWhat.pillars.flatMap((pillar) => [
      `### ${pillar.index}. ${pillar.label[language]}`,
      pillar.statement[language],
      "",
      ...pillar.proof.map(
        (item) => `- **${item.title[language]}** — ${item.detail[language]}`,
      ),
      "",
    ]),
    `## ${isGerman ? "Ausgewählte Projekte" : "Selected projects"}`,
    ...clientReferences.map(
      (item) => `- [${caseLabel(item, language)}](${canonicalOrigin}/${isGerman ? "projekte" : "work"}/#${item.id})`,
    ),
    "",
    `## ${isGerman ? "Eckdaten" : "Selected facts"}`,
    isGerman ? "- 350+ Projekte" : "- 350+ engagements and projects",
    isGerman ? "- 150+ europäische Marken" : "- 150+ European brands",
    isGerman ? "- 200+ Keynotes und Workshops" : "- 200+ keynotes and workshops",
    isGerman ? "- 24 internationale Auszeichnungen" : "- 24 international awards",
    isGerman ? "- Berlin, Muttersprachen Deutsch und Englisch" : "- Berlin-based, native German and English",
    "",
    `## ${isGerman ? "Zusammenarbeit" : "Ways to work together"}`,
    isGerman
      ? "Freelance zuerst. Verfügbar für hochwertige Projekte, Fractional- und Interim-Rollen, Keynotes und Workshops. Offen für eine außergewöhnliche Festanstellung bei einem KI-Labor oder Unternehmen, das angewandte KI wirklich ernst nimmt."
      : "Freelance first. Available for high-value projects, fractional and interim leadership, keynotes and workshops. Open to an exceptional permanent role at an AI lab or company that takes applied AI seriously.",
    "",
    `[${isGerman ? "Gespräch buchen" : "Book a call"}](${contact.calendar})`,
    `${isGerman ? "E-Mail" : "Email"}: ${contact.email}`,
  ].join("\n\n");
}

export function workMarkdown(language: Language) {
  const isGerman = language === "de";
  const intro = [
    `# ${
      isGerman
        ? "Ausgewählte Projekte — Elias Kouloures"
        : "Selected Work — Elias Kouloures"
    }`,
    isGerman
      ? "Ich löse Herausforderungen mit Systemdenken, Kreativität und KI."
      : "I solve challenges with systems thinking, creativity & AI.",
    `Canonical: ${canonicalOrigin}/${isGerman ? "projekte" : "work"}/`,
  ];

  const items = caseStudies.flatMap((item) => [
    `## ${caseLabel(item, language)}: ${item.title[language]}`,
    `${isGerman ? "Bereich" : "Domain"}: ${item.domain[language]}`,
    `${isGerman ? "Leistungen" : "Pillars"}: ${item.pillars.join(" / ")}`,
    `### ${isGerman ? "Engpass" : "Bottleneck"}`,
    item.bottleneck[language],
    `### ${isGerman ? "Umsetzung" : "Execution"}`,
    item.execution[language],
    `### ${isGerman ? "Ergebnis" : "Result"}`,
    item.result[language],
    `${isGerman ? "Eckdaten" : "Highlights"}: ${item.metrics[language].join(" · ")}`,
    ...(item.metricNote ? [item.metricNote[language]] : []),
  ]);

  return [...intro, ...items].join("\n\n");
}

export function markdownResponse(body: string) {
  return new Response(`${body}\n`, {
    headers: {
      "content-type": "text/markdown; charset=utf-8",
      "cache-control": "public, max-age=3600",
    },
  });
}
