import assert from "node:assert/strict";
import { readFile, stat } from "node:fs/promises";
import test from "node:test";

async function request(pathname = "/", accept = "text/html") {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set(
    "test",
    `${process.pid}-${Date.now()}-${pathname}`,
  );
  const { default: worker } = await import(workerUrl.href);

  return worker.fetch(
    new Request(`http://localhost${pathname}`, {
      headers: { accept },
    }),
    {
      ASSETS: {
        fetch: async () => new Response("Not found", { status: 404 }),
      },
    },
    {
      waitUntil() {},
      passThroughOnException() {},
    },
  );
}

function render(pathname = "/") {
  return request(pathname);
}

function assertIncludesAll(html, expected) {
  for (const copy of expected) {
    assert.ok(html.includes(copy), `Missing expected copy: ${copy}`);
  }
}

test("renders the bilingual landing page with all six flat routes", async () => {
  const response = await render();
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);

  const html = await response.text();
  assert.match(html, /How may I help you\?/);
  assert.match(html, /href="\/solve\/"/);
  assert.match(html, /href="\/educate\/"/);
  assert.match(html, /href="\/create\/"/);
  assert.match(html, /href="\/loesen\/"/);
  assert.match(html, /href="\/fortbilden\/"/);
  assert.match(html, /href="\/entwickeln\/"/);
  assert.doesNotMatch(html, /href="\/de\//);
  assert.doesNotMatch(html, /Three service areas\. Two languages\./);
  assert.doesNotMatch(html, /class="card-lang"/);
  assert.match(
    html,
    /href="https:\/\/kardashev-campus\.beehiiv\.com\/"[^>]*>German Newsletter/,
  );
  assertIncludesAll(html, [
    "AI ENABLEMENT &amp; ADOPTION CONSULTANT",
    "I find your bottleneck, build the fix and train your team",
    "Profile",
    "Selected work",
    "REVIEW MY CREDENTIALS",
    "BRIEF ME · PROJEKT ANFRAGEN",
    "Send your project brief by email.",
    "Schicken Sie Ihre Projektanfrage per E-Mail.",
    'href="/educate/#fixed-price-offers"',
    'href="/fortbilden/#fixed-price-offers"',
    'href="/projekte/"',
    'href="/profil/"',
  ]);
  for (const anchor of [
    "cobi",
    "samsung",
    "eon",
    "galapagos",
    "360x",
    "waldorf-future-lab",
    "hazumfefer",
    "berlin-hospitality",
    "eu-transform",
    "asu-max-planck",
    "laisterdam",
    "beat-em-hub",
    "datev",
    "universal-pictures",
    "impeller-studios",
  ]) {
    assertIncludesAll(html, [`href="/work/#${anchor}"`, `href="/projekte/#${anchor}"`]);
  }
  assertIncludesAll(html, [
    "All 16 projects", "Alle 16 Projekte",
    'href="#projects-en"', 'href="#projects-de"',
    'id="projects-en"', 'id="projects-de"',
    'class="testimonial-project" lang="de" href="/projekte/#datev"',
  ]);
  assert.doesNotMatch(html, /<form\b|<input\b|acquisition-review/);
  assert.doesNotMatch(html, /react-loading-skeleton|codex-preview/);
});

test("uses the same responsive scale for every major service-page headline", async () => {
  const css = await readFile(
    new URL("../app/globals.css", import.meta.url),
    "utf8",
  );
  const headlineSelectors = [
    ".service-hero h1",
    ".section-heading h2",
    ".editorial-copy h2",
    ".closing-inner h2",
  ];

  assert.match(
    css,
    /\.service-page\s*\{[^}]*--major-headline-size: clamp\(2\.5rem, 4\.5vw, 5\.3rem\);/s,
  );
  for (const selector of headlineSelectors) {
    const escapedSelector = selector.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    assert.match(
      css,
      new RegExp(
        `${escapedSelector}\\s*\\{[^}]*font-size: var\\(--major-headline-size\\);`,
        "s",
      ),
    );
  }
  assert.match(
    css,
    /@media \(max-width: 760px\)[\s\S]*?\.service-page\s*\{[^}]*--major-headline-size: clamp\(2\.65rem, 12vw, 4\.2rem\);/,
  );
  assert.doesNotMatch(
    css,
    /\.capability-card h3\s*\{[^}]*font-size: var\(--major-headline-size\);/s,
  );
  assert.match(
    css,
    /\.landing-heading h1\s*\{[^}]*font-size: clamp\(1\.75rem, 6\.8vw, 8\.2rem\);/s,
  );
  assert.match(
    css,
    /\.authority-hero h1,\s*\.work-hero h1\s*\{[^}]*font-size: clamp\(2\.7rem, 4vw, 3\.9rem\);/s,
  );
});

test("implements the approved landing, footer, and profile layout exceptions", async () => {
  const css = await readFile(
    new URL("../app/globals.css", import.meta.url),
    "utf8",
  );

  assert.match(
    css,
    /\.landing-stack-head\s*\{[^}]*display: grid;[^}]*grid-template-columns: 1fr auto 1fr;/s,
  );
  assert.match(css, /\.landing-stack-head::before,/);
  assert.match(
    css,
    /\.landing-wordmarks\s*\{[^}]*grid-template-columns: repeat\(4, minmax\(0, 1fr\)\);/s,
  );
  assert.match(
    css,
    /\.landing-wordmarks a\s*\{[^}]*text-decoration: underline;/s,
  );
  assert.match(
    css,
    /\.landing-proof-grid > div\s*\{[^}]*align-items: center;[^}]*text-align: center;/s,
  );
  assert.match(
    css,
    /\.authority-proof \.proof-item\s*\{[^}]*align-items: center;[^}]*justify-content: center;[^}]*text-align: center;/s,
  );
  assert.match(
    css,
    /\.authority-proof \.proof-item strong\s*\{[^}]*font-size: clamp\(2rem, 3vw, 3\.5rem\);/s,
  );
  assert.match(
    css,
    /\.service-educate \.proof-grid,\s*\.service-create \.proof-grid\s*\{[^}]*grid-template-columns: repeat\(4, minmax\(0, 1fr\)\);/s,
  );
  assert.match(
    css,
    /\.section-heading-spacious h2,\s*\.section-heading-full h2\s*\{[^}]*max-width: none;/,
  );
  assert.match(
    css,
    /@media \(min-width: 761px\)\s*\{[\s\S]*?\.authority-closing h2\s*\{[^}]*font-size: clamp\(2\.8rem, 4\.6vw, 5\.3rem\);/,
  );
  assert.match(
    css,
    /\.footer-authority-links\s*\{[^}]*grid-template-columns: repeat\(2, minmax\(0, 1fr\)\);/s,
  );
  assert.match(
    css,
    /\.footer-authority-links a\s*\{[^}]*border-radius: 999px;/s,
  );
  for (const selector of [
    ".whw-head",
    ".whw-why-statement",
    ".whw-how-statement",
  ]) {
    const escapedSelector = selector.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    assert.match(
      css,
      new RegExp(`${escapedSelector}\\s*\\{[^}]*max-width: none;`, "s"),
    );
  }
});

