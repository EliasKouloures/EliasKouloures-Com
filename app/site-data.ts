export type Language = "en" | "de";

/**
 * The flagship offer inside a pillar. Currently SOLVE / LÖSEN only:
 * Crisis Intervention is the flagship urgent-problem mandate.
 */
export type FlagshipOffer = {
  eyebrow: string;
  title: string;
  intro: string;
  signalHeading: string;
  signals: Array<{ title: string; text: string }>;
  response: string;
  cta: string;
};

type FixedPriceOffer = {
  id: string;
  title: string;
  positioning: string;
  bullets: string[];
  duration: string;
  price: string;
  schemaPrice: string;
  tax: string;
};

type FixedPriceSection = {
  eyebrow: string;
  title: string;
  intro: string;
  offers: FixedPriceOffer[];
  bundle: {
    id: string;
    title: string;
    text: string;
    price: string;
    schemaPrice: string;
    tax: string;
  };
  honesty: string;
};

export type ServicePageData = {
  slug: string;
  pairSlug: string;
  language: Language;
  label: string;
  eyebrow: string;
  title: string;
  intro: string;
  openingCase?: { text: string; label: string; href: string };
  flagship?: FlagshipOffer;
  entryOffer?: { eyebrow: string; title: string; text: string; cta: string };
  heroImage: string;
  editorialImage: string;
  playlistId: string;
  playlistThumbnail: string;
  proof: Array<{ value: string; label: string }>;
  capabilityHeading: string;
  capabilityIntro: string;
  capabilities: Array<{ title: string; text: string }>;
  editorialKicker: string;
  editorialTitle: string;
  editorialText: string;
  workHeading: string;
  workIntro: string;
  work: Array<{ title: string; text: string; caseId?: string; situation?: string }>;
  engagementHeading: string;
  engagementIntro?: string;
  engagements: Array<{ title: string; timing: string; text: string }>;
  fixedPriceSection?: FixedPriceSection;
  closingTitle: string;
  closingText: string;
};

export const profile = {
  title: { en: "AI Enablement & Adoption Consultant", de: "AI Enablement & Adoption Consultant" },
  headline: {
    en: "I find your bottleneck, build the fix and train your team",
    de: "Ich finde Ihren Engpass, baue die Lösung und schule Ihr Team",
  },
  formats: "Keynotes & Workshops · DE/EN",
  roles: "AI Enablement & Adoption Consultant",
  experience: {
    en: "Companies hire me to turn AI access into results. With systems thinking and first principles, I find the bottlenecks in any department and eliminate them, working with executives and with the experts who do the work, from sales teams to data scientists and chief AI officers. I train people on their own workflows and build the AI systems that keep running after the workshop.",
    de: "Unternehmen holen mich, damit aus KI-Zugang Ergebnisse werden. Mit Systemdenken und Erstprinzipien finde ich die Engpässe in jeder Abteilung und beseitige sie. Ich arbeite mit Führungskräften und mit den Fachleuten, die die Arbeit machen: vom Vertriebsteam bis zu Data Scientists und Chief AI Officers. Ich schule Menschen an ihren eigenen Arbeitsabläufen und baue die KI-Systeme, die nach dem Workshop weiterlaufen.",
  },
};

export function profilePreview(language: Language) {
  const title = `Elias Kouloures · ${profile.title[language]}`;
  const description = `${profile.headline[language]} | ${profile.formats}`;
  return {
    openGraph: {
      title,
      description,
      images: [{ url: "/og.jpg?v=2026-12-15", width: 1600, height: 900, alt: title }],
      type: "website" as const,
    },
    twitter: {
      card: "summary_large_image" as const,
      title,
      description,
      images: ["/og.jpg?v=2026-12-15"],
    },
  };
}

export const contact = {
  email: "Elias.Kouloures@gmail.com",
  calendar: "https://calendar.app.google/ANb76KDuvg4J7LS28",
  linkedin: "https://linkedin.com/in/eliaskouloures",
  github: "https://github.com/EliasKouloures",
  youtube: "https://www.youtube.com/channel/UCNnTHykYkGaNaJPIe2WWtVA",
  newsletter: "https://kardashev-campus.beehiiv.com/",
};

export const youtube = {
  userId: "NnTHykYkGaNaJPIe2WWtVA",
  channelId: "UCNnTHykYkGaNaJPIe2WWtVA",
};

