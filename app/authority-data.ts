import type { Language } from "./site-data";

export type Testimonial = {
  id: string;
  author: string;
  caseId?: string;
  role: string;
  quote: Record<Language, string>;
};

export type CaseStudy = {
  id: string;
  client: string | Record<Language, string>;
  domain: Record<Language, string>;
  title: Record<Language, string>;
  bottleneck: Record<Language, string>;
  execution: Record<Language, string>;
  result: Record<Language, string>;
  metrics: Record<Language, string[]>;
  metricNote?: Record<Language, string>;
  pillars: Array<"SOLVE" | "EDUCATE" | "CREATE">;
};

export function caseLabel(item: CaseStudy, language: Language) {
  return typeof item.client === "string" ? item.client : item.client[language];
}

export const testimonials: Testimonial[] = [
  {
    id: "crn",
    author: "Martin Barthel & Ewelina Barthel",
    role: "Comparative Research Network e.V.",
    quote: {
      en: "Elias is one of the most multifaceted and visionary thinkers we have engaged with in our European consortia. He combines leadership ethics and technical rigor into actionable strategies.",
      de: "Elias zählt zu den vielseitigsten und visionärsten Denkern, mit denen wir in unseren europäischen Konsortien zusammengearbeitet haben. Er verbindet Führungsethik und technische Präzision zu umsetzbaren Strategien.",
    },
  },
  {
    id: "bastian-beggel",
    author: "Prof. Bastian Beggel",
    role: "Hochschule Kaiserslautern",
    quote: {
      en: "Elias combines technical knowledge with excellent communication skills. His ability to simplify complex concepts into clear, engaging narratives makes him valuable to any organization venturing into AI.",
      de: "Elias verbindet technisches Wissen mit hervorragenden Kommunikationsfähigkeiten. Seine Fähigkeit, komplexe Konzepte in klare, fesselnde Erzählungen zu übersetzen, macht ihn für jede Organisation wertvoll, die sich mit KI beschäftigt.",
    },
  },
  {
    id: "jessica-georgi-hey",
    author: "Jessica Georgi-Hey",
    role: "the white elephant",
    quote: {
      en: "Elias’s deep understanding of both marketing and AI technology made this one of the most valuable professional development sessions I’ve attended. His hands-on approach provided immediate actionable value.",
      de: "Elias’ tiefes Verständnis für Marketing und KI-Technologie machte dies zu einer der wertvollsten beruflichen Weiterbildungen, an denen ich teilgenommen habe. Sein praxisnaher Ansatz lieferte sofort umsetzbaren Mehrwert.",
    },
  },
  {
    id: "kerstin-putschke",
    caseId: "datev",
    author: "Kerstin Putschke",
    role: "Chefredakteurin Corporate Publishing · DATEV eG",
    quote: {
      en: "Elias’s clear, practical approach makes even complex topics tangible. His knowledge of the latest AI technologies deeply impressed me.",
      de: "Mit seiner verständlichen und praxisorientierten Art macht Elias selbst komplexe Themen greifbar. Sein Wissen über die neuesten KI-Technologien hat mich schwer beeindruckt.",
    },
  },
  {
    id: "sinah-titzmann",
    author: "Sinah Titzmann",
    role: "Strategie- und Transformationskommunikation",
    quote: {
      en: "Elias met the audience at the right level, motivated them to take action, and sparked a stimulating discussion. We received consistently positive feedback and would gladly invite him back.",
      de: "Elias hat das Publikum zielgruppengerecht abgeholt, zur Umsetzung motiviert und eine anregende Diskussion entfacht. Wir erhielten durchweg positives Feedback und würden ihn gerne erneut einladen.",
    },
  },
  {
    id: "heiner-wankel",
    author: "Heiner Wankel",
    role: "Sales Enablement & CRM Expert",
    quote: {
      en: "Elias played a pivotal role in the successful launch of our software. His diligence, hands-on mindset and exceptional dedication set him apart.",
      de: "Elias spielte eine zentrale Rolle bei der erfolgreichen Einführung unserer Software. Seine Sorgfalt, Hands-on-Mentalität und sein außergewöhnliches Engagement zeichnen ihn aus.",
    },
  },
  {
    id: "jack-mamais",
    caseId: "impeller-studios",
    author: "Jack Mamais",
    role: "Professor of Game Design",
    quote: {
      en: "Elias’s creative vision and prompt-engineering mastery accelerated our marketing and PR timeline exponentially. I cannot recommend him highly enough.",
      de: "Elias’ kreative Vision und seine Meisterschaft im Prompt Engineering beschleunigten unseren Marketing- und PR-Zeitplan exponentiell. Ich kann ihn nicht nachdrücklich genug empfehlen.",
    },
  },
  {
    id: "tom-acland",
    author: "Tom Acland",
    role: "CEO · Dassault Systèmes 3DEXCITE",
    quote: {
      en: "Elias is an extremely creative craftsman and excellently focused contributor. His support helped create our successful Kickstarter campaign.",
      de: "Elias ist ein äußerst kreativer Könner und hervorragend fokussierter Mitwirkender. Seine Unterstützung half uns, eine erfolgreiche Kickstarter-Kampagne zu entwickeln.",
    },
  },
  {
    id: "florian-meimberg",
    author: "Florian Meimberg",
    role: "Director",
    quote: {
      en: "Strong. Focused. Open. Surprising. That’s exactly how a good creative should be.",
      de: "Stark. Fokussiert. Offen. Überraschend. Genau so sollte ein guter Kreativer sein.",
    },
  },
];

export const testimonialIdsByService: Record<string, string[]> = {
  solve: ["crn", "bastian-beggel", "heiner-wankel"],
  loesen: ["crn", "bastian-beggel", "heiner-wankel"],
  educate: ["jessica-georgi-hey", "kerstin-putschke", "sinah-titzmann"],
  fortbilden: ["jessica-georgi-hey", "kerstin-putschke", "sinah-titzmann"],
  create: ["jack-mamais", "tom-acland", "florian-meimberg"],
  entwickeln: ["jack-mamais", "tom-acland", "florian-meimberg"],
};