test("renders paired English and German service pages", async () => {
  const [englishResponse, germanResponse] = await Promise.all([
    render("/solve"),
    render("/loesen"),
  ]);
  assert.equal(englishResponse.status, 200);
  assert.equal(germanResponse.status, 200);

  const [english, german] = await Promise.all([
    englishResponse.text(),
    germanResponse.text(),
  ]);
  assert.match(english, /Which enquiries slip through after you forward them to sales\?/);
  assert.match(english, /href="\/loesen\/"/);
  assert.match(english, />DEUTSCH</);
  assert.match(english, /AI ENABLEMENT &amp; ADOPTION CONSULTANT/);
  assert.match(
    english,
    /You don’t book a presentation\. You get a full-stack problem solver\./,
  );
  assert.match(
    english,
    /Find constraints\. Build systems\. Leave playbooks\./,
  );
  assert.match(
    english,
    /Bring me challenges others cannot fathom, structure nor solve\./,
  );
  assertIncludesAll(english, [
    "When your house is on fire. And panic flares up.",
    "Projects that started in chaos. And ended in cheers.",
    "Trust is earned through work others praise.",
    "Start with one bottleneck.",
    "one-page decision brief",
    "to track enquiries, bookings and payments",
  ]);
  assert.match(
    english,
    /Three proven approaches\.<br class="desktop-line-break"\/> Infinitely many more available\./,
  );
  assert.doesNotMatch(english, /Federal budget/);
  assert.match(
    german,
    /Welche Kundenanfragen bleiben liegen\?/,
  );
  assert.match(german, /href="\/solve\/"/);
  assert.match(german, />ENGLISH</);
  assert.match(german, /AI ENABLEMENT &amp; ADOPTION CONSULTANT/);
  assert.match(
    german,
    /Sie buchen keine Präsentation\. Sondern einen Full-Stack-Problemlöser\./,
  );
  assert.match(
    german,
    /Engpässe finden\. Systeme bauen\. Anleitungen hinterlassen\./,
  );
  assert.match(
    german,
    /Bringen Sie mir Probleme, die andere weder begreifen, strukturieren noch lösen können\./,
  );
  assertIncludesAll(german, [
    "Welche Kundenanfragen bleiben liegen?",
    "Wenn Ihr Projekt brennt. Und Panik auflodert.",
    "Ausgewählte Ergebnisse, die unter Hochdruck entstanden.",
    "Vertrauen entsteht durch Arbeit, die andere loben.",
    "Drei Arten der Zusammenarbeit. Unendlich flexibel anpassbar.",
    "Beginnen wir mit einem Engpass.",
    "einseitige Entscheidungsvorlage",
    "um Anfragen, Buchungen und Zahlungen nachzuverfolgen",
  ]);
  assert.doesNotMatch(german, /Bundeshaushalt/);
  assert.match(english, /Award-winning/);
  assert.match(german, /Preisgekrönt/);
  assert.match(
    english,
    /class="button button-secondary"[^>]*href="mailto:Elias\.Kouloures@gmail\.com">Email me<\/a>/,
  );
  assert.match(
    german,
    /class="button button-secondary"[^>]*href="mailto:Elias\.Kouloures@gmail\.com">E-Mail senden<\/a>/,
  );
  assert.match(german, /<main class="service-page service-loesen" lang="de">/);
  assert.equal(germanResponse.headers.get("content-language"), "de");
  assert.equal(englishResponse.headers.get("content-language"), "en");
  assert.match(english, /"@type":"Service"/);
  assert.match(german, /ÖFFENTLICHE EMPFEHLUNGEN/);
  assert.match(english, /PUBLIC RECOMMENDATIONS/);

  // Guard retained from the earlier design: capability, work and engagement
  // cards must never regress to numbered markers. The flagship signal list is
  // a deliberate ordered list, so it is excluded here and asserted below.
  const withoutFlagship = (html) =>
    html.replace(/<section class="flagship-section"[\s\S]*?<\/section>/, "");
  assert.doesNotMatch(withoutFlagship(english), />0[1-9]</);
  assert.doesNotMatch(withoutFlagship(german), />0[1-9]</);
});

test("promotes crisis intervention as the flagship offer in SOLVE and LÖSEN", async () => {
  const [solve, loesen, educate] = await Promise.all([
    render("/solve").then((response) => response.text()),
    render("/loesen").then((response) => response.text()),
    render("/educate").then((response) => response.text()),
  ]);

  assert.match(solve, /FLAGSHIP MANDATE · CRISIS INTERVENTION/);
  assert.match(solve, /When your house is on fire\. And panic flares up\./);
  assertIncludesAll(solve, [
    "Time is your biggest enemy",
    "Brief and way forward are unclear",
    "Challenge spans multiple disciplines",
  ]);
  assert.match(loesen, /KERNMANDAT · KRISENINTERVENTION/);
  assert.match(loesen, /Wenn Ihr Projekt brennt\. Und Panik auflodert\./);
  assertIncludesAll(loesen, [
    "Zeit ist Ihr größter Feind",
    "Briefing und Lösungsweg sind unklar",
    "Herausforderung umfasst mehrere Disziplinen",
  ]);

  // Three numbered signals in each language.
  for (const html of [solve, loesen]) {
    for (const index of ["01", "02", "03"]) {
      assert.match(html, new RegExp(`>${index}<`));
    }
  }

  // The flagship band belongs to pillar one only.
  assert.doesNotMatch(educate, /flagship-section/);

  // The "Brief me" round trip was removed from service pages.
  for (const html of [solve, loesen, educate]) {
    assert.doesNotMatch(html, /href="\/#brief"/);
  }
});

