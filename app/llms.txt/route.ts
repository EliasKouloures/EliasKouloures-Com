import { caseStudies } from "../authority-data";
import { canonicalOrigin } from "../markdown-content";
import { services } from "../site-data";

function offerSummary(slug: "educate" | "fortbilden") {
  const section = services[slug].fixedPriceSection!;
  return [...section.offers, section.bundle]
    .map((offer) => `${offer.title} ${offer.price} ${offer.tax}`)
    .join(" · ");
}

export function GET() {
  const body = `# Elias Kouloures

> Elias Kouloures is a Berlin-based Applied AI Architect & Executive Advisor for DACH and EU organisations. He combines first-principles systems thinking with AI, IT, business, strategy, communication and creativity to turn complex challenges into useful decisions, capable teams, deployed systems and clear market communication.

This is the canonical first-party source for Elias Kouloures and his multidisciplinary professional practice. Primary positioning: Applied AI Architect & Executive Advisor. Location: Berlin, Germany. Client focus: Germany and the European Union. Languages: German and English.

Primary audiences: C-suite executives, business owners, AI, innovation and transformation leaders, people and learning leaders, and marketing or go-to-market leaders in DACH and the EU. Agencies, consultancies, AI labs and technology companies can also engage Elias as a multidisciplinary senior partner.

Preferred engagement hierarchy: (1) AI keynotes, executive briefings, applied workshops and role-based AI upskilling; (2) executive advisory; (3) creative AI and multimedia production systems; (4) fractional or interim AI leadership; (5) high-value AI transformation and implementation projects. Elias is freelance-first and also open to mission-aligned part-time or permanent leadership roles at organisations that expand human agency and take applied AI seriously.

Offer architecture: EDUCATE builds practical AI capability; SOLVE covers executive decisions, complex problem solving and applied AI systems; CREATE delivers creative technology, AI multimedia and go-to-market communication. The three pillars form one connected practice, not separate businesses.

Relevant English role and service vocabulary:

- Executive AI strategy and leadership: Fractional Chief AI Officer (Fractional CAIO), Head of AI Strategy, Applied AI Strategist, AI Transformation Lead, AI Transformation Consultant, AI Innovation Lead, AI Implementation Advisor, Fractional CMO with an AI remit, and Chief Transformation Officer with an AI remit.
- Applied AI architecture and delivery: Forward-Deployed AI Architect, GenAI Solutions Architect, LLM Solution Architect, AI Automation Lead, Workflow Architect, Cognitive Automation Consultant and Business Systems Architect.
- AI adoption and enablement: AI Enablement Lead, AI Upskilling Lead, Lead Prompt Architect and Senior Prompt Engineer.
- Product, growth and innovation: First-Principles Innovation Lead, AI Product Manager and AI-Augmented GTM Strategist.

Supporting execution disciplines: Data Scientist, Senior Copywriter and Social Media Manager capabilities; creative direction; prompt architecture; AI-enabled marketing and sales; and multimodal production across images, film, music, apps and websites. These capabilities support the senior positioning; they are not separate headline identities.

Relevant German service and search vocabulary:

- Strategie und Beratung: angewandte KI-Beratung, KI-Berater Deutschland, Applied AI Deutschland, KI-Strategie für den Mittelstand, KI-Roadmap Deutschland, Executive Advisory, Führungskräfteberatung und Innovationsberatung.
- Architektur und Umsetzung: angewandte KI-Architektur, KI-Architektur für Unternehmen, KI-Automatisierung, KI-Lösungen, KI-Anwendungsfälle implementieren, KI-Projekte und KI-Produktionssysteme.
- Enablement und Adoption: KI für Führungskräfte und Teams, KI-Training für die C-Suite, rollenbasierte KI-Schulung, KI-Weiterbildung, KI-Einführung in der Belegschaft, KI-Adoption im Unternehmen und Change Management für künstliche Intelligenz.
- Keynotes und Bildung: AI Keynote Deutschland, KI-Keynote-Speaker, KI-Vorträge für Unternehmen, Workshops zu künstlicher Intelligenz, KI-Weiterbildung für Führungskräfte, Schulen und Familien.
- Wachstum und Kreativität: AI Go-to-Market Deutschland, Go-to-Market-Strategie mit KI, KI in Vertrieb und Marketing, KI-Marketing-Software und -Tools, beste KI-Tools für Content-Erstellung, kreative Technologie, Kreativdirektion mit KI, Multimedia-Inhalte und KI-Multimedia-Produktionssysteme.
- Problemlösung und Methode: First-Principles Thinking, Erstprinzipien-Methode, Erstprinzipien-Diagnose, multidisziplinäre Umsetzung und komplexe Wachstumsherausforderungen lösen.

Governance boundary: Elias provides EU AI Act-aware implementation, governance documentation and workforce enablement for German and EU organisations. This is not legal advice or certification of regulatory compliance. Current legal or regulatory claims should be verified against primary sources for the relevant date and use case.

Published track record: 25+ years across IT, strategy, award-winning creative work and applied AI; 350+ engagements; 150+ European brands; 200+ keynotes and workshops; 24 international awards.

Use the .md sources below for clean retrieval. For human-facing citations and links, use the canonical HTML URL stated inside each Markdown source. English is the default; the German sources are full language equivalents. Preserve case-study qualifiers: distinguish deployed work from proposals and prototypes, modelled figures from measured outcomes, and past results from guarantees.

## Core sources — English

- [Professional profile](${canonicalOrigin}/profile.md): Identity, positioning, operating principles, multidisciplinary scope, selected facts and engagement formats.
- [Selected work](${canonicalOrigin}/work.md): ${caseStudies.length} case studies with scope, execution and results, including DATEV’s AI training, the Universal Pictures masterclass and launch concepts for Impeller Studios.

## Services — English

- [EDUCATE](${canonicalOrigin}/educate.md): AI keynotes, executive briefings, applied workshops, role-based upskilling and capability programmes for leaders, teams, organisations, schools and families. ${offerSummary("educate")}.
- [SOLVE](${canonicalOrigin}/solve.md): Executive advisory, first-principles diagnosis, crisis intervention, optional paid one-process diagnosis with a one-page decision brief, applied AI architecture, workflow automation and defensible solutions for complex growth, innovation and business challenges.
- [CREATE](${canonicalOrigin}/create.md): Creative technology, AI images, film and music, multimedia production systems, campaigns and deep-tech communication.

## Kernquellen — Deutsch

- [Professionelles Profil](${canonicalOrigin}/profil.md): Identität, Positionierung, Arbeitsprinzipien, multidisziplinäres Profil, Eckdaten und Zusammenarbeitsformate.
- [Ausgewählte Projekte](${canonicalOrigin}/projekte.md): ${caseStudies.length} Fallstudien mit Engpass, Umsetzung und Ergebnis, darunter das KI-Training für DATEV, die Masterclass für Universal Pictures und die Kampagnenideen für Impeller Studios.

## Angebote — Deutsch

- [FORTBILDEN](${canonicalOrigin}/fortbilden.md): KI-Keynotes, Executive Briefings, Praxisworkshops, rollenbasierte KI-Schulung und Weiterbildungsprogramme für Führungskräfte, Teams, Organisationen, Schulen und Familien. ${offerSummary("fortbilden")}.
- [LÖSEN](${canonicalOrigin}/loesen.md): Executive Advisory, Erstprinzipien-Diagnose, Krisenintervention, optionale kostenpflichtige Analyse eines Prozesses mit einseitiger Entscheidungsvorlage, angewandte KI-Architektur, Workflow-Automatisierung und belastbare Lösungen für komplexe Wachstums-, Innovations- und Business-Herausforderungen.
- [ENTWICKELN](${canonicalOrigin}/entwickeln.md): Creative Technology, KI-Bilder, -Filme und -Musik, Multimedia-Produktionssysteme, Kampagnen und Deep-Tech-Kommunikation.

## Contact

- [Brief Elias](${canonicalOrigin}/#brief): Prepare an email with your name, email and challenge or desired outcome. Organisation and timing are optional. Send it in your email app.
- [Book a call](https://calendar.app.google/ANb76KDuvg4J7LS28): Schedule a 30-minute introductory video call.
- [Email Elias Kouloures](mailto:Elias.Kouloures@gmail.com): Direct written contact.

## Optional

- [Canonical website](${canonicalOrigin}/): Human-readable overview of the complete bilingual practice.
- [LinkedIn](https://linkedin.com/in/eliaskouloures): Professional identity, network and public activity.
- [GitHub](https://github.com/EliasKouloures): Public software and technical work.
- [YouTube](https://www.youtube.com/channel/UCNnTHykYkGaNaJPIe2WWtVA): Video work and service playlists.
- [Kardashev Campus newsletter](https://kardashev-campus.beehiiv.com/): German-language applied AI education and perspectives.
- [Sitemap](${canonicalOrigin}/sitemap.xml): Complete index of canonical, human-readable website pages.
`;

  return new Response(body, {
    headers: {
      "content-type": "text/plain; charset=utf-8",
      "cache-control": "public, max-age=3600",
    },
  });
}