export const caseStudies: CaseStudy[] = [
  {
    id: "cobi",
    client: "COBI",
    domain: {
      en: "Global brand positioning · Product launch · Crowdfunding",
      de: "Globale Markenpositionierung · Markteinführung · Crowdfunding",
    },
    title: {
      en: "How do you sell 100+ features to someone who already owns a bike?",
      de: "Wie verkauft man über 100 Funktionen an Menschen, die schon ein Fahrrad haben?",
    },
    bottleneck: {
      en: "COBI had three weeks to launch a connected cycling system. Its biggest challenge was explaining why anyone would want it.",
      de: "COBI hatte drei Wochen bis zum Marktstart eines vernetzten Fahrradsystems. Die größte Herausforderung war zu erklären, warum man es überhaupt braucht.",
    },
    execution: {
      en: "I built the campaign around one promise. Upgrade the bike you already own. I translated the technology into everyday riding experiences, designed the Kickstarter customer journey, wrote the campaign copy and led international PR.",
      de: "Ich stellte ein Versprechen ins Zentrum der Kampagne. Mach mehr aus dem Fahrrad, das du schon hast. Ich übersetzte die Technologie in konkrete Fahrerlebnisse, konzipierte die Kickstarter-Kampagne, schrieb die Verkaufstexte und steuerte die internationale Pressearbeit.",
    },
    result: {
      en: "1,872 backers pledged $401,666 against a $100,000 goal. 103 days after the campaign, COBI reported 450+ press articles and 260+ industry enquiries. €9 million from 13 VC investors followed.",
      de: "1.872 Unterstützer sagten 401.666 US-Dollar zu. Das Ziel lag bei 100.000 US-Dollar. 103 Tage nach der Kampagne meldete COBI über 450 Presseartikel und mehr als 260 Anfragen aus der Branche. Es folgten 9 Millionen Euro von 13 VC-Investoren.",
    },
    metrics: {
      en: ["1,872 backers", "4× funding goal", "450+ press articles"],
      de: ["1.872 Unterstützer", "4× das Finanzierungsziel", "450+ Presseartikel"],
    },
    pillars: ["SOLVE", "CREATE"],
  },
  {
    id: "samsung",
    client: "Samsung",
    domain: {
      en: "AI engineering · Knowledge architecture · Retail enablement",
      de: "KI-Entwicklung · Wissensarchitektur · Verkaufsunterstützung",
    },
    title: {
      en: "An AI sales assistant for Samsung. Our team built a working prototype in eight days.",
      de: "Ein KI-Verkaufsassistent für Samsung. Unser Team entwickelte in acht Tagen einen funktionierenden Prototyp.",
    },
    bottleneck: {
      en: "Samsung needed sales staff across Germany to answer questions about new products from day one. In-person training alone couldn’t reach every store in time.",
      de: "Das Verkaufspersonal sollte ab dem ersten Tag Fragen zu neuen Samsung-Produkten beantworten können. Mit Präsenzschulungen allein ließen sich nicht alle Geschäfte rechtzeitig erreichen.",
    },
    execution: {
      en: "I designed the assistant’s user experience, structured the product data and wrote the instructions for the AI. I worked with the development team to test how the assistant answered product questions by text and voice.",
      de: "Ich konzipierte die Benutzerführung, strukturierte die Produktdaten und schrieb die Anweisungen für die KI. Gemeinsam mit dem Entwicklungsteam testete ich, wie der Assistent Produktfragen per Text und Sprache beantwortete.",
    },
    result: {
      en: "Our working prototype answered product questions by text and voice. The target was 7,200 stores in Germany.",
      de: "Unser Prototyp beantwortete Produktfragen per Text und Sprache. Ziel waren 7.200 Geschäfte in Deutschland.",
    },
    metrics: {
      en: ["Team prototype", "8 days", "7,200 target stores"],
      de: ["Prototyp im Team", "8 Tage", "7.200 Zielstandorte"],
    },
    pillars: ["SOLVE", "EDUCATE"],
  },
  {
    id: "eon",
    client: "E.ON",
    domain: {
      en: "Executive strategy · AI-assisted venture development",
      de: "Vorstandsstrategie · KI-gestützte Geschäftsentwicklung",
    },
    title: {
      en: "Four hours to develop a strategy that had stalled for five months.",
      de: "Vier Stunden für eine Strategie, die seit fünf Monaten feststeckte.",
    },
    bottleneck: {
      en: "E.ON was exploring an international innovation outpost. After months of discussion, leadership still needed a concrete basis for deciding how to proceed.",
      de: "E.ON prüfte den Aufbau eines internationalen Innovationsstandorts. Nach monatelangen Diskussionen fehlte der Geschäftsführung weiterhin eine konkrete Entscheidungsgrundlage.",
    },
    execution: {
      en: "I developed a board-level strategy in four hours. I compared three launch scenarios, including staffing, costs, timelines and operational risks. In the three-day AI-Augmented Innovation Bootcamp that followed in April 2026, I created and led “The Embodied Centaur”, the 90-minute AI masterclass for 14 department heads and experts on day one. I equipped four teams with my prompt optimiser and Munich energy research for their venture pitch.",
      de: "Ich erarbeitete in vier Stunden eine Vorstandsstrategie. Ich verglich drei Umsetzungsszenarien hinsichtlich Personal, Kosten, Zeitbedarf und operativer Risiken. Im anschließenden dreitägigen AI-Augmented Innovation Bootcamp im April 2026 entwickelte und leitete ich „The Embodied Centaur“, die 90-minütige KI-Masterclass für 14 Abteilungsleiter und Fachleute am ersten Tag. Vier Teams stattete ich für ihren Venture-Pitch mit meinem Prompt-Optimierer und meiner Münchner Energie-Recherche aus.",
    },
    result: {
      en: "The strategy was an unpaid proof of competence ahead of the pilot, first estimated at €50,000. The three-day bootcamp gave E.ON’s department heads and experts practical experience of turning strategic research into venture proposals and decision-ready presentations.",
      de: "Die Strategie war ein unbezahlter Kompetenznachweis vor dem Pilotprojekt, das zunächst auf 50.000 Euro geschätzt wurde. Im dreitägigen Bootcamp erarbeiteten Abteilungsleiter und Fachleute von E.ON, wie aus strategischer Recherche konkrete Geschäftsideen und entscheidungsreife Präsentationen entstehen.",
    },
    metrics: {
      en: ["4-hour strategy", "Pilot first estimated at €50,000", "90-minute AI masterclass"],
      de: ["4 Stunden Strategieentwicklung", "Pilot zunächst auf 50.000 € geschätzt", "90-minütige KI-Masterclass"],
    },
    pillars: ["SOLVE", "EDUCATE"],
  },
  {
    id: "galapagos",
    client: "Galapagos",
    domain: {
      en: "ÆVE · Fractional CMO",
      de: "ÆVE · Fractional CMO",
    },
    title: {
      en: "From automating enquiries to leading marketing for ÆVE.",
      de: "Von der automatisierten Anfrage zur Marketingverantwortung für ÆVE.",
    },
    bottleneck: {
      en: "More advertising would generate more enquiries. But who would follow up, which offers would turn into bookings and how would management know what worked?",
      de: "Mehr Werbung würde mehr Anfragen bringen. Aber wer fasst nach? Welche Angebote führen zu Buchungen? Und woran erkennt die Geschäftsführung, was funktioniert?",
    },
    execution: {
      en: "I started by automating incoming enquiries with Claude, n8n and Pipedrive. My mandate expanded to repositioning ÆVE, redesigning its brand identity, building its website and running acquisition campaigns. I also handled corporate event enquiries myself before handing sales back to the team.",
      de: "Mein erster Auftrag war die Automatisierung eingehender Anfragen mit Claude, n8n und Pipedrive. Daraus entstand die Verantwortung für die Neupositionierung von ÆVE, den Markenauftritt, die Website und Akquisekampagnen. Firmenanfragen betreute ich zeitweise selbst, bevor ich den Vertrieb wieder ans Team übergab.",
    },
    result: {
      en: "AI drafts personalised replies and flags the next step for sales. Internal records show that the system sent automatic first replies to 25 of 58 new enquiries from 20 November to 16 December 2026. The rest went to the team for a call or review. In 4 timed cases from 9 to 16 December, the mail server accepted the automatic reply roughly 30–40 seconds after the enquiry was sent. These timings exclude human response time. Lexware updates payment status in Pipedrive. Weekly management reports distinguish open offers from confirmed bookings with verified deposits.",
      de: "Die KI entwirft persönliche Antworten und zeigt dem Vertrieb den nächsten Schritt. Interne Daten zeigen, dass das System vom 20. November bis 16. Dezember 2026 auf 25 von 58 neuen Anfragen automatisch antwortete. Die übrigen gingen zur Prüfung oder zum Rückruf ans Team. In 4 gemessenen Fällen vom 9. bis 16. Dezember nahm der Mailserver die automatische Antwort rund 30–40 Sekunden nach Versand der Anfrage an. Die Zeit bis zur persönlichen Antwort des Teams wurde dabei nicht gemessen. Lexware aktualisiert den Zahlungsstand in Pipedrive. Der Wochenbericht für die Geschäftsführung unterscheidet offene Angebote von bestätigten Buchungen mit belegter Anzahlung.",
    },
    metrics: {
      en: ["Brand & acquisition", "AI-powered sales operations", "Payment tracking & reporting"],
      de: ["Marke & Kundengewinnung", "KI im Vertrieb", "Zahlungsabgleich & Reporting"],
    },
    pillars: ["SOLVE", "CREATE"],
  },
  {
    id: "360x",
    client: "Commerzbank · 360X",
    domain: {
      en: "Fintech positioning · Digital customer journeys · UX writing",
      de: "Fintech-Positionierung · Digitale Kundenreisen · UX-Writing",
    },
    title: {
      en: "How do you buy a share in a work of art online?",
      de: "Wie kauft man online Anteile an einem Kunstwerk?",
    },
    bottleneck: {
      en: "360X needed to show investors how to buy shares in art and real estate. The platform also had to attract owners willing to offer those assets.",
      de: "360X musste erklären, wie Anleger Anteile an Kunstwerken und Immobilien erwerben können. Gleichzeitig galt es, Eigentümer dafür zu gewinnen, diese auf der Plattform anzubieten.",
    },
    execution: {
      en: "I developed the website strategy, information architecture and English copy. I designed separate applications for professional investors and asset owners. Investors could specify what they wanted to invest in and how much. Owners could submit proof of ownership.",
      de: "Ich entwickelte Strategie, Struktur und englische Texte für die Website. Ich konzipierte zwei Anmeldewege. Professionelle Anleger konnten angeben, worin und wie viel sie investieren wollten. Eigentümer konnten ihren Eigentumsnachweis einreichen.",
    },
    result: {
      en: "Within ten days, I delivered the website concept and the first draft of the English copy for both application paths.",
      de: "Nach zehn Tagen lagen das Website-Konzept und der erste Entwurf der englischen Texte für beide Anmeldewege vor.",
    },
    metrics: {
      en: ["10-day sprint", "2 application paths", "English website copy"],
      de: ["10 Tage für das Konzept", "2 Anmeldewege", "Englische Website-Texte"],
    },
    pillars: ["SOLVE", "CREATE"],
  },
  {
    id: "waldorf-future-lab",
    client: "Waldorf Future Lab",
    domain: {
      en: "AI literacy · Education · Independent judgement",
      de: "KI-Kompetenz · Bildung · Eigenständiges Urteilen",
    },
    title: {
      en: "What should children still learn to do for themselves?",
      de: "Was sollten Kinder auch mit KI noch selbst können?",
    },
    bottleneck: {
      en: "Teachers wanted relief from administrative work. Parents and students wanted to understand where AI could help learning and where it might undermine independent thinking.",
      de: "Lehrkräfte wünschten sich Entlastung im Schulalltag. Eltern und Schüler wollten verstehen, wo KI das Lernen unterstützt und wo sie das eigenständige Denken beeinträchtigen kann.",
    },
    execution: {
      en: "I designed and delivered four hands-on workshops. Participants built personal AI assistants, explored practical design projects, checked research against original sources and used AI to investigate future career paths.",
      de: "Ich entwickelte und leitete vier Praxisworkshops. Die Teilnehmenden erstellten eigene KI-Assistenten, planten handwerkliche Projekte, überprüften Rechercheergebnisse anhand von Originalquellen und erkundeten mögliche Berufswege.",
    },
    result: {
      en: "More than 100 teachers, parents and students took part. I developed four AI assistants and over 100 pages of learning material for the workshops. Each workshop connected AI capabilities to Waldorf education’s emphasis on thinking, feeling and doing.",
      de: "Mehr als 100 Lehrkräfte, Eltern und Schüler nahmen teil. Für die Workshops entwickelte ich vier KI-Assistenten und über 100 Seiten Lernmaterial. Jeder Workshop verband die Möglichkeiten der KI mit dem Waldorf-Prinzip von Kopf, Herz und Hand.",
    },
    metrics: {
      en: ["4 hands-on workshops", "100+ participants", "4 AI assistants"],
      de: ["4 Praxisworkshops", "100+ Teilnehmende", "4 KI-Assistenten"],
    },
    pillars: ["EDUCATE"],
  },
  {
    id: "hazumfefer",
    client: "High-End Hazumfefer",
    domain: {
      en: "Creative AI production · B2B sales communication",
      de: "Kreativproduktion mit KI · B2B-Vertriebskommunikation",
    },
    title: {
      en: "What do 32,000 lumens look like at your event?",
      de: "Wie sehen 32.000 Lumen auf Ihrer Veranstaltung aus?",
    },
    bottleneck: {
      en: "An event technology provider had a powerful 4K projection system. Its sales materials described the hardware, leaving organisers to imagine what they could create with it.",
      de: "Ein Veranstaltungstechniker verfügte über ein leistungsstarkes 4K-Projektionssystem. Seine Verkaufsunterlagen beschrieben die Hardware. Was sich damit inszenieren ließ, blieb der Vorstellungskraft der Kunden überlassen.",
    },
    execution: {
      en: "I developed four distinct creative approaches for different audiences, from festival organisers to corporate decision-makers. Using AI, I produced four pitch decks, four promotional flyers and four videos in under an hour, including the briefing.",
      de: "Ich entwickelte vier unterschiedliche Kreativkonzepte für Zielgruppen vom Festivalveranstalter bis zur Geschäftsführung. Mit KI produzierte ich vier Präsentationen, vier Werbeflyer und vier Videos in weniger als einer Stunde, einschließlich Briefing.",
    },
    result: {
      en: "The sales team could now show each prospect what an immersive production might look like in their own setting and present the complete service behind it.",
      de: "Der Vertrieb konnte Interessenten nun zeigen, wie eine immersive Inszenierung in ihrem jeweiligen Umfeld aussehen könnte und welche Leistungen dafür nötig sind.",
    },
    metrics: {
      en: ["12 sales assets", "4 audience-specific approaches", "Under 1 hour"],
      de: ["12 Vertriebsmedien", "4 Zielgruppenkonzepte", "Unter 1 Stunde"],
    },
    pillars: ["CREATE"],
  },
  {
    id: "berlin-hospitality",
    client: "Berlin hospitality venue",
    domain: {
      en: "Crisis management · Business model innovation · Operations",
      de: "Krisenmanagement · Geschäftsmodellentwicklung · Betrieb",
    },
    title: {
      en: "The doors closed. €13,000 in monthly fixed costs remained.",
      de: "Die Türen waren zu. 13.000 Euro Fixkosten blieben.",
    },
    bottleneck: {
      en: "Lockdown eliminated an established venue’s regular revenue overnight. The business needed to protect 35 jobs without investing in new equipment.",
      de: "Der Lockdown entzog einem etablierten Veranstaltungsbetrieb über Nacht seine regulären Einnahmen. 35 Arbeitsplätze standen auf dem Spiel. Geld für neue Technik fehlte.",
    },
    execution: {
      en: "I turned the existing venue into a livestreaming studio and developed the production workflows, artist briefings and operating procedures needed to coordinate eight to twelve performers every week.",
      de: "Ich verwandelte die bestehenden Räume in ein Livestreaming-Studio und entwickelte Produktionsabläufe, Künstlerbriefings und Arbeitsanweisungen für acht bis zwölf wechselnde Künstler pro Woche.",
    },
    result: {
      en: "Over 18 months, we protected 35 jobs and covered €13,000 in monthly fixed costs. The business also built a mailing list of 20,000 subscribers it could reach directly.",
      de: "Über 18 Monate sicherten wir 35 Arbeitsplätze und deckten monatlich 13.000 Euro Fixkosten. Zusätzlich entstand ein Verteiler mit 20.000 Abonnenten, die der Betrieb direkt erreichen konnte.",
    },
    metrics: {
      en: [
        "35 jobs protected",
        "€0 capital expenditure",
        "€13,000 monthly fixed costs covered",
        "20,000 subscribers",
      ],
      de: [
        "35 Arbeitsplätze gesichert",
        "0 € Investitionskosten",
        "13.000 € monatliche Fixkosten gedeckt",
        "20.000 Abonnenten",
      ],
    },
    pillars: ["SOLVE", "CREATE"],
  },
  {
    id: "eu-transform",
    client: "EU TRANSFORM",
    domain: {
      en: "Workforce strategy · AI transformation · Reskilling",
      de: "Personalstrategie · KI-Transformation · Weiterbildung",
    },
    title: {
      en: "When AI takes over data entry, what happens to the person doing it?",
      de: "Wenn KI die Dateneingabe übernimmt, was wird aus den Menschen dahinter?",
    },
    bottleneck: {
      en: "European organisations face a difficult decision. How can they automate routine work while retaining employees’ experience and institutional knowledge?",
      de: "Europäische Unternehmen stehen vor einer schwierigen Entscheidung. Wie lassen sich Routinetätigkeiten automatisieren und gleichzeitig Erfahrung und betriebliches Wissen erhalten?",
    },
    execution: {
      en: "After contributing as an AI expert to TRANSFORM’s ethics panel, I developed a four-module reskilling framework. I mapped emerging human and technical skills against seven declining categories of work and identified practical transitions between roles.",
      de: "Nach meinem Beitrag als KI-Experte im Ethikpanel von TRANSFORM entwickelte ich ein vierteiliges Weiterbildungsmodell. Ich ordnete aufkommende menschliche und technische Kompetenzen sieben rückläufigen Tätigkeitsfeldern zu und erarbeitete konkrete berufliche Übergänge.",
    },
    result: {
      en: "One proposed transition would take employees from entering data to checking its quality and handling exceptions. The framework gives organisations a starting point for designing and measuring similar transitions across their workforce.",
      de: "Ein Beispiel ist der Wechsel von der Dateneingabe zur Qualitätssicherung und Bearbeitung von Ausnahmefällen. Das Modell liefert Unternehmen eine Grundlage, um solche Übergänge gezielt zu planen und ihren Erfolg zu messen.",
    },
    metrics: {
      en: [
        "4 training modules",
        "20 emerging skills",
        "7 categories of work analysed",
      ],
      de: [
        "4 Weiterbildungsmodule",
        "20 Zukunftskompetenzen",
        "7 analysierte Tätigkeitsfelder",
      ],
    },
    pillars: ["SOLVE", "EDUCATE"],
  },
  {
    id: "asu-max-planck",
    client: "ASU & Max Planck",
    domain: {
      en: "Decision science · AI simulation · Concept development",
      de: "Entscheidungsforschung · KI-Simulation · Konzeptentwicklung",
    },
    title: {
      en: "Who is missing from the room when a city decides how to use its water?",
      de: "Wer fehlt am Tisch, wenn eine Stadt über die Verteilung ihres Wassers entscheidet?",
    },
    bottleneck: {
      en: "Policy simulations can show how a decision affects an entire region. They often struggle to show what it means for an individual farmer, family or business owner.",
      de: "Politische Simulationen können zeigen, wie sich eine Entscheidung auf eine ganze Region auswirkt. Was sie für einen einzelnen Landwirt, eine Familie oder einen Kleinbetrieb bedeutet, bleibt oft abstrakt.",
    },
    execution: {
      en: "For the Decision Theater Ideathon, I developed Unheard Voices. The concept uses demographic data and AI-generated stakeholder simulations to explore how different groups might experience the same policy decision.",
      de: "Für den Decision Theater Ideathon entwickelte ich Unheard Voices. Das Konzept verbindet demografische Daten mit KI-simulierten Perspektiven, um die unterschiedlichen Folgen derselben politischen Entscheidung sichtbar zu machen.",
    },
    result: {
      en: "In under eight hours, I developed 24 concepts and submitted a complete proposal for a Phoenix water-policy pilot. It included three to five simulated perspectives, evaluation criteria and safeguards against stereotyping.",
      de: "In weniger als acht Stunden entwickelte ich 24 Konzepte und reichte einen vollständigen Pilotvorschlag zur Wasserpolitik in Phoenix ein. Er umfasste drei bis fünf simulierte Perspektiven, Bewertungskriterien und Maßnahmen gegen stereotype Darstellungen.",
    },
    metrics: {
      en: ["Under 8 hours", "24 concepts", "24-slide pilot proposal"],
      de: ["Unter 8 Stunden", "24 Konzepte", "24-seitiger Pilotvorschlag"],
    },
    pillars: ["SOLVE", "CREATE"],
  },
  {
    id: "laisterdam",
    client: "Laisterdam Rijksmonument",
    domain: {
      en: "Heritage conservation · Energy efficiency · Applied AI",
      de: "Denkmalschutz · Energieeffizienz · Angewandte KI",
    },
    title: {
      en: "How do you warm a historic classroom without changing its windows?",
      de: "Wie wird ein historisches Klassenzimmer warm, ohne seine Fenster auszutauschen?",
    },
    bottleneck: {
      en: "A Dutch school faced draughts, single glazing and a classroom with one of its two heaters out of service. Heritage restrictions limited its renovation options.",
      de: "Eine niederländische Schule kämpfte mit Zugluft, Einfachverglasung und einem Klassenzimmer, in dem nur einer von zwei Heizkörpern funktionierte. Der Denkmalschutz schränkte die Möglichkeiten zur Sanierung ein.",
    },
    execution: {
      en: "Working independently at the CicloSchools hackathon, I used AI to develop a reversible retrofit strategy combining removable secondary glazing, heating controls and ventilation improvements. I also designed an experiment pupils could use to measure the results.",
      de: "Beim CicloSchools-Hackathon entwickelte ich eigenständig mit KI ein reversibles Sanierungskonzept aus herausnehmbarer Innenverglasung, Heizungssteuerung und verbesserter Lüftung. Zusätzlich konzipierte ich ein Experiment, mit dem die Schüler selbst die Wirkung messen können.",
    },
    result: {
      en: "I delivered a 90-day action plan and an eight-week pilot design. Its targets included 60% fewer complaints about draughts and at least 25% less heating runtime.",
      de: "Ich erarbeitete einen 90-Tage-Maßnahmenplan und ein Konzept für einen achtwöchigen Pilotversuch. Zu den Zielen gehörten 60 Prozent weniger Beschwerden über Zugluft und mindestens 25 Prozent weniger Heizlaufzeit.",
    },
    metrics: {
      en: [
        "8-week pilot design",
        "60% fewer draught complaints targeted",
        "25% lower heating runtime targeted",
      ],
      de: [
        "8 Wochen Pilotdauer geplant",
        "Ziel −60 % Zugluftbeschwerden",
        "Ziel −25 % Heizlaufzeit",
      ],
    },
    pillars: ["SOLVE", "CREATE"],
  },
  {
    id: "beat-em-hub",
    client: "Beat Em Hub · Games Ground",
    domain: {
      en: "Brand strategy · B2B acquisition · Gaming culture",
      de: "Markenstrategie · B2B-Akquise · Gaming-Kultur",
    },
    title: {
      en: "How gaming culture became a business that companies could book.",
      de: "Wie aus Gaming-Kultur ein buchbares Geschäftsmodell wurde.",
    },
    bottleneck: {
      en: "Beat Em Hub knew how to bring gaming communities together. The challenge was turning that expertise into a commercial offer for companies, festivals and event organisers without a paid-media budget.",
      de: "Beat Em Hub wusste, wie man Gaming-Communities zusammenbringt. Die Herausforderung bestand darin, daraus ein attraktives Angebot für Unternehmen, Festivals und Veranstalter zu entwickeln. Ohne bezahlte Werbung.",
    },
    execution: {
      en: "I developed the positioning and launch strategy, built the website and created sales decks tailored to individual prospects. I translated the team’s gaming expertise into concrete event formats, from employee experiences to large-scale festival productions.",
      de: "Ich entwickelte die Positionierung und Markteintrittsstrategie, erstellte die Website und schrieb individuelle Akquisepräsentationen für potenzielle Kunden. Aus der Gaming-Expertise des Teams entstanden konkrete Veranstaltungsangebote, vom Mitarbeiterevent bis zur großflächigen Festivalproduktion.",
    },
    result: {
      en: "Beat Em Hub won commercial bookings and laid the groundwork for Games Ground Berlin. The festival later invited me to give a keynote.",
      de: "Beat Em Hub gewann Geschäftskunden und legte den Grundstein für Games Ground Berlin. Das Festival lud mich später als Keynote-Speaker ein.",
    },
    metrics: {
      en: [
        "€0 paid-media budget",
        "B2B launch and acquisition",
        "Games Ground keynote invitation",
      ],
      de: [
        "0 € Mediabudget",
        "B2B-Markteintritt und Akquise",
        "Einladung als Games-Ground-Keynote-Speaker",
      ],
    },
    pillars: ["CREATE"],
  },
  {
    id: "acquisition-review",
    client: {
      en: "Confidential acquisition",
      de: "Vertrauliche Firmenübernahme",
    },
    domain: {
      en: "M&A due diligence · Business succession · AI strategy",
      de: "M&A-Due-Diligence · Unternehmensnachfolge · KI-Strategie",
    },
    title: {
      en: "Almost €1 million at stake. A year to decide.",
      de: "Fast 1 Mio. € standen auf dem Spiel. Ein Jahr gewonnen.",
    },
    bottleneck: {
      en: "A prospective buyer asked me how AI could make an acquisition more profitable. Reviewing the offer, I discovered that he would personally guarantee bank loans while the seller retained operational control.",
      de: "Ein Kaufinteressent fragte mich, wie KI die Übernahme eines Unternehmens rentabler machen könnte. Bei der Prüfung des Angebots stellte ich fest, dass er persönlich für Bankkredite bürgen sollte, während der Verkäufer die operative Kontrolle behielt.",
    },
    execution: {
      en: "Across five rounds, I reconstructed the financials, examined shareholder agreements, tested the IT infrastructure assumptions and modelled alternative deal structures in five financial models. The purchase price, transaction costs and proposed guarantees put almost €1 million at risk. I developed a counteroffer linking personal liability to decision-making authority and part of the purchase price to handover milestones.",
      de: "In fünf Analyserunden rekonstruierte ich die Finanzlage, prüfte Gesellschaftsverträge und IT-Risiken und modellierte alternative Kaufkonditionen in fünf Finanzmodellen. Kaufpreis, Nebenkosten und vorgesehene Bürgschaften ergaben ein Gesamtrisiko von fast 1 Mio. €. Mein Gegenvorschlag koppelte die persönliche Haftung an Mitspracherechte und die Freigabe eines Teils des Kaufpreises an konkrete Übergabeziele.",
    },
    result: {
      en: "The parties agreed better terms in principle. The buyer gained a year to work alongside the seller before deciding whether to acquire the company. Both subsequently commissioned me to advise on business strategy, succession and AI implementation.",
      de: "Beide Seiten verständigten sich grundsätzlich auf bessere Konditionen für den Käufer. Er gewann ein Jahr, um mit dem Verkäufer zusammenzuarbeiten, bevor er über den Kauf entscheidet. Anschließend beauftragten mich beide mit der Beratung zu Unternehmensstrategie, Nachfolge und KI-Einsatz.",
    },
    metrics: {
      en: ["5 analytical rounds in 25 days", "Up to 20,000 simulated futures per option¹", "Follow-on mandate from both sides"],
      de: ["5 Analyserunden in 25 Tagen", "Bis zu 20.000 simulierte Zukünfte je Variante¹", "Folgeauftrag von beiden Seiten"],
    },
    metricNote: {
      en: "¹ Final Monte Carlo model.",
      de: "¹ Finales Monte-Carlo-Modell.",
    },
    pillars: ["SOLVE"],
  },
  {
    id: "datev",
    client: "DATEV",
    domain: {
      en: "AI training · Corporate communications",
      de: "KI-Training · Unternehmenskommunikation",
    },
    title: {
      en: "A one-hour talk led to a six-hour AI workshop.",
      de: "Aus einer Stunde KI-Einstieg wurden sechs Stunden Praxis.",
    },
    bottleneck: {
      en: "Where could AI help DATEV’s communications teams in their daily work? A product announcement and a crisis statement call for very different judgement.",
      de: "Wo hilft KI den Kommunikationsteams von DATEV im Alltag? Ein Beitrag über ein neues Produkt und eine Stellungnahme im Krisenfall verlangen ganz unterschiedliche Entscheidungen.",
    },
    execution: {
      en: "I analysed AI applications across marketing operations, media planning, content and editorial. After my introductory talk and Q&A, DATEV commissioned a six-hour workshop. I designed eight exercises, from turning product information into a LinkedIn post to drafting a crisis response.",
      de: "Ich analysierte KI-Anwendungen für Marketingprozesse, Mediaplanung, Content und Redaktion. Nach meinem Einführungsvortrag mit Fragerunde beauftragte mich DATEV mit einem sechsstündigen Workshop. Ich entwickelte acht Übungen, vom LinkedIn-Beitrag auf Basis von Produktinformationen bis zur ersten Stellungnahme im Krisenfall.",
    },
    result: {
      en: "Each exercise gave participants ten minutes to write, ten to discuss their choices and ten to compare their drafts with worked examples. They could see where a different instruction changed the tone, accuracy or usefulness of the text.",
      de: "Pro Übung hatten die Teilnehmenden zehn Minuten zum Schreiben, zehn für die Diskussion und zehn für den Vergleich mit Musterlösungen. So konnten sie prüfen, wie sich andere Anweisungen auf Tonfall, Genauigkeit und Nutzwert der Texte auswirkten.",
    },
    metrics: {
      en: ["1-hour introduction", "6-hour follow-up", "8 practical exercises"],
      de: ["1 Stunde Einstieg", "6 Stunden Vertiefung", "8 Praxisübungen"],
    },
    pillars: ["EDUCATE", "SOLVE"],
  },
  {
    id: "universal-pictures",
    client: "Universal Pictures",
    domain: {
      en: "Film marketing · AI masterclass · Creative development",
      de: "Filmmarketing · KI-Masterclass · Konzeptentwicklung",
    },
    title: {
      en: "AI suggested 20 German film titles. Which four would you pitch?",
      de: "Die KI schlägt 20 Filmtitel vor. Welche vier kommen in die engere Wahl?",
    },
    bottleneck: {
      en: "A film title can suggest a thriller to one audience and a comedy to another. How do you judge whether a title sets the right expectations for the people you want to reach?",
      de: "Derselbe Filmtitel kann für die einen nach Thriller klingen, für die anderen nach Komödie. Wie lässt sich beurteilen, ob er beim gewünschten Publikum die richtigen Erwartungen weckt?",
    },
    execution: {
      en: "I taught a prompt engineering masterclass for Universal Pictures using two film briefs. I showed how to build audience profiles, develop German title options and assess each one against the film’s tone and intended audience.",
      de: "Ich leitete für Universal Pictures eine Masterclass zum Prompt Engineering. Anhand zweier Filmbriefings zeigte ich, wie man Zielgruppenprofile erstellt, deutsche Titel entwickelt und prüft, welche Vorschläge zu Film und Publikum passen.",
    },
    result: {
      en: "For the first film, I narrowed 20 titles to four and explained the choices. For the second, I developed eight promotional concepts, including a social video series and a soundtrack playlist. The team received reusable prompts for future briefs.",
      de: "Für den ersten Film wählte ich aus 20 Titeln vier aus und begründete meine Auswahl. Für den zweiten entwickelte ich acht Werbeideen, darunter eine Videoserie für Social Media und eine Playlist zum Soundtrack. Das Team erhielt Prompt-Vorlagen für weitere Briefings.",
    },
    metrics: {
      en: ["20 German title options", "4 titles shortlisted", "8 promotional concepts"],
      de: ["20 deutsche Titelvorschläge", "4 Titel in der engeren Wahl", "8 Werbeideen"],
    },
    pillars: ["EDUCATE", "CREATE"],
  },
  {
    id: "impeller-studios",
    client: "Impeller Studios",
    domain: {
      en: "Game launch strategy · AI-assisted campaign development",
      de: "Markteinführung · KI-gestützte Kampagnenentwicklung",
    },
    title: {
      en: "How do you sell the physics of spaceflight before anyone plays?",
      de: "Wie macht man die Physik des Raumflugs schon vor dem ersten Spiel erlebbar?",
    },
    bottleneck: {
      en: "Impeller Studios wanted more players to add In The Black to their Steam wishlist. A screenshot could show the spacecraft. How could it convey the feel of flying one under realistic conditions?",
      de: "Impeller Studios wollte mehr Spieler dazu bewegen, In The Black auf ihre Steam-Wunschliste zu setzen. Ein Screenshot zeigt das Raumschiff. Doch wie vermittelt man das Gefühl, es unter realistischen Bedingungen zu fliegen?",
    },
    execution: {
      en: "I structured the launch brief around 18 questions about the audience, positioning, channels and commercial goals. From that brief, I developed 14 launch concepts for film, live events and social media with the help of AI.",
      de: "Ich strukturierte das Briefing anhand von 18 Fragen zu Zielgruppe, Positionierung, Kanälen und Geschäftszielen. Auf dieser Grundlage entwickelte ich mit KI 14 Kampagnenkonzepte für Film, Live-Events und Social Media.",
    },
    result: {
      en: "I proposed a film in which space experts test the game, a safety video for a fictional space airline and an augmented reality cockpit preview. Jack Mamais later credited my work with speeding up the studio’s marketing and PR.",
      de: "Ich schlug unter anderem einen Spieltest mit Raumfahrtexperten, ein Sicherheitsvideo für eine fiktive Weltraumfluglinie und eine Cockpit-Vorschau in Augmented Reality vor. Laut Jack Mamais beschleunigte meine Arbeit die Marketing- und PR-Vorbereitung des Studios.",
    },
    metrics: {
      en: ["18 briefing questions", "14 launch concepts", "Focus on Steam wishlists"],
      de: ["18 Leitfragen", "14 Kampagnenideen", "Fokus auf Steam-Wunschlisten"],
    },
    pillars: ["SOLVE", "CREATE"],
  },
];