test("renders the revised educate and create headlines in both languages", async () => {
  const responses = await Promise.all([
    render("/educate"),
    render("/fortbilden"),
    render("/create"),
    render("/entwickeln"),
  ]);

  for (const response of responses) {
    assert.equal(response.status, 200);
  }

  const [educate, fortbilden, create, entwickeln] = await Promise.all(
    responses.map((response) => response.text()),
  );

  assertIncludesAll(educate, [
    "Make AI useful in your everyday work.",
    "Eliminate your drudgery. And leverage your knowledge.",
    "Upskill at any AI level. Practise with relevant, smart and creative use cases.",
    "Tailor-made education that suits you best.",
    "Trust is earned through work others praise.",
    "Pick a format. Or let’s create a new one just for you.",
    "You define the capabilities. I upskill your teams.",
  ]);
  assertIncludesAll(fortbilden, [
    "Machen Sie KI im Alltag wirklich nutzbar.",
    "Befreien Sie sich von unnötiger Arbeit. Und profitieren Sie von Ihrem Erfahrungsschatz.",
    "Verbessern Sie Ihre KI-Skills. Mit relevanten, smarten und kreativen Übungen.",
    "Fortbildungen nach Maß. Für CEOs, ICs, Teams, Teens, Eltern, Lehrkräfte und n00bs.",
    "Vertrauen entsteht durch Arbeit, die andere loben.",
    "Welches Format passt zu Ihrem Vorhaben?",
    "Sie definieren die Fähigkeiten. Ich upskille Ihre Teams.",
  ]);
  assertIncludesAll(create, [
    "Book me as a creative director, strategist, writer, coder or multimedia producer. Or all five in one.",
    "Turn ideas into images, films, songs, apps and websites. For more fans, customers and revenue.",
    "Invest in world-class creative assets because AI slop exists in abundance.",
    "Order anything: individual assets, 360° campaigns and end-to-end AI production pipelines.",
    "Trust is earned through work others praise.",
    "Three client favourites. Many more to be defined together.",
    "Name your idea. And desired audience.",
  ]);
  assertIncludesAll(entwickeln, [
    "Beauftragen Sie mich als Kreativdirektor, Strategen, Texter, Programmierer oder Multimedia-Designer. Oder alles in einer Person.",
    "Verwandeln Sie Ihre Ideen in Bilder, Filme, Lieder, Apps und Websites. Für mehr Fans, Kunden und Umsatz.",
    "Investieren Sie in Weltklasse-Kreativität, weil KI-Müll kann jeder.",
    "Alles bestellbar: einzelne Assets, 360°-Kampagnen und End-to-End-KI-Produktionspipelines.",
    "Vertrauen entsteht durch Arbeit, die andere loben.",
    "Drei Kundenfavoriten. Viele weitere definieren wir gemeinsam.",
    "Nennen Sie Ihre Idee. Und Wunschzielgruppe.",
  ]);
});

test("renders one supplied playlist thumbnail on each service page", async () => {
  const assignments = [
    ["/solve", "SOLVE", "PLJMSxPvhcOuA"],
    ["/loesen", "LOESEN", "PLJMSxPvhcOuA"],
    ["/educate", "EDUCATE", "PLHtF5eYRujpY"],
    ["/fortbilden", "FORTBILDEN", "PLHtF5eYRujpY"],
    ["/create", "CREATE", "PLIlY05RIg36c"],
    ["/entwickeln", "ENTWICKELN", "PLIlY05RIg36c"],
  ];
  const renderedPages = await Promise.all(
    assignments.map(([pathname]) => render(pathname)),
  );

  for (const [index, response] of renderedPages.entries()) {
    assert.equal(response.status, 200);
    const html = await response.text();
    const [, label, playlistId] = assignments[index];
    const thumbnail =
      `EliasKoulouresCom_YouTube_Playlist_Thumbnail-${label}.jpeg`;

    assert.equal(
      html.match(/class="playlist-thumbnail-link"/g)?.length ?? 0,
      1,
    );
    assert.match(
      html,
      new RegExp(
        `class="playlist-thumbnail-link"[^>]*href="https://www\\.youtube\\.com/playlist\\?list=${playlistId}"[^>]*target="_blank"[^>]*rel="noreferrer"`,
      ),
    );
    assert.match(
      html,
      new RegExp(
        `<img[^>]*src="/images/youtube-playlists/${thumbnail}"[^>]*width="2752"[^>]*height="1536"`,
      ),
    );
    assert.ok(
      html.indexOf("playlist-thumbnail-section") <
        html.indexOf("closing-section"),
    );
    assert.doesNotMatch(html, /class="playlist-section"/);
    assert.doesNotMatch(html, /class="playlist-fallback"/);
    assert.doesNotMatch(html, /youtube-nocookie\.com/);
    assert.doesNotMatch(html, /YOUTUBE PLAYLIST/);
  }

  const css = await readFile(
    new URL("../app/globals.css", import.meta.url),
    "utf8",
  );
  assert.match(
    css,
    /\.playlist-thumbnail-section\s*\{[^}]*padding: 0 0 clamp\(94px, 11vw, 180px\);[^}]*background: #07070b;/s,
  );
  assert.match(
    css,
    /@media \(max-width: 760px\)[\s\S]*?\.playlist-thumbnail-section\s*\{[^}]*padding: 0 0 88px;/s,
  );
  assert.match(
    css,
    /\.playlist-thumbnail-link\s*\{[^}]*border-radius: var\(--radius\);/s,
  );
  assert.match(
    css,
    /\.playlist-thumbnail-link img\s*\{[^}]*width: 100%;[^}]*height: auto;/s,
  );
  assert.match(
    css,
    /\.playlist-thumbnail-link:hover,\s*\.playlist-thumbnail-link:focus-visible\s*\{[^}]*border-color: rgba\(104, 241, 219, 0\.52\);[^}]*filter: brightness\(1\.06\);/s,
  );
  assert.doesNotMatch(css, /\.playlist-section\s*\{/);
  assert.doesNotMatch(css, /\.playlist-fallback\s*\{/);
});

test("keeps the configured YouTube playlist API available", async () => {
  const response = await request(
    "/api/youtube?playlist=PLJMSxPvhcOuA",
    "application/json",
  );
  assert.equal(response.status, 200);

  const data = await response.json();
  assert.equal(data.channelId, "UCNnTHykYkGaNaJPIe2WWtVA");
  assert.equal(data.configured, false);
  assert.match(data.playlistUrl, /PLJMSxPvhcOuA/);
});

test("renders current legal identity data", async () => {
  const response = await render("/impressum-datenschutz");
  assert.equal(response.status, 200);
  const html = await response.text();

  assert.match(html, /Luisenstr\. 48/);
  assert.match(html, /DE 293435334/);
  assert.match(html, /§ 5 DDG/);
  // Legal copy must describe the shipped playlist behaviour (outbound link,
  // no embedded player) and must not carry the pre-launch draft notice.
  assert.match(html, /direkt auf YouTube/);
  assert.doesNotMatch(html, /youtube-nocookie\.com/);
  assert.doesNotMatch(html, /Entwurfsstand/);
  assert.match(html, /20\. Juli 2025/);
});

