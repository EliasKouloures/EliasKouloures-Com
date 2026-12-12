import type { Language } from "./site-data";

export type Testimonial = {
  id: string;
  author: string;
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

export const clientReferences = [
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
      en: "I developed the positioning around one simple promise. Upgrade the bike you already own. I translated the technology into everyday riding experiences, designed the Kickstarter customer journey, wrote the campaign copy and led international PR.",
      de: "Ich entwickelte die Positionierung rund um ein einfaches Versprechen. Mach mehr aus dem Fahrrad, das du schon hast. Ich übersetzte die Technologie in konkrete Fahrerlebnisse, konzipierte die Kickstarter-Kampagne, schrieb die Verkaufstexte und steuerte die internationale Pressearbeit.",
    },
    result: {
      en: "1,872 backers pledged over $401,000. Within 103 days of the campaign, COBI reported more than 450 press articles, 260 industry enquiries and €5 million in funding from 13 investors.",
      de: "1.872 Unterstützer sagten über 401.000 US-Dollar zu. 103 Tage nach der Kampagne meldete COBI mehr als 450 Presseartikel, 260 Branchenanfragen und fünf Millionen Euro Finanzierung durch 13 Investoren.",
    },
    metrics: {
      en: ["1,872 backers", "4× funding goal", "450+ press articles"],
      de: ["1.872 Unterstützer", "Vierfaches Finanzierungsziel", "450+ Presseartikel"],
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
      en: "Eight days to build an AI sales assistant for 7,200 stores.",
      de: "In acht Tagen zum KI-Verkaufsassistenten für 7.200 Geschäfte.",
    },
    bottleneck: {
      en: "Samsung needed sales staff across Germany to understand new products immediately. Training every store in person could take months.",
      de: "Samsung musste das Verkaufspersonal in ganz Deutschland kurzfristig mit neuen Produkten vertraut machen. Präsenzschulungen hätten Monate gedauert.",
    },
    execution: {
      en: "I designed the product and its AI architecture, converted product spreadsheets into a structured knowledge base and built a multimodal sales assistant. Staff could ask product questions, retrieve relevant information and flag answers that needed improvement.",
      de: "Ich entwickelte das Produkt und seine KI-Architektur, überführte Produkttabellen in eine strukturierte Wissensdatenbank und programmierte einen multimodalen Verkaufsassistenten. Mitarbeitende konnten Produktfragen stellen, gezielt Informationen abrufen und verbesserungsbedürftige Antworten melden.",
    },
    result: {
      en: "Within eight days, I delivered a working prototype and an implementation strategy. Samsung’s leadership approved the proposed 16-week rollout.",
      de: "Nach acht Tagen präsentierte ich einen funktionierenden Prototyp und die Umsetzungsstrategie. Die Geschäftsführung gab den geplanten 16-wöchigen Rollout frei.",
    },
    metrics: {
      en: ["8-day prototype", "7,200 target stores", "16-week rollout approved"],
      de: ["8 Tage bis zum Prototyp", "7.200 Zielstandorte", "16-wöchiger Rollout genehmigt"],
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
      en: "Working with Challenger House, I developed a board-level strategy in four hours. I compared three launch scenarios, including staffing, costs, timelines and operational risks. During a subsequent executive bootcamp, I taught participants how to use AI to develop and evaluate new business opportunities.",
      de: "Gemeinsam mit Challenger House erarbeitete ich in vier Stunden eine Vorstandsstrategie. Ich verglich drei Umsetzungsszenarien hinsichtlich Personal, Kosten, Zeitbedarf und operativer Risiken. Im anschließenden Führungskräfteprogramm vermittelte ich, wie sich mit KI neue Geschäftsmöglichkeiten entwickeln und bewerten lassen.",
    },
    result: {
      en: "Our team secured a €50,000 engagement. The three-day programme gave E.ON’s executives practical experience of turning strategic research into venture proposals and decision-ready presentations.",
      de: "Unser Team erhielt einen Auftrag über 50.000 Euro. Im dreitägigen Programm erarbeiteten die Führungskräfte, wie aus strategischer Recherche konkrete Geschäftsideen und entscheidungsreife Präsentationen entstehen.",
    },
    metrics: {
      en: ["4-hour strategy", "€50,000 team engagement", "3-day executive bootcamp"],
      de: ["4 Stunden Strategieentwicklung", "50.000 € Teamauftrag", "3-tägiges Führungskräfteprogramm"],
    },
    pillars: ["SOLVE", "EDUCATE"],
  },
  {
    id: "galapagos",
    client: "Galapagos",
    domain: {
      en: "ÆVE · Fractional Chief AI & Marketing Officer",
      de: "ÆVE · Fractional Chief AI & Marketing Officer",
    },
    title: {
      en: "From automating enquiries to leading AI and marketing.",
      de: "Von der automatisierten Anfrage zur Verantwortung für KI und Marketing.",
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
      en: "AI now prepares personalised replies and identifies the next step for the sales team. Lexware updates payment status in Pipedrive. Weekly management reports distinguish open offers from confirmed bookings with verified deposits.",
      de: "Die KI bereitet persönliche Antworten vor und zeigt dem Vertrieb den nächsten Schritt. Lexware aktualisiert den Zahlungsstand in Pipedrive. Der Wochenbericht für die Geschäftsführung unterscheidet offene Angebote von bestätigten Buchungen mit belegter Anzahlung.",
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
      en: "How do you make a Picasso investable online?",
      de: "Wie macht man einen Picasso online investierbar?",
    },
    bottleneck: {
      en: "360X needed to explain how investors could acquire fractional interests in high-value assets such as artworks and real estate. It also needed to attract the owners willing to offer those assets.",
      de: "360X musste erklären, wie Anleger Anteile an hochwertigen Kunstwerken und Immobilien erwerben können. Gleichzeitig galt es, Eigentümer für das Angebot ihrer Vermögenswerte zu gewinnen.",
    },
    execution: {
      en: "Working with Try No Agency, I developed the website strategy, information architecture and English copy. I designed separate application journeys for professional investors and asset owners, covering investment preferences, capital commitments and proof of ownership.",
      de: "Mit Try No Agency entwickelte ich die Website-Strategie, Informationsarchitektur und englischen Texte. Für professionelle Anleger und Eigentümer konzipierte ich getrennte Bewerbungsprozesse, von Anlagepräferenzen und Investitionsvolumen bis zum Eigentumsnachweis.",
    },
    result: {
      en: "Within ten days, I delivered the foundation for a website that could qualify both sides of the marketplace. The pre-launch campaign reached its target of five to ten high-net-worth investors.",
      de: "Innerhalb von zehn Tagen entstand die Grundlage für eine Website, die beide Marktseiten qualifizieren konnte. Die Vorabkampagne erreichte ihr Ziel von fünf bis zehn vermögenden Investoren.",
    },
    metrics: {
      en: ["10-day sprint", "2 qualification journeys", "Investor acquisition target reached"],
      de: ["10 Tage Entwicklungszeit", "2 Qualifizierungsprozesse", "Akquiseziel erreicht"],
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
      en: "More than 100 teachers, parents and students worked with four purpose-built assistants and over 100 pages of learning material. Each workshop connected AI capabilities to Waldorf education’s emphasis on thinking, feeling and doing.",
      de: "Mehr als 100 Lehrkräfte, Eltern und Schüler arbeiteten mit vier speziell entwickelten KI-Assistenten und über 100 Seiten Lernmaterial. Jeder Workshop verband die Möglichkeiten der KI mit dem Waldorf-Prinzip von Kopf, Herz und Hand.",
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
      en: "One example moves employees from entering data to checking its quality and managing exceptions. The framework gives organisations a starting point for designing and measuring similar transitions across their workforce.",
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
      en: "Working independently at the CicloSchools hackathon, I used AI to develop a reversible retrofit strategy combining removable secondary glazing, heating controls and ventilation improvements. I also designed a classroom experiment that involved pupils in measuring the results.",
      de: "Beim CicloSchools-Hackathon entwickelte ich eigenständig mit KI ein reversibles Sanierungskonzept aus herausnehmbarer Innenverglasung, Heizungssteuerung und verbesserter Lüftung. Zusätzlich konzipierte ich ein Experiment, mit dem die Schüler selbst die Wirkung messen können.",
    },
    result: {
      en: "I delivered a 90-day action plan and an eight-week pilot design. Its targets included 60% fewer complaints about draughts and at least 25% less heating runtime.",
      de: "Ich erarbeitete einen 90-Tage-Maßnahmenplan und ein achtwöchiges Pilotprojekt. Zu den Zielen gehörten 60 Prozent weniger Beschwerden über Zugluft und mindestens 25 Prozent weniger Heizlaufzeit.",
    },
    metrics: {
      en: [
        "8-week pilot design",
        "60% fewer draught complaints targeted",
        "25% lower heating runtime targeted",
      ],
      de: [
        "8 Wochen Pilotdauer",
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
      en: "I developed the positioning and go-to-market strategy, created the website and wrote tailored acquisition presentations for prospective clients. I translated the team’s gaming expertise into concrete event formats, from employee experiences to large-scale festival productions.",
      de: "Ich entwickelte die Positionierung und Markteintrittsstrategie, erstellte die Website und schrieb individuelle Akquisepräsentationen für potenzielle Kunden. Aus der Gaming-Expertise des Teams entstanden konkrete Veranstaltungsangebote, vom Mitarbeiterevent bis zur großflächigen Festivalproduktion.",
    },
    result: {
      en: "Beat Em Hub secured commercial bookings and established the foundation from which Games Ground Berlin subsequently grew. I was later invited to return as a keynote speaker at the festival.",
      de: "Beat Em Hub gewann Geschäftskunden und legte mit seinem Erfolg den Grundstein für das spätere Games Ground Berlin. Später wurde ich selbst als Keynote-Speaker zum Festival eingeladen.",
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
] satisfies CaseStudy[];

export const caseStudies: CaseStudy[] = [
  ...clientReferences,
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
      en: "Nearly €900,000 at stake. A year to decide.",
      de: "Knapp 900.000 € standen auf dem Spiel. Ein Jahr gewonnen.",
    },
    bottleneck: {
      en: "A prospective buyer asked me how AI could make an acquisition more profitable. Reviewing the offer, I discovered that he would personally guarantee bank loans while the seller retained operational control.",
      de: "Ein Kaufinteressent fragte mich, wie KI die Übernahme eines Unternehmens rentabler machen könnte. Bei der Prüfung des Angebots stellte ich fest, dass er persönlich für Bankkredite bürgen sollte, während der Verkäufer die operative Kontrolle behielt.",
    },
    execution: {
      en: "Across five rounds, I reconstructed the financials, examined shareholder agreements, tested the IT infrastructure assumptions and modelled alternative deal structures in Python. The purchase price, transaction costs and proposed guarantees put nearly €900,000 at risk. I developed a counteroffer linking personal liability to decision-making authority and part of the purchase price to handover milestones.",
      de: "In fünf Analyserunden rekonstruierte ich die Finanzlage, prüfte Gesellschaftsverträge und IT-Risiken und modellierte alternative Kaufkonditionen in Python. Kaufpreis, Nebenkosten und vorgesehene Bürgschaften ergaben ein Gesamtrisiko von knapp 900.000 €. Mein Gegenvorschlag koppelte die persönliche Haftung an Mitspracherechte und die Freigabe eines Teils des Kaufpreises an konkrete Übergabeziele.",
    },
    result: {
      en: "The parties agreed better terms in principle. The buyer gained a year to work alongside the seller before deciding whether to acquire the company. Both subsequently commissioned me to advise on business strategy, succession and AI implementation.",
      de: "Beide Seiten verständigten sich grundsätzlich auf bessere Konditionen für den Käufer. Er gewann ein Jahr, um mit dem Verkäufer zusammenzuarbeiten, bevor er über den Kauf entscheidet. Anschließend beauftragten mich beide mit der Beratung zu Unternehmensstrategie, Nachfolge und KI-Einsatz.",
    },
    metrics: {
      en: ["5 analytical rounds in 25 days", "12,000 simulations per option¹", "Follow-on mandate from both sides"],
      de: ["5 Analyserunden in 25 Tagen", "12.000 Simulationen je Variante¹", "Folgeauftrag von beiden Seiten"],
    },
    metricNote: {
      en: "¹ Final Monte Carlo model.",
      de: "¹ Finales Monte-Carlo-Modell.",
    },
    pillars: ["SOLVE"],
  },
];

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
      en: "Elevate humanity to an interplanetary civilisation.",
      de: "Den Aufstieg der Menschheit zur interplanetaren Zivilisation vorantreiben.",
    },
    qualifier: {
      en: "Egalitarian, peaceful and happy.",
      de: "Gleichberechtigt, friedlich und glücklich.",
    },
  },
  how: {
    label: { en: "HOW", de: "HOW" },
    lead: {
      en: "Safeguard and accelerate progress",
      de: "Fortschritt sichern und beschleunigen",
    },
    statement: {
      en: "with unique AuDHD insight, first-principles systems thinking, global work experience and multidisciplinary know-how across AI, IT, business, strategy, communication and creativity.",
      de: "mit einer seltenen AuDHD-Perspektive, Erstprinzipien-Systemdenken, globaler Berufserfahrung und multidisziplinärem Know-how in KI, IT, Business, Strategie, Kommunikation und Kreation.",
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
          title: { en: "Rescued Berlin hospitality venue", de: "Berliner Gastronomiebetrieb gerettet" },
          detail: {
            en: "€0 CAPEX, 35 jobs protected, €13k monthly fixed costs covered, 15k concurrent viewers, €12k profit by monetising a 20k newsletter with a single affiliate post.",
            de: "0 € Investitionsausgaben, 35 Arbeitsplätze gesichert, 13.000 € monatliche Fixkosten gedeckt, 15.000 gleichzeitige Zuschauer, 12.000 € Gewinn durch die Monetarisierung eines 20.000er-Newsletters mit einem einzigen Affiliate-Post.",
          },
        },
        {
          title: { en: "New Singapore outpost", de: "Neuer Standort Singapur" },
          detail: {
            en: "Deep research, 360° strategy, legal approach, IP failsafes, videos, keynotes, on-brand HR advertising and multimedia assets for E.ON’s C-suite.",
            de: "Tiefenrecherche, 360°-Strategie, rechtlicher Rahmen, IP-Absicherung, Videos, Keynotes, markenkonforme HR-Anzeige und Multimedia-Assets für das C-Level von E.ON.",
          },
        },
        {
          title: { en: "Reinvent civil engineering", de: "Bauingenieurwesen neu gedacht" },
          detail: {
            en: "Addressed E.ON’s €6–7B CAPEX challenge and opened a new revenue path at the same time.",
            de: "E.ONs CAPEX-Herausforderung von 6–7 Mrd. € adressiert und gleichzeitig einen neuen Erlöspfad eröffnet.",
          },
        },
        {
          title: { en: "COBI startup launch", de: "COBI-Startup-Launch" },
          detail: {
            en: "13 countries in 3 weeks: 401% of the Kickstarter goal, 250+ press features, €9M VC round and acquisition by Bosch.",
            de: "13 Länder in 3 Wochen: 401 % des Kickstarter-Ziels, über 250 Presseberichte, 9 Mio. € VC-Runde und Übernahme durch Bosch.",
          },
        },
        {
          title: { en: "Commerzbank fintech GTM", de: "Commerzbank-Fintech-GTM" },
          detail: {
            en: "Three UHNWI markets, delivered in 2 weeks.",
            de: "Drei UHNWI-Märkte, geliefert in 2 Wochen.",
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
          title: { en: "Berlin Science Week hackathon", de: "Berlin Science Week Hackathon" },
          detail: {
            en: "AI-powered stakeholder simulation for Max Planck and ASU in 8 hours: a 30-page keynote, 24 visuals and a groundtruth dataset.",
            de: "KI-gestützte Stakeholder-Simulation für Max Planck und ASU in 8 Stunden: 30-seitige Keynote, 24 Visuals und ein Groundtruth-Datensatz.",
          },
        },
        {
          title: { en: "Corporate workshops", de: "Unternehmens-Workshops" },
          detail: { en: "E.ON, Universal, BBDO and others.", de: "E.ON, Universal, BBDO und weitere." },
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
            en: "EU upskilling initiative modelled to reach 41M workers, Exponential Education System, Superintelligent Democracy, Dual-Engine-Education, Vibe Matrix HR-Tool and the 8D-Business-Success-Matrix.",
            de: "EU-Upskilling-Initiative, modelliert für 41 Mio. Beschäftigte, Exponential Education System, Superintelligent Democracy, Dual-Engine-Education, Vibe Matrix HR-Tool und die 8D-Business-Success-Matrix.",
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