export const services: Record<string, ServicePageData> = {
  solve: {
    slug: "solve",
    pairSlug: "loesen",
    language: "en",
    label: "SOLVE",
    eyebrow: "SOLVE · SENIOR ADVISORY",
    title: "Which enquiries slip through after you forward them to sales?",
    intro:
      "I connect the inbox, sales and payments so your team knows who follows up and you can see which bookings are confirmed.",
    openingCase: {
      text: "At ÆVE, some enquiries get an automatic reply. Others go to the team for review or a call. The weekly report counts a booking as confirmed only with a verified deposit.",
      label: "From enquiry to booking at ÆVE",
      href: "/work/#galapagos",
    },
    flagship: {
      eyebrow: "FLAGSHIP MANDATE · CRISIS INTERVENTION",
      title: "When your house is on fire. And panic flares up.",
      intro:
        "Crisis intervention is the flagship mandate inside SOLVE. It applies when a high-stakes problem is already costing customers, revenue, headcount or reputation, no playbook exists, and there is no time to write one. I take the constraint apart, name the root cause and ship the smallest defensible fix first.",
      signalHeading: "Three signals that this is the right mandate",
      signals: [
        {
          title: "Time is your biggest enemy",
          text: "Damage compounds weekly. A conventional discovery phase would land after the deadline that actually matters.",
        },
        {
          title: "Brief and way forward are unclear",
          text: "Nobody can state the real problem in one sentence yet. Ownership is unclear and the evidence sits in five places.",
        },
        {
          title: "Challenge spans multiple disciplines",
          text: "Strategy, data, AI, compliance, communication and delivery all touch it, so no single specialist can close it alone.",
        },
      ],
      response:
        "If the situation is urgent, contact me directly. We can start crisis intervention without a separate decision brief.",
      cta: "Book a call",
    },
    entryOffer: {
      eyebrow: "OPTIONAL · PAID DIAGNOSIS",
      title: "Start with one bottleneck.",
      text: "We agree on the scope, fee and deadline upfront. I examine one critical process and document where it breaks. You receive a one-page decision brief with the evidence, recommended first intervention, responsibilities and success criteria. You decide whether I implement it.",
      cta: "Request a decision brief",
    },
    heroImage:
      "/images/EliasKouloures-Com_Background_Image_Person_in_Command_Center.jpg",
    editorialImage:
      "/images/EliasKouloures-Com_Background_Image_Coding.jpg",
    playlistId: "PLJMSxPvhcOuA",
    playlistThumbnail:
      "/images/youtube-playlists/EliasKoulouresCom_YouTube_Playlist_Thumbnail-SOLVE.jpeg",
    proof: [
      {
        value: "Award-winning",
        label: "24 international creative awards.",
      },
      {
        value: "1,872 backers",
        label: "COBI raised four times its Kickstarter goal.",
      },
      {
        value: "35 jobs protected",
        label: "A Berlin venue kept operating without buying new equipment.",
      },
      {
        value: "8-day prototype",
        label: "Our team built a prototype for Samsung’s retail sales teams.",
      },
      {
        value: "10-day sprint",
        label: "Two application journeys for 360X investors and asset owners.",
      },
    ],
    capabilityHeading:
      "You don’t book a presentation. You get a full-stack problem solver.",
    capabilityIntro:
      "I enter where the brief is incomplete, the stakes are high and disciplines collide. Then I reduce the problem to what is true, what matters and what can be shipped.",
    capabilities: [
      {
        title: "Built for chaos",
        text: "Ambiguous mandates, conflicting incentives and compressed timelines are the starting point—not an exception.",
      },
      {
        title: "Think, build, deploy",
        text: "Strategy, creative direction, data and AI execution stay connected from diagnosis to working output.",
      },
      {
        title: "Systems from wreckage",
        text: "I turn scattered evidence, tools and stakeholders into a decision system your team can keep using.",
      },
      {
        title: "Human + machine fluency",
        text: "AI accelerates the work. Judgment, accountability and the final quality gate remain human.",
      },
      {
        title: "Speed under pressure",
        text: "Short feedback loops expose risk early and move useful work into the world quickly.",
      },
      {
        title: "Evidence over hype",
        text: "I show your team the evidence behind each decision and flag the assumptions we still need to test.",
      },
    ],
    editorialKicker: "THE OPERATING PRINCIPLE",
    editorialTitle: "Find constraints. Build systems. Leave playbooks.",
    editorialText:
      "Every engagement is structured around decisions that can be explained, tested and handed over. No black box, no theatre, no dependency by design.",
    workHeading: "Projects that started in chaos. And ended in cheers.",
    workIntro:
      "The contexts change. The pattern does not: make the hard problem legible, assemble the right system and deliver at decision speed.",
    work: [
      {
        caseId: "galapagos",
        situation: "Marketing generates enquiries. What happens next?",
        title: "Galapagos",
        text: "As Fractional CMO for Galapagos, I repositioned ÆVE, built its website and ran acquisition campaigns. I connected AI-assisted sales with Pipedrive and Lexware to track enquiries, bookings and payments.",
      },
      {
        caseId: "360x",
        situation: "A marketplace needs both buyers and sellers",
        title: "Commerzbank · 360X",
        text: "I designed two application paths for the 360X website and wrote the English copy. Investors could specify how much they wanted to invest. Asset owners could submit proof of ownership.",
      },
      {
        caseId: "samsung",
        situation: "Sales teams need product answers on the spot",
        title: "Samsung",
        text: "I structured product data and wrote instructions for Samsung’s AI sales assistant. Our team built a working prototype in eight days. The target was 7,200 stores in Germany.",
      },
      {
        caseId: "berlin-hospitality",
        situation: "The business has to survive a closure",
        title: "Berlin hospitality venue",
        text: "I turned the venue into a livestreaming studio using existing equipment. Over 18 months, we covered €13,000 in monthly fixed costs and protected 35 jobs.",
      },
      {
        caseId: "cobi",
        situation: "A new product is hard to explain",
        title: "COBI",
        text: "I positioned COBI as an upgrade for the bike you already own, wrote the Kickstarter campaign and led international PR. 1,872 backers pledged $401,666 against a $100,000 goal. COBI reported 450+ press articles.",
      },
      {
        title: "AI systems",
        text: "Designed prompt architectures, evaluation gates and retrieval systems for outputs people can inspect.",
      },
      {
        caseId: "datev",
        situation: "Which tasks are worth testing with AI?",
        title: "DATEV",
        text: "I mapped AI use cases across four communications functions and turned everyday writing tasks into eight practical exercises.",
      },
      {
        caseId: "impeller-studios",
        situation: "How do you make a game’s realism visible?",
        title: "Impeller Studios",
        text: "I turned the goal of attracting more Steam wishlist entries into a launch brief and 14 campaign concepts for In The Black.",
      },
    ],
    engagementHeading: "Three proven approaches. Infinitely many more available.",
    engagements: [
      {
        title: "Crisis intervention",
        timing: "Weeks to months",
        text: "For a high-stakes problem already affecting customers, teams, revenue or reputation.",
      },
      {
        title: "Rapid sprint",
        timing: "Days to weeks",
        text: "For a sharply defined decision, prototype or launch that needs senior hands immediately.",
      },
      {
        title: "System hardening",
        timing: "Days to weeks",
        text: "For a promising workflow or AI system that needs evidence, guardrails and transferability.",
      },
    ],
    closingTitle:
      "Bring me challenges others cannot fathom, structure nor solve.",
    closingText:
      "A short call is enough to establish the constraint, the stakes and whether I am the right operator.",
  },
  loesen: {
    slug: "loesen",
    pairSlug: "solve",
    language: "de",
    label: "LÖSEN",
    eyebrow: "LÖSEN · SENIOR ADVISORY",
    title: "Welche Kundenanfragen bleiben liegen?",
    intro:
      "Ich verbinde Postfach, Vertrieb und Buchhaltung. Ihr Team sieht, wer nachfasst. Sie sehen, welche Angebote zu bestätigten Buchungen wurden.",
    openingCase: {
      text: "Bei ÆVE wird ein Teil der Anfragen automatisch beantwortet. Die übrigen gehen zur Prüfung oder zum Rückruf ans Team. Im Wochenbericht zählen nur Buchungen mit belegter Anzahlung als bestätigt.",
      label: "Von der Anfrage zur Buchung bei ÆVE",
      href: "/projekte/#galapagos",
    },
    flagship: {
      eyebrow: "KERNMANDAT · KRISENINTERVENTION",
      title: "Wenn Ihr Projekt brennt. Und Panik auflodert.",
      intro:
        "Krisenintervention ist das Kernmandat innerhalb von LÖSEN. Es greift, wenn ein Problem mit hoher Tragweite bereits Kunden, Umsatz, Personal oder Reputation kostet, keine Anleitung existiert und keine Zeit bleibt, eine zu schreiben. Ich zerlege die Rahmenbedingungen, benenne die Ursache und liefere zuerst die kleinste belastbare Lösung.",
      signalHeading: "Drei Anzeichen, dass dies das richtige Mandat ist",
      signals: [
        {
          title: "Zeit ist Ihr größter Feind",
          text: "Der Schaden wächst wöchentlich. Eine klassische Analysephase wäre erst nach dem entscheidenden Termin fertig.",
        },
        {
          title: "Briefing und Lösungsweg sind unklar",
          text: "Niemand kann das eigentliche Problem in einem Satz formulieren. Die Verantwortung ist ungeklärt, die Belege liegen verstreut.",
        },
        {
          title: "Herausforderung umfasst mehrere Disziplinen",
          text: "Strategie, Daten, KI, Compliance, Kommunikation und Umsetzung greifen ineinander. Kein einzelner Spezialist schließt das allein.",
        },
      ],
      response:
        "Wenn die Zeit drängt, kontaktieren Sie mich direkt. Wir können ohne separate Entscheidungsvorlage mit der Krisenintervention beginnen.",
      cta: "Gespräch buchen",
    },
    entryOffer: {
      eyebrow: "OPTIONAL · KOSTENPFLICHTIGE ANALYSE",
      title: "Beginnen wir mit einem Engpass.",
      text: "Wir vereinbaren vorab Umfang, Honorar und Termin. Ich untersuche einen geschäftskritischen Prozess und dokumentiere, wo er scheitert. Sie erhalten eine einseitige Entscheidungsvorlage mit Belegen, der empfohlenen ersten Maßnahme, Verantwortlichkeiten und Erfolgskriterien. Sie entscheiden, ob ich die Umsetzung übernehme.",
      cta: "Entscheidungsvorlage anfragen",
    },
    heroImage:
      "/images/EliasKouloures-Com_Background_Image_Person_in_Command_Center.jpg",
    editorialImage:
      "/images/EliasKouloures-Com_Background_Image_Coding.jpg",
    playlistId: "PLJMSxPvhcOuA",
    playlistThumbnail:
      "/images/youtube-playlists/EliasKoulouresCom_YouTube_Playlist_Thumbnail-LOESEN.jpeg",
    proof: [
      {
        value: "Preisgekrönt",
        label: "24 internationale Kreativpreise.",
      },
      {
        value: "1.872 Unterstützer",
        label: "COBI erreichte das Vierfache seines Kickstarter-Ziels.",
      },
      {
        value: "35 Jobs gesichert",
        label: "Ein Berliner Veranstaltungsbetrieb kam ohne neue Technik durch den Lockdown.",
      },
      {
        value: "Prototyp in 8 Tagen",
        label: "Unser Team entwickelte einen KI-Verkaufsassistenten für Samsung.",
      },
      {
        value: "10 Tage Entwicklung",
        label: "Zwei Bewerbungswege für Anleger und Eigentümer bei 360X.",
      },
    ],
    capabilityHeading:
      "Sie buchen keine Präsentation. Sondern einen Full-Stack-Problemlöser.",
    capabilityIntro:
      "Ich steige dort ein, wo das Briefing lückenhaft, der Einsatz hoch und mehrere Disziplinen betroffen sind. Dann reduziere ich das Problem auf Fakten, Prioritäten und lieferbare Ergebnisse.",
    capabilities: [
      {
        title: "Für Chaos gebaut",
        text: "Unklare Mandate, widersprüchliche Interessen und knappe Zeit sind der Ausgangspunkt—nicht die Ausnahme.",
      },
      {
        title: "Denken, bauen, umsetzen",
        text: "Strategie, Kreation, Daten und KI bleiben von der Diagnose bis zum fertigen Ergebnis verbunden.",
      },
      {
        title: "Systeme aus Fragmenten",
        text: "Aus verstreuten Fakten, Tools und Beteiligten entsteht ein Entscheidungssystem, das Ihr Team weiter nutzen kann.",
      },
      {
        title: "Mensch + Maschine",
        text: "KI beschleunigt die Arbeit. Urteilskraft, Verantwortung und die letzte Qualitätskontrolle bleiben menschlich.",
      },
      {
        title: "Tempo unter Druck",
        text: "Kurze Feedbackschleifen machen Risiken früh sichtbar und bringen brauchbare Arbeit schnell in die Anwendung.",
      },
      {
        title: "Substanz statt Hype",
        text: "Ich zeige Ihrem Team, welche Belege die Entscheidung stützen und welche Annahmen wir noch prüfen müssen.",
      },
    ],
    editorialKicker: "DAS ARBEITSPRINZIP",
    editorialTitle: "Engpässe finden. Systeme bauen. Anleitungen hinterlassen.",
    editorialText:
      "Jedes Mandat wird um Entscheidungen gebaut, die erklärbar, testbar und übertragbar sind. Keine Blackbox, kein Theater, keine gewollte Abhängigkeit.",
    workHeading:
      "Ausgewählte Ergebnisse, die unter Hochdruck entstanden.",
    workIntro:
      "Die Kontexte wechseln. Das Muster bleibt: das schwierige Problem verständlich machen, das richtige System bauen und in Entscheidungsgeschwindigkeit liefern.",
    work: [
      {
        caseId: "galapagos",
        situation: "Das Marketing bringt Anfragen. Was passiert danach?",
        title: "Galapagos",
        text: "Als Fractional CMO für Galapagos positionierte ich ÆVE neu, erstellte die Website und steuerte die Akquisekampagnen. Ich verband den KI-gestützten Vertrieb mit Pipedrive und Lexware, um Anfragen, Buchungen und Zahlungen nachzuverfolgen.",
      },
      {
        caseId: "360x",
        situation: "Ein Marktplatz braucht Käufer und Verkäufer",
        title: "Commerzbank · 360X",
        text: "Ich konzipierte zwei Anmeldewege für die 360X-Website und schrieb die englischen Texte. Anleger konnten ihre Investitionssumme angeben, Eigentümer ihren Eigentumsnachweis einreichen.",
      },
      {
        caseId: "samsung",
        situation: "Verkaufsteams brauchen sofort Produktwissen",
        title: "Samsung",
        text: "Ich strukturierte Produktdaten und schrieb die Anweisungen für Samsungs KI-Verkaufsassistenten. Unser Team entwickelte in acht Tagen einen funktionierenden Prototyp. Ziel waren 7.200 Geschäfte in Deutschland.",
      },
      {
        caseId: "berlin-hospitality",
        situation: "Der Betrieb muss die Schließung überstehen",
        title: "Berliner Veranstaltungsbetrieb",
        text: "Mit der vorhandenen Technik verwandelte ich die Räume in ein Livestreaming-Studio. Über 18 Monate deckten wir monatlich 13.000 Euro Fixkosten und sicherten 35 Arbeitsplätze.",
      },
      {
        caseId: "cobi",
        situation: "Das neue Produkt ist schwer zu erklären",
        title: "COBI",
        text: "Ich positionierte COBI als Upgrade fürs eigene Fahrrad, schrieb die Kickstarter-Texte und leitete die internationale Pressearbeit. 1.872 Unterstützer sagten 401.666 US-Dollar zu. Das Ziel lag bei 100.000 US-Dollar. COBI meldete über 450 Presseartikel.",
      },
      {
        title: "KI-Systeme",
        text: "Prompt-Architekturen, Evaluationsschranken und Retrieval-Systeme für überprüfbare Ergebnisse entwickelt.",
      },
      {
        caseId: "datev",
        situation: "Bei welchen Aufgaben lohnt sich KI?",
        title: "DATEV",
        text: "Ich untersuchte KI-Anwendungen in vier Kommunikationsbereichen und entwickelte aus typischen Schreibaufgaben acht Praxisübungen.",
      },
      {
        caseId: "impeller-studios",
        situation: "Wie wird der Realismus eines Spiels sichtbar?",
        title: "Impeller Studios",
        text: "Wie kommt In The Black auf die Steam-Wunschlisten der Spieler? Aus dieser Frage entwickelte ich das Briefing zur Markteinführung und 14 Kampagnenideen.",
      },
    ],
    engagementHeading:
      "Drei Arten der Zusammenarbeit. Unendlich flexibel anpassbar.",
    engagements: [
      {
        title: "Krisenintervention",
        timing: "Wochen bis Monate",
        text: "Für ein kritisches Problem, das Kunden, Teams, Umsatz oder Reputation bereits betrifft.",
      },
      {
        title: "Rapid Sprint",
        timing: "Tage bis Wochen",
        text: "Für eine klar begrenzte Entscheidung, einen Prototyp oder Launch mit sofortigem Senior-Einsatz.",
      },
      {
        title: "System-Härtung",
        timing: "Tage bis Wochen",
        text: "Für einen vielversprechenden Workflow oder ein KI-System, das Nachweise, Leitplanken und Übertragbarkeit braucht.",
      },
    ],
    closingTitle:
      "Bringen Sie mir Probleme, die andere weder begreifen, strukturieren noch lösen können.",
    closingText:
      "Ein kurzes Gespräch reicht, um Engpass, Tragweite und die passende Form der Zusammenarbeit zu klären.",
  },
  educate: {
    slug: "educate",
    pairSlug: "fortbilden",
    language: "en",
    label: "EDUCATE",
    eyebrow: "EDUCATE · APPLIED AI LITERACY",
    title: "Make AI useful in your everyday work.",
    intro:
      "I teach leaders, teams and families how to use AI, evaluate its output and recognise its limitations. Using practical examples from their own world.",
    heroImage:
      "/images/EliasKouloures-Com_Background_Image_Education_Family.jpg",
    editorialImage:
      "/images/EliasKouloures-Com_Background_Image_Business_Meeting.jpg",
    playlistId: "PLHtF5eYRujpY",
    playlistThumbnail:
      "/images/youtube-playlists/EliasKoulouresCom_YouTube_Playlist_Thumbnail-EDUCATE.jpeg",
    proof: [
      {
        value: "Proven at scale",
        label: "200+ keynotes and workshops.",
      },
      {
        value: "Clear at every level",
        label: "Complex ideas explained across five levels.",
      },
      {
        value: "Built for action",
        label: "Clear 30/60/90-day capability roadmaps.",
      },
      {
        value: "Native in both languages",
        label: "Native delivery in German and English.",
      },
    ],
    capabilityHeading: "Eliminate your drudgery. And leverage your knowledge.",
    capabilityIntro:
      "I meet every audience at its real starting point, remove status games and make the next useful action obvious.",
    capabilities: [
      {
        title: "C-suite 1:1",
        text: "Private briefings for decisions, risk, opportunity and the questions leaders cannot delegate.",
      },
      {
        title: "Role-based team tracks",
        text: "Marketing, HR, product, operations and creative teams learn with examples from their actual work.",
      },
      {
        title: "Organisation roadmaps",
        text: "A shared capability model, priorities and a practical 30/60/90-day path.",
      },
      {
        title: "Hands-on workflows",
        text: "People leave having built something they can use the next morning.",
      },
      {
        title: "Prompt libraries",
        text: "Reusable patterns, evaluation criteria and guardrails instead of one-off tricks.",
      },
      {
        title: "Accessible by design",
        text: "From baby to boomer, neurodiverse teams to expert rooms: complexity without exclusion.",
      },
    ],
    editorialKicker: "THE LEARNING PRINCIPLE",
    editorialTitle:
      "Upskill at any AI level. Practise with relevant, smart and creative use cases.",
    editorialText:
      "The objective is not excitement about a tool. It is independent judgment: knowing when AI helps, how to test it and when to stop.",
    workHeading: "Tailor-made education that suits you best.",
    workIntro:
      "One method, adapted to the decision rights, incentives and baseline knowledge of each audience.",
    work: [
      {
        title: "Leadership",
        text: "C-suite briefings that connect technical reality to strategy, governance and investment.",
      },
      {
        title: "Teams",
        text: "Role-based sessions with workflows, prompts and quality gates grounded in daily work.",
      },
      {
        title: "Organisations",
        text: "Capability maps and roadmaps that turn isolated experiments into a coherent operating model.",
      },
      {
        title: "Schools & families",
        text: "Clear, age-aware guidance for using AI without surrendering curiosity, judgment or agency.",
      },
      {
        caseId: "datev",
        situation: "From keynote to practice",
        title: "DATEV",
        text: "After an introductory talk, DATEV booked a six-hour workshop. Participants drafted texts, discussed their choices and compared them with worked examples.",
      },
      {
        caseId: "universal-pictures",
        situation: "Film marketing with AI",
        title: "Universal Pictures",
        text: "In a masterclass for Universal Pictures, I showed how to assess 20 German title suggestions against a film’s audience and tone.",
      },
    ],
    engagementHeading:
      "Pick a format. Or let’s create a new one just for you.",
    engagementIntro:
      "I quote each tailored format individually. Tell me about your audience, group size, preferred date and the outcome you want.",
    engagements: [
      {
        title: "Executive briefing",
        timing: "60–180 minutes",
        text: "Bring one decision about AI to the session. We compare the options, risks and likely consequences for your organisation.",
      },
      {
        title: "Applied workshop",
        timing: "Half or full day",
        text: "Your team practises a task from its own work, builds a reusable prompt and checks the result against agreed criteria.",
      },
      {
        title: "Capability programme",
        timing: "Several weeks",
        text: "Teams test workflows between sessions. In follow-up meetings, we review what people used and where they need support.",
      },
      {
        title: "Short-notice AI speaker",
        timing: "Subject to availability",
        text: "I can give a talk or run a workshop with live demos. Send the date, topic, audience and expected number of participants so I can check availability.",
      },
      {
        title: "Family workshops for schools, libraries and other institutions",
        timing: "By arrangement",
        text: "Families try age-appropriate tasks, such as checking an AI answer to a homework question. We agree on the equipment and participation requirements in advance.",
      },
    ],
    fixedPriceSection: {
      eyebrow: "TWO FIXED-PRICE OFFERS",
      title: "Two offers. Fixed prices. No proposal phase.",
      intro:
        "Choose training for your team, an online evening for employees and their children, or both in the same week.",
      offers: [
        {
          id: "ai-literacy",
          title: "AI Literacy",
          positioning: "Your team practises using AI and checking its answers on tasks from your organisation.",
          bullets: [
            "Examples tailored to the roles of the people in the room.",
            "Attendance records for every person in the room.",
            "A one-page competence concept for your records.",
            "An inventory of the tools you actually use, including the unofficial ones.",
          ],
          duration: "3 hours · up to 25 people · on-site or online",
          price: "€2,400",
          schemaPrice: "2400",
          tax: "plus VAT",
        },
        {
          id: "family-evening",
          title: "AI Family Evening",
          positioning: "Employees and their children aged 10 to 18 explore AI together online.",
          bullets: [
            "Every family receives the AI for Families guidebook in German.",
            "Age-appropriate system prompts for ages 8, 12 and 16.",
            "The Teen Career Explorer helps teenagers explore career options.",
            "I run the demonstrations without entering children’s personal data.",
          ],
          duration: "90 minutes · online · unlimited attendees",
          price: "€1,400",
          schemaPrice: "1400",
          tax: "plus VAT",
        },
      ],
      bundle: {
        id: "training-bundle",
        title: "Both in one week",
        text: "Book AI Literacy and the AI Family Evening together on one invoice.",
        price: "€3,500",
        schemaPrice: "3500",
        tax: "plus VAT",
      },
      honesty:
        "Tell me who will attend, your preferred date and the format. I’ll check availability and confirm the details with you.",
    },
    closingTitle: "You define the capabilities. I upskill your teams.",
    closingText:
      "Tell me who is in the room, what must change afterwards and where the current friction sits.",
  },
  fortbilden: {
    slug: "fortbilden",
    pairSlug: "educate",
    language: "de",
    label: "FORTBILDEN",
    eyebrow: "FORTBILDEN · ANGEWANDTE KI-KOMPETENZ",
    title: "Machen Sie KI im Alltag wirklich nutzbar.",
    intro:
      "Ich zeige Führungskräften, Teams und Familien, wie sie KI einsetzen, Ergebnisse prüfen und Grenzen erkennen. An konkreten Beispielen aus ihrer eigenen Welt.",
    heroImage:
      "/images/EliasKouloures-Com_Background_Image_Education_Family.jpg",
    editorialImage:
      "/images/EliasKouloures-Com_Background_Image_Business_Meeting.jpg",
    playlistId: "PLHtF5eYRujpY",
    playlistThumbnail:
      "/images/youtube-playlists/EliasKoulouresCom_YouTube_Playlist_Thumbnail-FORTBILDEN.jpeg",
    proof: [
      {
        value: "Vielfach bewährt",
        label: "200+ Keynotes und Workshops.",
      },
      {
        value: "Klar auf jedem Niveau",
        label: "Komplexe Inhalte auf fünf Ebenen erklärt.",
      },
      {
        value: "Für die Praxis gebaut",
        label: "Klare 30/60/90-Tage-Kompetenzfahrpläne.",
      },
      {
        value: "In beiden Sprachen zu Hause",
        label: "Native Vermittlung auf Deutsch und Englisch.",
      },
    ],
    capabilityHeading:
      "Befreien Sie sich von unnötiger Arbeit. Und profitieren Sie von Ihrem Erfahrungsschatz.",
    capabilityIntro:
      "Ich hole jede Zielgruppe an ihrem tatsächlichen Ausgangspunkt ab, nehme Statusspiele aus dem Raum und mache den nächsten sinnvollen Schritt klar.",
    capabilities: [
      {
        title: "C-Suite 1:1",
        text: "Vertrauliche Briefings zu Entscheidungen, Risiken, Chancen und Fragen, die Führungskräfte nicht delegieren können.",
      },
      {
        title: "Rollenbasierte Team-Tracks",
        text: "Marketing, HR, Produkt, Operations und Kreation lernen an Beispielen aus ihrer echten Arbeit.",
      },
      {
        title: "Organisations-Roadmaps",
        text: "Ein gemeinsames Kompetenzmodell, klare Prioritäten und ein praktischer 30/60/90-Tage-Pfad.",
      },
      {
        title: "Hands-on-Workflows",
        text: "Menschen verlassen den Raum mit etwas, das sie am nächsten Morgen einsetzen können.",
      },
      {
        title: "Prompt-Bibliotheken",
        text: "Wiederverwendbare Muster, Bewertungskriterien und Leitplanken statt einmaliger Tricks.",
      },
      {
        title: "Zugänglich konzipiert",
        text: "Vom Baby bis zum Boomer, neurodiverse Teams bis zum Expertenkreis: Komplexität ohne Ausschluss.",
      },
    ],
    editorialKicker: "DAS LERNPRINZIP",
    editorialTitle:
      "Verbessern Sie Ihre KI-Skills. Mit relevanten, smarten und kreativen Übungen.",
    editorialText:
      "Das Ziel ist keine Begeisterung für ein Tool. Das Ziel ist unabhängige Urteilskraft: wissen, wann KI hilft, wie man sie prüft und wann man stoppt.",
    workHeading:
      "Fortbildungen nach Maß. Für CEOs, ICs, Teams, Teens, Eltern, Lehrkräfte und n00bs.",
    workIntro:
      "Eine Methode, angepasst an Entscheidungsrechte, Anreize und Wissensstand der jeweiligen Zielgruppe.",
    work: [
      {
        title: "Führung",
        text: "C-Suite-Briefings, die technische Realität mit Strategie, Governance und Investitionen verbinden.",
      },
      {
        title: "Teams",
        text: "Rollenbasierte Sessions mit Workflows, Prompts und Qualitätskontrollen aus dem Arbeitsalltag.",
      },
      {
        title: "Organisationen",
        text: "Kompetenzmodelle und Roadmaps, die einzelne Experimente in ein schlüssiges Betriebsmodell überführen.",
      },
      {
        title: "Schulen & Familien",
        text: "Klare, altersgerechte Orientierung für KI-Nutzung ohne Verlust von Neugier, Urteilskraft oder Selbstbestimmung.",
      },
      {
        caseId: "datev",
        situation: "Vom Vortrag in die Praxis",
        title: "DATEV",
        text: "Nach dem Einstiegsvortrag buchte DATEV einen sechsstündigen Workshop. Die Teilnehmenden schrieben Texte, diskutierten ihre Entscheidungen und verglichen sie mit Musterlösungen.",
      },
      {
        caseId: "universal-pictures",
        situation: "Filmmarketing mit KI",
        title: "Universal Pictures",
        text: "In einer Masterclass für Universal Pictures zeigte ich, wie sich 20 deutsche Titelvorschläge nach Zielgruppe und Ton des Films beurteilen lassen.",
      },
    ],
    engagementHeading:
      "Welches Format passt zu Ihrem Vorhaben?",
    engagementIntro:
      "Für jedes maßgeschneiderte Format erstelle ich Ihnen ein individuelles Angebot. Nennen Sie mir Zielgruppe, Teilnehmerzahl, Wunschtermin und Ihr Ziel.",
    engagements: [
      {
        title: "Executive Briefing",
        timing: "60–180 Minuten",
        text: "Bringen Sie eine konkrete Entscheidung zum KI-Einsatz mit. Wir vergleichen die Optionen, Risiken und möglichen Folgen für Ihre Organisation.",
      },
      {
        title: "Praxisworkshop",
        timing: "Halber oder ganzer Tag",
        text: "Ihr Team bearbeitet eine Aufgabe aus dem Arbeitsalltag, entwickelt einen wiederverwendbaren Prompt und prüft das Ergebnis anhand vereinbarter Kriterien.",
      },
      {
        title: "Kompetenzprogramm",
        timing: "Mehrere Wochen",
        text: "Zwischen den Terminen testen die Teams neue Arbeitsabläufe. In Sprechstunden prüfen wir, was sie anwenden und wo sie Unterstützung brauchen.",
      },
      {
        title: "Kurzfristiger KI-Vortrag oder Workshop",
        timing: "Nach Verfügbarkeit",
        text: "Sie suchen kurzfristig einen Referenten für einen Vortrag oder Workshop mit Live-Demos? Nennen Sie mir Termin, Thema, Zielgruppe und Teilnehmerzahl. Ich prüfe meine Verfügbarkeit.",
      },
      {
        title: "Familienworkshops für Schulen, Bibliotheken und andere Einrichtungen",
        timing: "Nach Vereinbarung",
        text: "Familien üben an altersgerechten Beispielen, etwa indem sie eine KI-Antwort zu einer Hausaufgabe prüfen. Technik vor Ort und Teilnahmevoraussetzungen stimmen wir vorab ab.",
      },
    ],
    fixedPriceSection: {
      eyebrow: "ZWEI FESTPREIS-ANGEBOTE",
      title: "Zwei Angebote. Feste Preise. Keine Angebotsphase.",
      intro:
        "Wählen Sie eine Schulung für Ihr Team, einen Online-Abend für Mitarbeitende und ihre Kinder oder beides in derselben Woche.",
      offers: [
        {
          id: "ai-literacy",
          title: "KI-Basiskompetenz",
          positioning:
            "Ihr Team übt an eigenen Aufgaben, wie es KI einsetzt und die Antworten prüft.",
          bullets: [
            "Beispiele aus dem Arbeitsalltag der Teilnehmenden.",
            "Teilnahmenachweise für jede anwesende Person.",
            "Einseitiges Kompetenzkonzept für Ihre Unterlagen.",
            "Bestandsaufnahme Ihrer real genutzten Werkzeuge, inklusive der inoffiziellen.",
          ],
          duration: "3 Stunden · bis 25 Personen · vor Ort oder online",
          price: "2.400 €",
          schemaPrice: "2400",
          tax: "zzgl. USt.",
        },
        {
          id: "family-evening",
          title: "KI-Familienabend",
          positioning: "Mitarbeitende und ihre Kinder von 10 bis 18 Jahren erkunden gemeinsam online, wie KI funktioniert.",
          bullets: [
            "Jede Familie bekommt den KI-Familien-Ratgeber auf Deutsch.",
            "Altersgerechte System-Prompts für 8, 12 und 16 Jahre.",
            "Mit dem „Teen Career Explorer“ erkunden Jugendliche mögliche Berufe.",
            "Ich führe die Werkzeuge vor, ohne persönliche Daten der Kinder einzugeben.",
          ],
          duration: "90 Minuten · online · unbegrenzte Teilnehmerzahl",
          price: "1.400 €",
          schemaPrice: "1400",
          tax: "zzgl. USt.",
        },
      ],
      bundle: {
        id: "training-bundle",
        title: "Beides in einer Woche",
        text: "Buchen Sie KI-Basiskompetenz und KI-Familienabend zusammen und erhalten Sie eine gemeinsame Rechnung.",
        price: "3.500 €",
        schemaPrice: "3500",
        tax: "zzgl. USt.",
      },
      honesty:
        "Nennen Sie mir Zielgruppe, Wunschtermin und Format. Ich prüfe die Verfügbarkeit und stimme die Details mit Ihnen ab.",
    },
    closingTitle:
      "Sie definieren die Fähigkeiten. Ich upskille Ihre Teams.",
    closingText:
      "Sagen Sie mir, wer im Raum sitzt, was sich danach ändern muss und wo die aktuelle Reibung liegt.",
  },
  create: {
    slug: "create",
    pairSlug: "entwickeln",
    language: "en",
    label: "CREATE",
    eyebrow: "CREATE · MULTIMEDIA SYSTEMS",
    title:
      "Book me as a creative director, strategist, writer, coder or multimedia producer. Or all five in one.",
    intro:
      "Creative direction and reusable AI production systems for high-impact multimedia—built around the audience, the channel and the result.",
    heroImage:
      "/images/EliasKouloures-Com_Background_Image_Multimedia.jpg",
    editorialImage:
      "/images/EliasKouloures-Com_Background_Image_Sci-Fi_Steampunk_Device.jpg",
    playlistId: "PLIlY05RIg36c",
    playlistThumbnail:
      "/images/youtube-playlists/EliasKoulouresCom_YouTube_Playlist_Thumbnail-CREATE.jpeg",
    proof: [
      {
        value: "Decades of craft",
        label: "Professional experience since 1996.",
      },
      {
        value: "Award-winning",
        label: "24 international creative awards.",
      },
      {
        value: "Proven in practice",
        label: "350+ completed projects.",
      },
      {
        value: "Trusted across Europe",
        label: "Work for 150+ organisations and brands.",
      },
    ],
    capabilityHeading:
      "Turn ideas into images, films, songs, apps and websites. For more fans, customers and revenue.",
    capabilityIntro:
      "I combine concept, direction, generation and quality control so every asset belongs to the same visual and strategic universe.",
    capabilities: [
      {
        title: "AI images",
        text: "Art direction, prompt architecture and final selection for images with intention—not visual noise.",
      },
      {
        title: "AI films",
        text: "Concept, storyboard, shot generation, edit logic and sound designed as one narrative system.",
      },
      {
        title: "AI music",
        text: "Original sonic directions, lyrical concepts and production briefs aligned to audience and use.",
      },
      {
        title: "Production pipelines",
        text: "Prompt-optimised workflows that preserve character, tone and quality across many outputs.",
      },
      {
        title: "Campaign content",
        text: "A coherent family of assets designed for the formats and moments that matter.",
      },
      {
        title: "Direction + transfer",
        text: "Making-of logic, reusable templates and a clean handover so the capability remains.",
      },
    ],
    editorialKicker: "THE CREATIVE PRINCIPLE",
    editorialTitle:
      "Invest in world-class creative assets because AI slop exists in abundance.",
    editorialText:
      "The tool is never the idea. Every choice—frame, rhythm, texture, voice—must strengthen what the audience should feel, understand or do next.",
    workHeading:
      "Order anything: individual assets, 360° campaigns and end-to-end AI production pipelines.",
    workIntro:
      "The output can be one decisive piece or a repeatable system. In both cases, the standard is the same: distinct, coherent and useful.",
    work: [
      {
        title: "Visual worlds",
        text: "A defined image language with repeatable composition, light, material and character rules.",
      },
      {
        title: "Film systems",
        text: "Shot logic and editorial rhythm that connect generated scenes into a purposeful whole.",
      },
      {
        title: "Sonic identity",
        text: "Music and sound directions that reinforce the emotional job of the communication.",
      },
      {
        title: "GTM content",
        text: "Modular assets mapped to audience, channel, funnel moment and production reality.",
      },
      {
        caseId: "universal-pictures",
        situation: "One film, eight ways to promote it",
        title: "Universal Pictures",
        text: "For a film marketing workshop, I developed eight promotional concepts, from a social video series to a soundtrack playlist.",
      },
      {
        caseId: "impeller-studios",
        situation: "A game launch built around physics",
        title: "Impeller Studios",
        text: "A fictional space airline’s safety video and an augmented reality cockpit preview were two of the 14 concepts I proposed for In The Black.",
      },
    ],
    engagementHeading:
      "Three client favourites. Many more to be defined together.",
    engagements: [
      {
        title: "Hero asset",
        timing: "Days to weeks",
        text: "One defining image, film or song shaped from idea to final delivery.",
      },
      {
        title: "Campaign system",
        timing: "Several weeks",
        text: "A connected multimedia world with master assets and format-ready derivatives.",
      },
      {
        title: "Creative pipeline",
        timing: "Weeks to months",
        text: "A reusable generation and approval workflow your team can operate with confidence.",
      },
    ],
    closingTitle: "Name your idea. And desired audience.",
    closingText:
      "We will establish the one thing the work must make people feel, understand or do.",
  },
  entwickeln: {
    slug: "entwickeln",
    pairSlug: "create",
    language: "de",
    label: "ENTWICKELN",
    eyebrow: "ENTWICKELN · MULTIMEDIA-SYSTEME",
    title:
      "Beauftragen Sie mich als Kreativdirektor, Strategen, Texter, Programmierer oder Multimedia-Designer. Oder alles in einer Person.",
    intro:
      "Kreativdirektion und wiederverwendbare KI-Produktionssysteme für wirkungsvolle Multimedia-Inhalte—gebaut um Zielgruppe, Kanal und Ergebnis.",
    heroImage:
      "/images/EliasKouloures-Com_Background_Image_Multimedia.jpg",
    editorialImage:
      "/images/EliasKouloures-Com_Background_Image_Sci-Fi_Steampunk_Device.jpg",
    playlistId: "PLIlY05RIg36c",
    playlistThumbnail:
      "/images/youtube-playlists/EliasKoulouresCom_YouTube_Playlist_Thumbnail-ENTWICKELN.jpeg",
    proof: [
      {
        value: "Jahrzehntelange Erfahrung",
        label: "Berufserfahrung seit 1996.",
      },
      {
        value: "Preisgekrönt",
        label: "24 internationale Kreativpreise.",
      },
      {
        value: "Vielfach bewährt",
        label: "350+ abgeschlossene Projekte.",
      },
      {
        value: "Europaweit vertraut",
        label: "Arbeit für 150+ Organisationen und Marken.",
      },
    ],
    capabilityHeading:
      "Verwandeln Sie Ihre Ideen in Bilder, Filme, Lieder, Apps und Websites. Für mehr Fans, Kunden und Umsatz.",
    capabilityIntro:
      "Ich verbinde Konzept, Direktion, Generierung und Qualitätskontrolle, damit jedes Asset zum selben visuellen und strategischen Universum gehört.",
    capabilities: [
      {
        title: "KI-Bilder",
        text: "Art Direction, Prompt-Architektur und finale Auswahl für Bilder mit Absicht—statt visuellem Rauschen.",
      },
      {
        title: "KI-Filme",
        text: "Konzept, Storyboard, Shot-Generierung, Schnittlogik und Sound als ein zusammenhängendes Erzählsystem.",
      },
      {
        title: "KI-Musik",
        text: "Originäre Klangrichtungen, Textkonzepte und Produktionsbriefings passend zu Zielgruppe und Einsatz.",
      },
      {
        title: "Produktionspipelines",
        text: "Prompt-optimierte Workflows, die Charakter, Tonalität und Qualität über viele Outputs hinweg sichern.",
      },
      {
        title: "Kampagnen-Content",
        text: "Eine zusammenhängende Asset-Familie für die Formate und Momente, die zählen.",
      },
      {
        title: "Direktion + Transfer",
        text: "Making-of-Logik, wiederverwendbare Vorlagen und saubere Übergabe, damit die Fähigkeit bleibt.",
      },
    ],
    editorialKicker: "DAS KREATIVPRINZIP",
    editorialTitle:
      "Investieren Sie in Weltklasse-Kreativität, weil KI-Müll kann jeder.",
    editorialText:
      "Das Tool ist niemals die Idee. Jede Entscheidung—Bild, Rhythmus, Textur, Stimme—muss verstärken, was die Zielgruppe fühlen, verstehen oder als Nächstes tun soll.",
    workHeading:
      "Alles bestellbar: einzelne Assets, 360°-Kampagnen und End-to-End-KI-Produktionspipelines.",
    workIntro:
      "Das Ergebnis kann ein entscheidendes Einzelstück oder ein wiederholbares System sein. Der Maßstab bleibt: eigenständig, kohärent und nützlich.",
    work: [
      {
        title: "Visuelle Welten",
        text: "Eine definierte Bildsprache mit wiederholbaren Regeln für Komposition, Licht, Material und Charakter.",
      },
      {
        title: "Filmsysteme",
        text: "Shot-Logik und Schnittrhythmus, die generierte Szenen zu einem sinnvollen Ganzen verbinden.",
      },
      {
        title: "Klangidentität",
        text: "Musik- und Soundrichtungen, die die emotionale Aufgabe der Kommunikation verstärken.",
      },
      {
        title: "GTM-Content",
        text: "Modulare Assets, abgestimmt auf Zielgruppe, Kanal, Funnel-Moment und Produktionsrealität.",
      },
      {
        caseId: "universal-pictures",
        situation: "Ein Film, acht Werbeideen",
        title: "Universal Pictures",
        text: "Für einen Filmmarketing-Workshop entwickelte ich acht Konzepte, von einer Videoserie für Social Media bis zur Playlist zum Soundtrack.",
      },
      {
        caseId: "impeller-studios",
        situation: "Spielphysik als Kampagnenidee",
        title: "Impeller Studios",
        text: "Ein Sicherheitsvideo für eine fiktive Weltraumfluglinie und eine Cockpit-Vorschau in Augmented Reality waren zwei meiner 14 Ideen für In The Black.",
      },
    ],
    engagementHeading:
      "Drei Kundenfavoriten. Viele weitere definieren wir gemeinsam.",
    engagements: [
      {
        title: "Hero Asset",
        timing: "Tage bis Wochen",
        text: "Ein prägendes Bild, ein Film oder ein Song—von der Idee bis zur finalen Auslieferung.",
      },
      {
        title: "Kampagnensystem",
        timing: "Mehrere Wochen",
        text: "Eine verbundene Multimedia-Welt mit Master-Assets und formatgerechten Varianten.",
      },
      {
        title: "Kreativpipeline",
        timing: "Wochen bis Monate",
        text: "Ein wiederverwendbarer Generierungs- und Freigabeprozess, den Ihr Team sicher bedienen kann.",
      },
    ],
    closingTitle: "Nennen Sie Ihre Idee. Und Wunschzielgruppe.",
    closingText:
      "Wir klären die eine Sache, die die Arbeit Menschen fühlen, verstehen oder als Nächstes tun lassen muss.",
  },
};