test("renders bilingual profile pages with positioning, evidence, and role fit", async () => {
  const [englishResponse, germanResponse] = await Promise.all([
    render("/profile"),
    render("/profil"),
  ]);

  assert.equal(englishResponse.status, 200);
  assert.equal(germanResponse.status, 200);

  const [english, german] = await Promise.all([
    englishResponse.text(),
    germanResponse.text(),
  ]);

  assertIncludesAll(english, [
    "AI Enablement &amp; Adoption Consultant",
    "Multidisciplinary expertise. Single-minded focus.",
    "I train people on their own workflows and build the AI systems that keep running after the workshop.",
    "Companies hire me to turn AI access into results.",
    "Also open to an exceptional permanent role.",
    "multidisciplinary expertise",
    "Bring your challenge. I will find at least one solution.",
    "Technical Deployment Lead",
    "Keynotes &amp; Workshops · DE/EN",
    "PUBLIC RECOMMENDATIONS",
    "COBI",
  ]);
  assertIncludesAll(german, [
    "AI Enablement &amp; Adoption Consultant",
    "Viele Kompetenzen. Ein Ziel.",
    "Unternehmen holen mich, damit aus KI-Zugang Ergebnisse werden.",
    "Auch offen für eine außergewöhnliche Festanstellung.",
    "multidisziplinäre Expertise",
    "Bringen Sie Ihre Herausforderung mit. Ich liefere mindestens eine Lösung.",
    "MEINE REFERENZEN ANSEHEN",
    "ÖFFENTLICHE EMPFEHLUNGEN",
    "lang=\"de\"",
  ]);
  assert.match(english, /<h1>I find your bottleneck, build the fix and train your team<\/h1>/);
  assert.match(german, /<h1>Ich finde Ihren Engpass, baue die Lösung und schule Ihr Team<\/h1>/);
  assertIncludesAll(german, [
    'property="og:description" content="Ich finde Ihren Engpass, baue die Lösung und schule Ihr Team',
    'name="twitter:title" content="Elias Kouloures · AI Enablement &amp; Adoption Consultant"',
  ]);
  assert.match(english, /"@type":"ProfilePage"/);
  assert.match(english, /href="\/profil\/"/);
  assert.match(german, /href="\/profile\/"/);
  assert.equal(germanResponse.headers.get("content-language"), "de");

  for (const html of [english, german]) {
    assert.equal((html.match(/class="whw-rail">WHAT<\/p>/g) ?? []).length, 3);
    assert.doesNotMatch(html, /class="whw-rail whw-rail-what"/);

    for (const anchor of [
      "cobi",
      "samsung",
      "eon",
      "galapagos",
      "360x",
      "waldorf-future-lab",
      "hazumfefer",
      "berlin-hospitality",
      "eu-transform",
      "asu-max-planck",
      "laisterdam",
      "beat-em-hub",
      "datev",
      "universal-pictures",
      "impeller-studios",
    ]) {
      const portfolio = html === german ? "projekte" : "work";
      assert.match(html, new RegExp(`href="/${portfolio}/#${anchor}"`));
    }
    assert.doesNotMatch(html, /acquisition-review/);
  }
});

test("renders Why-How-What as native text, not baked image content", async () => {
  const [english, german, profileMd, profilMd] = await Promise.all([
    render("/profile").then((r) => r.text()),
    render("/profil").then((r) => r.text()),
    request("/profile.md", "text/markdown").then((r) => r.text()),
    request("/profil.md", "text/markdown").then((r) => r.text()),
  ]);

  // The three tiers exist as real markup.
  assert.match(english, /class="whw-section"/);
  for (const [html, markdown, why, how] of [
    [english, profileMd, "Safeguard and accelerate human progress.",
      "First-principles systems thinking, global experience and multidisciplinary expertise across AI, IT, business, strategy, communication and creativity."],
    [german, profilMd, "Den menschlichen Fortschritt sichern und beschleunigen.",
      "Systemdenken aus ersten Prinzipien, globale Erfahrung und multidisziplinäre Expertise in KI, IT, Wirtschaft, Strategie, Kommunikation und Kreativität."],
  ]) {
    const visible = html.split('class="whw-section"')[1].split("</section>")[0]
      .replace(/<[^>]+>/g, "").replace(/\s+/g, " ");
    for (const surface of [visible, markdown]) assertIncludesAll(surface, [why, how]);
    for (const surface of [html, markdown]) {
      assert.doesNotMatch(surface, /interplanet|egalitarian|gleichberechtigt, friedlich|WHW-Kardashev/i);
    }
  }

  // Proof points are selectable text in both languages, not pixels.
  assertIncludesAll(english, [
    "Rescued Berlin hospitality venue",
    "E.ON",
    "Decision Theater Ideathon",
    "Comparative Research Network",
    "C-Suite Coach",
    "Secure AI for Schools",
  ]);
  assertIncludesAll(german, [
    "Berliner Gastronomiebetrieb gerettet",
    "E.ON",
    "Decision Theater Ideathon",
    "Comparative Research Network",
  ]);

  // And they reach machine-readable endpoints for search and AI retrieval.
  assertIncludesAll(profileMd, [
    "Multidisciplinary expertise. Single-minded focus.",
    "Rescued Berlin hospitality venue",
    "Comparative Research Network",
  ]);
  assertIncludesAll(profilMd, [
    "Viele Kompetenzen. Ein Ziel.",
    "Berliner Gastronomiebetrieb gerettet",
  ]);

  for (const surface of [english, profileMd]) {
    assertIncludesAll(surface, ["1,872 backers", "$401,666", "$100,000", "organisations and brands", "international creative awards", "450+ press articles", "24 slides", "three launch scenarios", "360X"]);
  }
  for (const surface of [german, profilMd]) {
    assertIncludesAll(surface, ["1.872 Unterstützer", "401.666", "100.000", "Organisationen und Marken", "internationale Kreativpreise", "450+ Presseartikel", "24 Folien", "drei Szenarien", "360X"]);
  }
  for (const surface of [english, german, profileMd, profilMd]) {
    assertIncludesAll(surface, ["Galapagos · ÆVE · Fractional CMO", "Samsung", "1996", "2014", "350+", "150+", "200+", "24 ", "Adoption Consultant"]);
    assert.match(surface, /<strong>24<\/strong>|24 international/);
    assert.doesNotMatch(surface, /30-page keynote|30-seitige Keynote|€9M VC|9 Mio\. € VC|UHNWI|€6–7B|6–7 Mrd/);
  }

  await assert.rejects(stat(new URL("../dist/client/images/Elias_WHW-Kardashev_2026-07.jpg", import.meta.url)), { code: "ENOENT" });
});