// The confidential acquisition belongs in the portfolio only.
export const clientReferences = caseStudies.filter((item) => item.id !== "acquisition-review");

/**
 * Why–How–What, as structured content rather than baked image text.
 * Native markup keeps this readable at every viewport, indexable by search
 * and AI retrieval, translatable, and correctable without regenerating art.
 */
export type WhwPillar = {
  index: string;
  label: Record<Language, string>;
  statement: Record<Language, string>;
  proof: Array<{ title: Record<Language, string>; detail: Record<Language, string> }>;
};

export const whyHowWhat = {
  eyebrow: { en: "WHY · HOW · WHAT", de: "WHY · HOW · WHAT" },
  frameworkNote: {
    en: "Structured with Simon Sinek’s Why-How-What framework.",
    de: "Strukturiert nach Simon Sineks Why-How-What-Framework.",
  },
  why: {
    label: { en: "WHY", de: "WHY" },
    statement: {
      en: "Safeguard and accelerate human progress.",
      de: "Den menschlichen Fortschritt sichern und beschleunigen.",
    },
  },
  how: {
    label: { en: "HOW", de: "HOW" },
    lead: {
      en: "First-principles systems thinking,",
      de: "Systemdenken aus ersten Prinzipien,",
    },
    statement: {
      en: "global experience and multidisciplinary expertise across AI, IT, business, strategy, communication and creativity.",
      de: "globale Erfahrung und multidisziplinäre Expertise in KI, IT, Wirtschaft, Strategie, Kommunikation und Kreativität.",
    },
  },
  whatLabel: { en: "WHAT", de: "WHAT" },
  proofLabel: { en: "Proof", de: "Belege" },
  pillars: [
    {
      index: "01",
      label: { en: "SOLVE", de: "LÖSEN" },
      statement: {
        en: "Solve the most urgent and complex challenges with compliance-grade solutions and innovations.",
        de: "Die dringendsten und komplexesten Herausforderungen mit compliance-fähigen Lösungen und Innovationen bewältigen.",
      },
      proof: [
        {
          title: { en: "Galapagos · ÆVE · Fractional CMO", de: "Galapagos · ÆVE · Fractional CMO" },
          detail: {
            en: "I automated enquiry handling, repositioned ÆVE, built its website and connected marketing, sales and payment tracking.",
            de: "Ich automatisierte die Bearbeitung von Anfragen, positionierte ÆVE neu, erstellte die Website und verband Marketing, Vertrieb und Zahlungsabgleich.",
          },
        },
        {
          title: { en: "Samsung AI sales assistant", de: "KI-Verkaufsassistent für Samsung" },
          detail: {
            en: "I structured the product knowledge and wrote the AI instructions. Our team built a prototype in eight days. The target was 7,200 stores.",
            de: "Ich strukturierte das Produktwissen und schrieb die KI-Anweisungen. Unser Team entwickelte in acht Tagen einen Prototyp. Ziel waren 7.200 Geschäfte.",
          },
        },
        {
          title: { en: "Rescued Berlin hospitality venue", de: "Berliner Gastronomiebetrieb gerettet" },
          detail: {
            en: "I turned the venue into a livestreaming studio using existing equipment. We covered €13,000 in monthly fixed costs and protected 35 jobs.",
            de: "Mit vorhandener Technik verwandelte ich die Räume in ein Livestreaming-Studio. Wir deckten monatlich 13.000 € Fixkosten und sicherten 35 Arbeitsplätze.",
          },
        },
        {
          title: { en: "E.ON innovation strategy", de: "Innovationsstrategie für E.ON" },
          detail: {
            en: "I compared three launch scenarios for an international innovation outpost in four hours.",
            de: "Ich verglich in vier Stunden drei Szenarien für den Aufbau eines internationalen Innovationsstandorts.",
          },
        },
        {
          title: { en: "E.ON AI masterclass", de: "KI-Masterclass für E.ON" },
          detail: {
            en: "On day one of a three-day AI-Augmented Innovation Bootcamp, I led a 90-minute AI masterclass for 14 department heads and experts.",
            de: "Am ersten Tag eines dreitägigen AI-Augmented Innovation Bootcamps leitete ich eine 90-minütige KI-Masterclass für 14 Abteilungsleiter und Fachleute.",
          },
        },
        {
          title: { en: "COBI on Kickstarter", de: "COBI auf Kickstarter" },
          detail: {
            en: "1,872 backers pledged $401,666 against a $100,000 goal. COBI reported 450+ press articles.",
            de: "1.872 Unterstützer sagten 401.666 US-Dollar zu. Das Ziel lag bei 100.000 US-Dollar. COBI meldete 450+ Presseartikel.",
          },
        },
        {
          title: { en: "360X fintech website", de: "Fintech-Website für 360X" },
          detail: {
            en: "I designed two application paths for investors and asset owners and wrote the English website copy.",
            de: "Ich konzipierte zwei Anmeldewege für Anleger und Eigentümer und schrieb die englischen Website-Texte.",
          },
        },
      ],
    },
    {
      index: "02",
      label: { en: "EDUCATE", de: "FORTBILDEN" },
      statement: {
        en: "Educate with upskilling formats, workshops and tools so everyone can participate in tomorrow’s world.",
        de: "Mit Weiterbildungsformaten, Workshops und Werkzeugen dafür sorgen, dass alle an der Welt von morgen teilhaben können.",
      },
      proof: [
        {
          title: { en: "Decision Theater Ideathon", de: "Decision Theater Ideathon" },
          detail: {
            en: "In 24 slides, I proposed how ASU and Max Planck could use AI to explore the effects of water policy on families, farmers and businesses in Phoenix.",
            de: "Auf 24 Folien skizzierte ich für ASU und Max Planck, wie sich mit KI die Folgen der Wasserpolitik in Phoenix für Familien, Landwirte und Unternehmen simulieren lassen.",
          },
        },
        {
          title: { en: "Corporate workshops", de: "Unternehmens-Workshops" },
          detail: { en: "DATEV, Universal Pictures, E.ON, BBDO and others.", de: "DATEV, Universal Pictures, E.ON, BBDO und weitere." },
        },
        {
          title: { en: "AI for families and schools", de: "KI für Familien und Schulen" },
          detail: { en: "Waldorf and Bezirksamt programmes.", de: "Programme mit Waldorfschulen und Bezirksamt." },
        },
        {
          title: { en: "Kardashev Campus", de: "Kardashev Campus" },
          detail: { en: "Upskilling newsletter.", de: "Newsletter für Weiterbildung." },
        },
        {
          title: { en: "LifeTeacher", de: "LifeTeacher" },
          detail: { en: "Voluntary K-12 engagement.", de: "Ehrenamtliches Engagement für Schulklassen." },
        },
        {
          title: { en: "Free EdTech tools", de: "Kostenlose EdTech-Werkzeuge" },
          detail: {
            en: "5-Level-Explainer, AI Homework Upgrader, Teen Career Explorer and more.",
            de: "5-Level-Explainer, AI Homework Upgrader, Teen Career Explorer und weitere.",
          },
        },
        {
          title: { en: "Voluntary AI workshops and panels", de: "Ehrenamtliche KI-Workshops und Panels" },
          detail: {
            en: "Comparative Research Network, EU TRANSFORM and various NGOs.",
            de: "Comparative Research Network, EU TRANSFORM und verschiedene NGOs.",
          },
        },
      ],
    },
    {
      index: "03",
      label: { en: "CREATE", de: "ENTWICKELN" },
      statement: {
        en: "Create new, smart and engaging content that increases approval and anticipation for our exponential future.",
        de: "Neue, kluge und mitreißende Inhalte entwickeln, die Zustimmung und Vorfreude auf unsere exponentielle Zukunft steigern.",
      },
      proof: [
        {
          title: { en: "360° upskilling content", de: "360°-Weiterbildungsinhalte" },
          detail: {
            en: "AI, IT, web, business, creativity, health, fitness, longevity, parenting, finance and life-hacks.",
            de: "KI, IT, Web, Business, Kreation, Gesundheit, Fitness, Longevity, Elternschaft, Finanzen und Alltagshacks.",
          },
        },
        {
          title: { en: "Creative multimedia use cases", de: "Kreative Multimedia-Use-Cases" },
          detail: {
            en: "AI BS Analyser, C-Suite Coach, Secure AI for Schools, Teacher Bot, plus films, images, songs, playbooks and apps.",
            de: "AI BS Analyser, C-Suite Coach, Secure AI for Schools, Teacher Bot sowie Filme, Bilder, Songs, Playbooks und Apps.",
          },
        },
        {
          title: { en: "First-principles frameworks for an AI-powered future", de: "Erstprinzipien-Frameworks für eine KI-gestützte Zukunft" },
          detail: {
            en: "Four-module reskilling framework for EU TRANSFORM, Exponential Education System, Superintelligent Democracy, Dual-Engine-Education, Vibe Matrix HR-Tool and the 8D-Business-Success-Matrix.",
            de: "Vierteiliges Weiterbildungsmodell für EU TRANSFORM, Exponential Education System, Superintelligent Democracy, Dual-Engine-Education, Vibe Matrix HR-Tool und die 8D-Business-Success-Matrix.",
          },
        },
      ],
    },
  ] satisfies WhwPillar[],
};

export function getTestimonials(ids: string[]) {
  return ids
    .map((id) => testimonials.find((item) => item.id === id))
    .filter((item): item is Testimonial => Boolean(item));
}