export type LandingCard = {
  index: string;
  label: string;
  slug: string;
  lang: "EN" | "DE";
  text: string;
};

export type LandingStack = {
  lang: Language;
  langLabel: "EN" | "DE";
  /** Rendered above the German stack only; the H1 heads the English stack. */
  heading?: string;
  cards: LandingCard[];
};

export const landingStacks: LandingStack[] = [
  {
    lang: "en",
    langLabel: "EN",
    cards: [
      {
        index: "01",
        label: "SOLVE",
        slug: "solve",
        lang: "EN",
        text: "Urgent, complex problems with no playbook. First-principles diagnosis and evidence-traced solutions for EU and German realities.",
      },
      {
        index: "02",
        label: "EDUCATE",
        slug: "educate",
        lang: "EN",
        text: "AI workshops, executive briefings and practical training for teams, schools and families.",
      },
      {
        index: "03",
        label: "CREATE",
        slug: "create",
        lang: "EN",
        text: "High-impact multimedia, creative direction and go-to-market systems that turn AI tools into useful attention.",
      },
    ],
  },
  {
    lang: "de",
    langLabel: "DE",
    heading: "Wie kann ich Ihnen helfen?",
    cards: [
      {
        index: "01",
        label: "LÖSEN",
        slug: "loesen",
        lang: "DE",
        text: "Dringende, komplexe Probleme ohne Anleitung. Erstprinzipien-Diagnose und nachweisbare Lösungen für Deutschland und die EU.",
      },
      {
        index: "02",
        label: "FORTBILDEN",
        slug: "fortbilden",
        lang: "DE",
        text: "KI-Workshops, Executive Briefings und praxisnahe Fortbildungen für Teams, Schulen und Familien.",
      },
      {
        index: "03",
        label: "ENTWICKELN",
        slug: "entwickeln",
        lang: "DE",
        text: "Wirkungsvolle Multimedia-Inhalte, Kreativdirektion und Go-to-Market-Systeme für Aufmerksamkeit mit Substanz.",
      },
    ],
  },
];

/** Flat view retained for sitemap, markdown endpoints and tests. */
export const landingCards: LandingCard[] = landingStacks.flatMap(
  (stack) => stack.cards,
);

/** Landing-page social proof: two English, two German. */
export const landingTestimonials = {
  en: ["tom-acland", "crn"],
  de: ["kerstin-putschke", "bastian-beggel"],
} as const;