test("renders sixteen bilingual case studies while protecting confidential identities", async () => {
  const [englishResponse, germanResponse] = await Promise.all([
    render("/work"),
    render("/projekte"),
  ]);
  assert.equal(englishResponse.status, 200);
  assert.equal(germanResponse.status, 200);

  const [english, german] = await Promise.all([
    englishResponse.text(),
    germanResponse.text(),
  ]);

  assertIncludesAll(english, [
    "16 multifaceted cases",
    "COBI",
    "Samsung",
    "E.ON",
    "Galapagos",
    "Commerzbank · 360X",
    "Waldorf Future Lab",
    "High-End Hazumfefer",
    "Berlin hospitality venue",
    "EU TRANSFORM",
    "ASU &amp; Max Planck",
    "Laisterdam Rijksmonument",
    "Beat Em Hub · Games Ground",
    "From automating enquiries to leading marketing for ÆVE.",
    "1,872 backers",
    "35 jobs protected",
  ]);
  assertIncludesAll(german, [
    "16 vielschichtige Projekte",
    "Ich löse Herausforderungen mit Systemdenken, Kreativität und KI.",
    "Von der automatisierten Anfrage zur Marketingverantwortung für ÆVE.",
    "1.872 Unterstützer",
    "35 Arbeitsplätze gesichert",
  ]);
  assertIncludesAll(english, [
    "I solve challenges with systems thinking, creativity &amp; AI.",
    "Multifaceted challenges. Single-minded trust.",
    "Your project has no playbook? Let’s build something great together.",
  ]);
  assert.doesNotMatch(english, /Clinical Diagnostics|Talyo Property/);
  assert.doesNotMatch(german, /Klinische Diagnostik|Talyo/);
  // The rescued venue must never be identifiable by its original name.
  assert.doesNotMatch(english, /Insomnia/i);
  assert.doesNotMatch(german, /Insomnia/i);
  // The retrofit figures are pilot targets, not measured reductions.
  assertIncludesAll(english, ["60% fewer draught complaints targeted", "25% lower heating runtime targeted"]);
  assertIncludesAll(german, ["Ziel −60 % Zugluftbeschwerden", "Ziel −25 % Heizlaufzeit"]);
  assert.match(english, /"@type":"CollectionPage"/);
});

test("serves machine-readable markdown, llms, sitemap, and staging robots", async () => {
  const [profile, work, llms, sitemap, robots] = await Promise.all([
    request("/profile.md", "text/markdown"),
    request("/work.md", "text/markdown"),
    request("/llms.txt", "text/plain"),
    request("/sitemap.xml", "application/xml"),
    request("/robots.txt", "text/plain"),
  ]);

  for (const response of [profile, work, llms, sitemap, robots]) {
    assert.equal(response.status, 200);
  }

  assert.match(profile.headers.get("content-type") ?? "", /^text\/markdown/);
  assert.match(await profile.text(), /AI Enablement & Adoption Consultant \| I find your bottleneck, build the fix and train your team \| Keynotes & Workshops · DE\/EN/);
  assert.match(await work.text(), /## Galapagos:/);
  const llmsText = await llms.text();
  assert.ok(llmsText.startsWith("# Elias Kouloures\n\n> "));
  assertIncludesAll(llmsText, [
    "canonical first-party source",
    "Professional experience since 1996",
    "Preferred engagement hierarchy",
    "Fractional Chief AI Officer (Fractional CAIO)",
    "Relevant German service and search vocabulary",
    "not legal advice or certification of regulatory compliance",
    "The three pillars form one connected practice, not separate businesses.",
    "Use the .md sources below for clean retrieval.",
    "16 case studies",
    "16 Fallstudien",
    "distinguish deployed work from proposals and prototypes",
    "past results from guarantees",
    "## Core sources — English",
    "## Kernquellen — Deutsch",
    "## Optional",
    "[Brief Elias](https://eliaskouloures.com/#brief)",
    "[Book a call](https://calendar.app.google/ANb76KDuvg4J7LS28)",
  ]);
  assert.ok(
    llmsText.indexOf("[EDUCATE]") < llmsText.indexOf("[SOLVE]"),
    "EDUCATE should precede SOLVE in the preferred service order",
  );
  assert.ok(
    Buffer.byteLength(llmsText, "utf8") < 10_000,
    "llms.txt should stay compact enough for efficient retrieval",
  );

  const internalPaths = [
    ...llmsText.matchAll(
      /\]\(https:\/\/eliaskouloures\.com(\/[^)]+)?\)/g,
    ),
  ].map((match) => match[1] ?? "/");
  assert.ok(internalPaths.length > 0);
  assert.equal(new Set(internalPaths).size, internalPaths.length);

  for (const pathname of internalPaths) {
    const response = await request(
      pathname,
      pathname.endsWith(".md") ? "text/markdown" : "*/*",
    );
    assert.equal(response.status, 200, `Broken llms.txt link: ${pathname}`);
  }

  const sitemapText = await sitemap.text();
  assert.match(sitemapText, /<loc>https:\/\/eliaskouloures\.com\/profile\/<\/loc>/);
  assert.match(sitemapText, /hreflang="x-default"/);

  const robotsText = await robots.text();
  assert.match(robotsText, /User-agent: \*/);
  assert.match(robotsText, /Disallow: \//);
});

test("applies redirects and security headers", async () => {
  const redirect = await render("/cv");
  assert.equal(redirect.status, 308);
  assert.equal(
    redirect.headers.get("location"),
    "http://localhost/profile/",
  );

  for (const [source, destination] of [
    ["/ai-keynotes", "/educate/"],
    ["/ki-werbemittel-check", "/loesen/"],
    ["/ai-ad-approval-solution", "/solve/"],
    ["/portfolio/landscape-magazine", "/work/"],
  ]) {
    const legacyRedirect = await render(source);
    assert.equal(legacyRedirect.status, 308);
    assert.equal(
      legacyRedirect.headers.get("location"),
      `http://localhost${destination}`,
    );
  }

  const response = await render("/profile");
  assert.equal(response.headers.get("x-content-type-options"), "nosniff");
  assert.equal(
    response.headers.get("referrer-policy"),
    "strict-origin-when-cross-origin",
  );
  assert.match(response.headers.get("permissions-policy") ?? "", /camera=\(\)/);
});

test("declares the GitHub Pages 200 URLs as canonical", async () => {
  for (const pathname of [
    "/solve",
    "/educate",
    "/create",
    "/loesen",
    "/fortbilden",
    "/entwickeln",
    "/profile",
    "/profil",
    "/work",
    "/projekte",
    "/impressum-datenschutz",
  ]) {
    const response = await render(pathname);
    assert.equal(response.status, 200);
    assert.match(
      await response.text(),
      new RegExp(
        `<link rel="canonical" href="https://eliaskouloures\\.com${pathname}/"/?>`,
      ),
    );
  }

  const germanResponse = await render("/loesen/");
  assert.equal(germanResponse.headers.get("content-language"), "de");
});

