import type { Metadata } from "next";
import { Link } from "./components/StaticLink";
import styles from "./page.module.css";
import { BriefForm } from "./components/BriefForm";
import { SiteFooter } from "./components/SiteFooter";
import { SiteHeader } from "./components/SiteHeader";
import { getTestimonials } from "./authority-data";
import { ProjectLinks } from "./components/ProjectLinks";
import { TestimonialProject } from "./components/TestimonialGrid";
import { contact, landingStacks, landingTestimonials } from "./site-data";

export const metadata: Metadata = {
  title: "AI Consulting, Training & Creative Technology",
  description:
    "Berlin-based AI consultant Elias Kouloures helps organisations resolve business bottlenecks, train teams and produce creative work in German and English.",
  alternates: {
    canonical: "/",
  },
};

export default function Home() {
  return (
    <main className="landing-page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebSite",
            "@id": "https://eliaskouloures.com/#website",
            url: "https://eliaskouloures.com",
            name: "Elias Kouloures",
            description:
              "Applied AI architecture, executive advisory, AI enablement and creative technology.",
            inLanguage: ["en", "de"],
            publisher: {
              "@id": "https://eliaskouloures.com/#elias-kouloures",
            },
          }),
        }}
      />
      <div className="landing-backdrop" aria-hidden="true" />
      <SiteHeader germanAnchor />
      <section className="landing-content">
        <div className="shell">
          <div className="landing-heading">
            <p className="eyebrow">SENIOR ADVISOR · GROWTH · INNOVATION · AI</p>
            <h1>How may I help you?</h1>
          </div>

          {landingStacks.map((stack) => (
            <div
              className="landing-stack"
              id={stack.lang === "de" ? "deutsch" : undefined}
              key={stack.langLabel}
            >
              {stack.heading ? (
                <div className="landing-stack-head">
                  <h2 lang={stack.lang}>{stack.heading}</h2>
                </div>
              ) : null}
              <div className="service-card-grid">
                {stack.cards.map((card) => (
                  <Link
                    className="landing-card"
                    data-event="service_open"
                    data-event-label={`${card.label} · Landing`}
                    href={`/${card.slug}/`}
                    key={card.slug}
                    lang={stack.lang}
                  >
                    <span className="card-arrow" aria-hidden="true">
                      ↗
                    </span>
                    <p className="card-rail" aria-hidden="true">
                      {card.index}
                      <span />
                      {card.lang}
                    </p>
                    {stack.heading ? <h3>{card.label}</h3> : <h2>{card.label}</h2>}
                    <p>{card.text}</p>
                  </Link>
                ))}
                <a
                  className={styles.priceLink}
                  lang={stack.lang}
                  href={stack.lang === "de"
                    ? "/fortbilden/#fixed-price-offers"
                    : "/educate/#fixed-price-offers"}
                >
                  {stack.lang === "de" ? "Festpreise ansehen" : "View fixed prices"}
                  <span aria-hidden="true"> ↗</span>
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="landing-authority">
        <div className="shell">
          <div className="landing-authority-grid">
            <div>
              <p className="eyebrow">
                APPLIED AI ARCHITECT · EXECUTIVE ADVISOR
              </p>
              <h2>
                From ambiguity to deployed systems, adopted capability and
                market clarity.
              </h2>
            </div>
            <div className="landing-authority-copy">
              <p>
                Berlin-based and native in German and English. I combine
                first-principles systems thinking with AI, business, strategy,
                communication and creativity—built for DACH and EU realities.
              </p>
              <div className="authority-links">
                <Link href="/profile/">
                  Profile <span aria-hidden="true">↗</span>
                </Link>
                <Link href="/work/">
                  Selected work <span aria-hidden="true">↗</span>
                </Link>
                <Link href="/profil/" lang="de">
                  Profil <span aria-hidden="true">↗</span>
                </Link>
                <Link href="/projekte/" lang="de">
                  Projekte <span aria-hidden="true">↗</span>
                </Link>
              </div>
            </div>
          </div>

          <div className="landing-proof-grid">
            <div><strong>350+</strong><span>engagements</span></div>
            <div><strong>150+</strong><span>European brands</span></div>
            <div><strong>200+</strong><span>keynotes &amp; workshops</span></div>
            <div><strong>24</strong><span>international awards</span></div>
          </div>

          <nav className="project-languages" aria-label="Project language · Projektsprache">
            <a href="#projects-en" id="projects-en" lang="en">Projects in English</a>
            <a href="#projects-de" id="projects-de" lang="de">Projekte auf Deutsch</a>
          </nav>
          <div className="project-overview" lang="en">
            <ProjectLinks language="en" />
            <p className="landing-context-note">
              Engagements took place directly, through agency partners, or within
              consortia and events depending on context. Some engagements appear
              under altered names for confidentiality.
            </p>
          </div>
          <div className="project-overview" lang="de">
            <ProjectLinks language="de" />
            <p className="landing-context-note">
              Die Zusammenarbeit erfolgte direkt, über Agenturen, in Konsortien
              oder bei Veranstaltungen. Einige Namen sind aus Gründen der
              Vertraulichkeit geändert.
            </p>
          </div>
        </div>
      </section>

      <section className="landing-quote-section" aria-label="Public recommendations">
        <div className="shell">
          <p className="eyebrow">
            PUBLIC RECOMMENDATIONS · ÖFFENTLICHE EMPFEHLUNGEN
          </p>
          <div className="landing-quote-grid">
            {(["en", "de"] as const).flatMap((lang) =>
              getTestimonials([...landingTestimonials[lang]]).map((item) => (
                <figure className="landing-quote" key={`${lang}-${item.id}`}>
                  <blockquote lang={lang}>“{item.quote[lang]}”</blockquote>
                  <figcaption>
                    <strong>{item.author}</strong>
                    <span>{item.role}</span>
                    {item.caseId && <TestimonialProject id={item.caseId} language={lang} />}
                  </figcaption>
                </figure>
              )),
            )}
          </div>
          <p className="landing-quote-note">
            <a
              href={`${contact.linkedin}/details/recommendations/`}
              target="_blank"
              rel="noreferrer"
              aria-label="Public LinkedIn recommendations · Öffentliche LinkedIn-Empfehlungen – opens in a new window · öffnet in neuem Fenster"
            >
              Public LinkedIn recommendations · Öffentliche LinkedIn-Empfehlungen
              <span aria-hidden="true">↗</span>
            </a>
          </p>
        </div>
      </section>

      <section className="brief-section" id="brief">
        <div className="shell brief-section-grid">
          <div>
            <p className="eyebrow">BRIEF ME · PROJEKT ANFRAGEN</p>
            <h2>What needs to become possible?</h2>
            <p className="brief-subhead" lang="de">
              Was soll möglich werden?
            </p>
            <p>
              Tell me what you need, then send the prepared message in your email app.
            </p>
            <p className="brief-note-de" lang="de">
              Beschreiben Sie Ihr Anliegen und senden Sie die vorbereitete Nachricht in Ihrem E-Mail-Programm ab.
            </p>
          </div>
          <BriefForm />
          <aside className={styles.call}>
            <p>
              <strong>30-minute introductory video call</strong>
              We discuss your challenge, desired outcome and deadline, then establish whether and how I can help.
            </p>
            <p lang="de">
              <strong>30-minütiges Kennenlerngespräch per Video</strong>
              Wir besprechen Ihre Herausforderung, Ihr Ziel und Ihren Zeitrahmen. Anschließend klären wir, ob und wie ich Sie unterstützen kann.
            </p>
            <a className="button button-secondary" href={contact.calendar}
              target="_blank" rel="noreferrer" data-event="book_call_click" data-event-label="Brief">
              Book a call · Termin buchen
            </a>
          </aside>
        </div>
      </section>
      <SiteFooter />
    </main>
  );
}