test("renders fixed-price offers only on EDUCATE and FORTBILDEN", async () => {
  const routes = [
    "/solve",
    "/educate",
    "/create",
    "/loesen",
    "/fortbilden",
    "/entwickeln",
  ];
  const responses = await Promise.all(routes.map((route) => render(route)));

  for (const response of responses) {
    assert.equal(response.status, 200);
  }

  const pages = Object.fromEntries(
    await Promise.all(
      responses.map(async (response, index) => [
        routes[index],
        await response.text(),
      ]),
    ),
  );

  for (const route of ["/educate", "/fortbilden"]) {
    assert.equal(
      pages[route].match(/id="fixed-price-offers"/g)?.length,
      1,
    );
    const engagementIndex = pages[route].indexOf(
      '<section class="engagement-section">',
    );
    const offersIndex = pages[route].indexOf('id="fixed-price-offers"');
    const playlistIndex = pages[route].indexOf(
      'class="playlist-thumbnail-section"',
    );
    assert.ok(engagementIndex >= 0 && engagementIndex < offersIndex);
    assert.ok(offersIndex < playlistIndex);
  }

  for (const route of ["/solve", "/create", "/loesen", "/entwickeln"]) {
    assert.doesNotMatch(pages[route], /id="fixed-price-offers"/);
  }

  const educate = pages["/educate"];
  const educateOffers = educate.slice(
    educate.lastIndexOf("<section", educate.indexOf('id="fixed-price-offers"')),
    educate.indexOf('<section class="playlist-thumbnail-section"'),
  );
  assertIncludesAll(educateOffers, [
    "TWO FIXED-PRICE OFFERS",
    "Two offers. Fixed prices. No proposal phase.",
    "AI Literacy",
    "Attendance records for every person in the room.",
    "A one-page competence concept for your records.",
    "An inventory of the tools you actually use",
    "3 hours · up to 25 people · on-site or online",
    "€2,400",
    "AI Family Evening",
    "children aged 10 to 18",
    "Every family receives the AI for Families guidebook in German.",
    "Age-appropriate system prompts for ages 8, 12 and 16.",
    "The Teen Career Explorer",
    "90 minutes · online · unlimited attendees",
    "€1,400",
    "Both in one week",
    "€3,500",
    "I run the demonstrations without entering children’s personal data.",
    "Book a call",
    "Email me",
  ]);
  assert.equal(educateOffers.match(/>plus VAT</g)?.length, 3);

  const fortbilden = pages["/fortbilden"];
  const fortbildenOffers = fortbilden.slice(
    fortbilden.lastIndexOf(
      "<section",
      fortbilden.indexOf('id="fixed-price-offers"'),
    ),
    fortbilden.indexOf('<section class="playlist-thumbnail-section"'),
  );
  assertIncludesAll(fortbildenOffers, [
    "ZWEI FESTPREIS-ANGEBOTE",
    "Zwei Angebote. Feste Preise. Keine Angebotsphase.",
    "KI-Basiskompetenz",
    "Teilnahmenachweise für jede anwesende Person.",
    "Einseitiges Kompetenzkonzept für Ihre Unterlagen.",
    "Bestandsaufnahme Ihrer real genutzten Werkzeuge",
    "3 Stunden · bis 25 Personen · vor Ort oder online",
    "2.400 €",
    "KI-Familienabend",
    "Kinder von 10 bis 18 Jahren",
    "Jede Familie bekommt den KI-Familien-Ratgeber auf Deutsch.",
    "Altersgerechte System-Prompts für 8, 12 und 16 Jahre.",
    "Teen Career Explorer",
    "ohne persönliche Daten der Kinder einzugeben",
    "90 Minuten · online · unbegrenzte Teilnehmerzahl",
    "1.400 €",
    "Beides in einer Woche",
    "3.500 €",
    "Gespräch buchen",
    "E-Mail senden",
  ]);
  assert.equal(fortbildenOffers.match(/>zzgl\. USt\.</g)?.length, 3);

  for (const offerSection of [educateOffers, fortbildenOffers]) {
    assert.match(
      offerSection,
      /href="https:\/\/calendar\.app\.google\/ANb76KDuvg4J7LS28"/,
    );
    assert.match(
      offerSection,
      /href="mailto:Elias\.Kouloures@gmail\.com"/,
    );
  }

  assertIncludesAll(educate, [
    "AI literacy training for up to 25 people for €2,400 plus VAT.",
    '"name":"AI Literacy"',
    '"name":"AI Family Evening"',
    '"price":"2400","priceCurrency":"EUR"',
    '"price":"1400","priceCurrency":"EUR"',
  ]);
  assertIncludesAll(fortbilden, [
    "KI-Basisschulung für bis zu 25 Personen für 2.400 € zzgl. USt.",
    '"name":"KI-Basiskompetenz"',
    '"name":"KI-Familienabend"',
    '"price":"2400","priceCurrency":"EUR"',
    '"price":"1400","priceCurrency":"EUR"',
  ]);
  for (const html of [educate, fortbilden]) {
    assert.equal(html.match(/"priceCurrency":"EUR"/g)?.length, 3);
    assert.equal(html.match(/"valueAddedTaxIncluded":false/g)?.length, 3);
    assert.match(html, /"price":"3500"/);
    assert.doesNotMatch(html, /107-(?:page|seitigen)|nobody else offers|den sonst niemand anbietet|best-efforts obligation|Bemühenspflicht|week after you say yes|Woche nach Ihrer Zusage/);
  }

  const css = await readFile(
    new URL("../app/components/FixedPriceOffers.module.css", import.meta.url),
    "utf8",
  );
  assert.match(
    css,
    /\.offerGrid\s*\{[^}]*grid-template-columns: repeat\(2, minmax\(0, 1fr\)\);/s,
  );
  assert.match(
    css,
    /@media \(max-width: 760px\)[\s\S]*?\.offerGrid\s*\{[^}]*grid-template-columns: 1fr;/,
  );
  assert.match(
    css,
    /\.offerCard \.price,\s*\.bundlePrice strong\s*\{[^}]*color: var\(--teal\);[^}]*font-size: clamp\(2rem, 3vw, 3\.5rem\);/s,
  );
});

test("preserves both unlisted Anthropic reports on their original www paths", async () => {
  const [workerSource, proxySource, briefRoute, fieldTestRoute] =
    await Promise.all([
      readFile(new URL("../worker/index.ts", import.meta.url), "utf8"),
      readFile(
        new URL("../app/preserved-anthropic-report.ts", import.meta.url),
        "utf8",
      ),
      readFile(
        new URL("../app/anthropic-dach-brief/route.ts", import.meta.url),
        "utf8",
      ),
      readFile(
        new URL("../app/anthropic-dach/route.ts", import.meta.url),
        "utf8",
      ),
    ]);

  assert.match(workerSource, /preservedWixPaths/);
  assert.match(workerSource, /"\/anthropic-dach"/);
  assert.match(workerSource, /"\/anthropic-dach-brief"/);
  assert.match(proxySource, /3be268_51e7b42a1fa5217a4f72a5aebb8134e0/);
  assert.match(proxySource, /3be268_8dc4dcc67aeda4ec772bf62a66179d07/);
  assert.match(briefRoute, /preservedAnthropicReport\("brief"\)/);
  assert.match(fieldTestRoute, /preservedAnthropicReport\("fieldTest"\)/);
});

test("uses optimized desktop and mobile visual assets", async () => {
  const css = await readFile(
    new URL("../app/globals.css", import.meta.url),
    "utf8",
  );
  const data = await readFile(
    new URL("../app/site-data.ts", import.meta.url),
    "utf8",
  );

  assert.doesNotMatch(css, /Background_Image_[^")]+\.png/);
  assert.doesNotMatch(data, /Background_Image_[^"]+\.png/);
  assert.match(css, /Background_Image_[^")]+_mobile\.jpg/);
  assert.match(data, /Background_Image_[^"]+\.jpg/);

  const desktop = await stat(
    new URL(
      "../public/images/EliasKouloures-Com_Background_Image_Person_in_Command_Center.jpg",
      import.meta.url,
    ),
  );
  const mobile = await stat(
    new URL(
      "../public/images/EliasKouloures-Com_Background_Image_Person_in_Command_Center_mobile.jpg",
      import.meta.url,
    ),
  );
  assert.ok(desktop.size < 700_000);
  assert.ok(mobile.size < 220_000);

  const socialPreview = await stat(
    new URL("../public/og.jpg", import.meta.url),
  );
  assert.ok(socialPreview.size < 400_000);
  assert.match(data, /url: "\/og\.jpg\?v=[\d-]+"/);
});

test("keeps English and German entry offers, case links and retrieval text in sync", async () => {
  for (const [solve, work, train, lang] of [
    ["solve", "work", "educate", "en"],
    ["loesen", "projekte", "fortbilden", "de"],
  ]) {
    const read = async (slug) => (await render("/" + slug)).text();
    const [diagnosis, portfolio, prices, solveMd, workMd, trainMd] =
      await Promise.all([solve, work, train, solve + ".md", work + ".md", train + ".md"].map(read));

    assertIncludesAll(diagnosis, ['href="#flagship"', 'id="decision-brief"']);
    const opening = lang === "en"
      ? ["Which enquiries slip through", "I connect the inbox", "I find your bottleneck, build the fix and train your team.", "review or a call", "verified deposit", "From enquiry to booking at ÆVE"]
      : ["Welche Kundenanfragen bleiben liegen?", "Ich verbinde Postfach", "Ich finde Ihren Engpass, baue die Lösung und schule Ihr Team.", "Prüfung oder zum Rückruf", "belegter Anzahlung", "Von der Anfrage zur Buchung bei ÆVE"];
    for (const surface of [diagnosis.split('class="service-hero ')[1].split("</section>")[0], solveMd.split("## ")[0]]) {
      assertIncludesAll(surface, [...opening, `/${work}/#galapagos`]);
    }
    assert.ok(portfolio.includes(`href="/?lang=${lang}#brief"`));
    for (const id of ["galapagos", "360x", "samsung", "berlin-hospitality", "cobi"]) {
      assert.ok(diagnosis.includes(`href="/${work}/#${id}"`));
      assert.ok(portfolio.includes(`id="${id}"`));
      assert.ok(solveMd.includes(`/${work}/#${id}`));
    }
    const summaries = lang === "en"
      ? [
          "Marketing generates enquiries. What happens next?",
          "proof of ownership",
          "Our team built a working prototype in eight days",
          "€13,000 in monthly fixed costs",
          "450+ press articles",
        ]
      : [
          "Das Marketing bringt Anfragen. Was passiert danach?",
          "Eigentumsnachweis",
          "Unser Team entwickelte in acht Tagen einen funktionierenden Prototyp",
          "13.000 Euro Fixkosten",
          "450 Presseartikel",
        ];
    for (const surface of [diagnosis, solveMd]) assertIncludesAll(surface, summaries);
    const galapagos = portfolio.split('id="galapagos"')[1].split("</article>")[0];
    assertIncludesAll(galapagos, [
      "ÆVE · Fractional CMO",
      "<span>SOLVE</span><span>CREATE</span>",
    ]);
    for (const surface of [galapagos, workMd]) {
      assertIncludesAll(surface, lang === "en"
        ? ["Internal records", "25 of 58", "4 timed", "mail server", "30–40 seconds", "human response"]
        : ["Interne Daten", "25 von 58", "4 gemessenen", "Mailserver", "30–40 Sekunden", "persönlichen Antwort"]);
      assert.doesNotMatch(surface, /12[.,]5 (days|Tage)|day and night|Tag und Nacht/);
    }
    assertIncludesAll(workMd, ["ÆVE · Fractional CMO", "SOLVE / CREATE"]);
    const collection = [...portfolio.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs)]
      .map((match) => JSON.parse(match[1]))
      .find((schema) => schema["@type"] === "CollectionPage");
    const project = collection.mainEntity.itemListElement[3];
    assert.equal(project.url, `https://eliaskouloures.com/${work}/#galapagos`);
    assert.ok(workMd.includes(`## ${project.name}`));
    assert.ok(galapagos.includes(project.description) && workMd.includes(project.description));

    assert.equal(collection.mainEntity.itemListElement.length, 16);
    for (const [position, id, en, de] of [
      [1, "cobi", "450+ press articles", "450+ Presseartikel"],
      [2, "samsung", "7,200 target stores", "7.200 Zielstandorte"],
      [3, "eon", "Pilot first estimated at €50,000", "Pilot zunächst auf 50.000 € geschätzt"],
      [5, "360x", "2 application paths", "2 Anmeldewege"],
      [6, "waldorf-future-lab", "4 AI assistants", "4 KI-Assistenten"],
      [7, "hazumfefer", "12 sales assets", "12 Vertriebsmedien"],
      [8, "berlin-hospitality", "20,000 subscribers", "20.000 Abonnenten"],
      [9, "eu-transform", "20 emerging skills", "20 Zukunftskompetenzen"],
      [10, "asu-max-planck", "24-slide pilot proposal", "24-seitiger Pilotvorschlag"],
      [11, "laisterdam", "8-week pilot design", "8 Wochen Pilotdauer geplant"],
      [12, "beat-em-hub", "Games Ground keynote invitation", "Einladung als Games-Ground-Keynote-Speaker"],
      [14, "datev", "8 practical exercises", "8 Praxisübungen"],
      [15, "universal-pictures", "20 German title options", "20 deutsche Titelvorschläge"],
      [16, "impeller-studios", "14 launch concepts", "14 Kampagnenideen"],
    ]) {
      const item = collection.mainEntity.itemListElement[position - 1];
      assert.equal(item.position, position);
      assert.equal(item.url, `https://eliaskouloures.com/${work}/#${id}`);
      assertIncludesAll(portfolio, [`href="#${id}"`, `id="${id}"`]);
      const card = portfolio.split(`id="${id}"`)[1].split("</article>")[0];
      const proof = lang === "en" ? en : de;
      assert.ok(item.description, `Missing ${lang} result for ${id}`);
      assertIncludesAll(card, [item.description, proof]);
      assertIncludesAll(workMd, [`## ${item.name}`, item.description, proof]);
    }
    for (const surface of [portfolio, workMd]) {
      assert.doesNotMatch(surface, /€9M VC round|9 Mio\. € VC-Runde|End2End [Cc]ompliance|30-page keynote|30-seitige Keynote|capital commitments|invited to return|8,000 visitors|8\.000 Besucher/);
    }
    const review = collection.mainEntity.itemListElement[12];
    const label = lang === "en" ? "Confidential acquisition" : "Vertrauliche Firmenübernahme";
    const headline = lang === "en"
      ? "Almost €1 million at stake. A year to decide."
      : "Fast 1 Mio. € standen auf dem Spiel. Ein Jahr gewonnen.";
    assert.equal(review.position, 13);
    assert.equal(review.url, `https://eliaskouloures.com/${work}/#acquisition-review`);
    assert.equal(review.name, `${label}: ${headline}`);
    assert.ok(review.description.includes(lang === "en" ? "agreed better terms in principle" : "verständigten sich grundsätzlich"));
    assertIncludesAll(portfolio, ['href="#acquisition-review"', 'id="acquisition-review"']);
    const article = portfolio.split('id="acquisition-review"')[1].split("</article>")[0];
    const highlights = lang === "en"
      ? ["5 analytical rounds in 25 days", "Up to 20,000 simulated futures per option¹", "Follow-on mandate from both sides", "¹ Final Monte Carlo model."]
      : ["5 Analyserunden in 25 Tagen", "Bis zu 20.000 simulierte Zukünfte je Variante¹", "Folgeauftrag von beiden Seiten", "¹ Finales Monte-Carlo-Modell."];
    assertIncludesAll(article, [label, headline, "SOLVE", review.description, ...highlights]);
    assertIncludesAll(workMd, [`## ${review.name}`, review.description, ...highlights]);

    for (const surface of [diagnosis, portfolio, solveMd, workMd]) {
      assertIncludesAll(surface, ["ÆVE", "Pipedrive", "Lexware", "Fractional CMO", lang === "en" ? "$401,666" : "401.666"]);
      assert.doesNotMatch(surface, /16-week|16-wöchig|16 Wochen|Investor acquisition target reached|Akquiseziel erreicht/);
      assert.doesNotMatch(surface, /19 [Mm]inut|98 ?% (?:accuracy|Genauigkeit)|150 (?:emails|E-Mails)|€0[.,]50|0,50 €/);
    }
    assert.match(solveMd, lang === "en" ? /PAID DIAGNOSIS/ : /KOSTENPFLICHTIGE ANALYSE/);
    const hero = prices.split('class="proof-band"')[0];
    assertIncludesAll(hero, ['href="#fixed-price-offers"', 'href="#ai-literacy"', 'href="#family-evening"']);
    for (const id of ["ai-literacy", "family-evening", "training-bundle"]) {
      assert.ok(prices.includes(`id="${id}"`));
    }
    const mail = [...prices.matchAll(/href="(mailto:[^"]+\?subject=[^"]+)"/g)];
    assert.equal(mail.length, 3);
    for (const [, href] of mail) {
      const { searchParams } = new URL(href.replaceAll("&amp;", "&"));
      assert.match(searchParams.get("subject"), lang === "en" ? /^Enquiry – / : /^Anfrage – /);
      assert.match(searchParams.get("body"), lang === "en" ? /Audience:.*Preferred date:.*Format:/s : /Zielgruppe:.*Wunschtermin:.*Format:/s);
    }
    for (const surface of [prices, trainMd]) {
      assertIncludesAll(surface, lang === "en"
        ? ["€2,400", "€1,400", "€3,500", "plus VAT", "libraries", "guidebook in German"]
        : ["2.400 €", "1.400 €", "3.500 €", "zzgl. USt.", "Bibliotheken", "Ratgeber auf Deutsch"]);
    }
  }
});

test("links the new projects in both languages and keeps proposals distinct from published work", async () => {
  for (const [work, profile, solve, train, create] of [
    ["work", "profile", "solve", "educate", "create"],
    ["projekte", "profil", "loesen", "fortbilden", "entwickeln"],
  ]) {
    const de = work === "projekte";
    const html = await (await render("/" + work)).text();
    const md = await (await request("/" + work + ".md", "text/markdown")).text();
    const newCases = [
      [14, "datev", "DATEV", [solve, train], de ? "sechsstündigen Workshop" : "six-hour workshop"],
      [15, "universal-pictures", "Universal Pictures", [train, create], de ? "Masterclass zum Prompt Engineering" : "prompt engineering masterclass"],
      [16, "impeller-studios", "Impeller Studios", [solve, create], "In The Black"],
    ];
    for (const [number, id, label, services, fact] of newCases) {
      const card = html.split(`id="${id}"`)[1].split("</article>")[0];
      assertIncludesAll(card.replaceAll("<!-- -->", ""), [`${number} · ${label}`, fact]);
      assertIncludesAll(md, [`## ${label}:`, fact]);
      if (id === "impeller-studios") {
        assert.match(card, /Jack Mamais/);
        assert.ok(html.includes(`class="testimonial-project" lang="${de ? "de" : "en"}" href="/${work}/#impeller-studios"`));
      }
      for (const slug of [profile, ...services]) {
        const path = `/${work}/#${id}`;
        const page = await (await render("/" + slug)).text();
        const text = await (await request("/" + slug + ".md", "text/markdown")).text();
        assertIncludesAll(page, [`href="${path}"`, label]);
        assertIncludesAll(text, [`[${label}](https://eliaskouloures.com${path})`]);
      }
    }
    for (const text of [html, md]) {
      assertIncludesAll(text, de
        ? ["4 Titel in der engeren Wahl", "8 Werbeideen", "18 Leitfragen", "Steam-Wunschliste"]
        : ["4 titles shortlisted", "8 promotional concepts", "18 briefing questions", "Steam wishlist"]);
    }
  }
});

test("serves localised documents, unique metadata and a sitemap without guessed dates", async () => {
  const sitemap = await (await request("/sitemap.xml", "application/xml")).text();
  const urls = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(([, u]) => new URL(u));
  assert.equal(urls.length, 12);
  assert.doesNotMatch(sitemap, /<lastmod>2026-08-12/);
  const titles = new Set(), descriptions = new Set();
  for (const { pathname } of urls) {
    const resp = await render(pathname.replace(/\/$/, "") || "/");
    const html = await resp.text();
    const german = ["/profil/", "/projekte/", "/loesen/", "/fortbilden/", "/entwickeln/", "/impressum-datenschutz/"].includes(pathname);
    assert.ok(html.includes(`<html lang="${german ? "de" : "en"}"`), pathname);
    const title = html.match(/<title>(.+?)<\/title>/)?.[1];
    const description = html.match(/<meta name="description" content="([^"]+)"/)?.[1];
    assert.ok(title?.endsWith("· Elias Kouloures") && description, pathname);
    if (pathname === "/work/" || pathname === "/projekte/") {
      assert.match(description, german ? /16 Projekte/ : /16 projects/);
      assertIncludesAll(description, ["Samsung", "COBI", "Kickstarter", german ? "KI-Prototyp" : "prototype"]);
    } else {
      assert.doesNotMatch(html, /acquisition-review|Confidential acquisition|Vertrauliche Firmenübernahme/, pathname);
    }
    titles.add(title);
    descriptions.add(description);
  }
  assert.equal(titles.size, 12);
  assert.equal(descriptions.size, 12);
});
