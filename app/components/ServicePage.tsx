import type { CSSProperties } from "react";
import { Link } from "./StaticLink";
import { testimonialIdsByService } from "../authority-data";
import { contact, profile, type ServicePageData } from "../site-data";
import { SiteFooter } from "./SiteFooter";
import { SiteHeader } from "./SiteHeader";
import { TestimonialGrid } from "./TestimonialGrid";
import styles from "./FixedPriceOffers.module.css";
import offers from "./Offers.module.css";

type ServicePageProps = {
  data: ServicePageData;
};

function imageSet(base: string): string {
  return [
    `url("${base}.avif") type("image/avif")`,
    `url("${base}.webp") type("image/webp")`,
    `url("${base}.jpg") type("image/jpeg")`,
  ].join(", ");
}

function backgroundStyle(image: string): CSSProperties {
  const base = image.replace(/\.jpg$/, "");
  const mobileBase = `${base}_mobile`;
  return {
    "--section-image": `url("${base}.jpg")`,
    "--section-mobile-image": `url("${mobileBase}.jpg")`,
    "--section-image-set": `image-set(${imageSet(base)})`,
    "--section-mobile-image-set": `image-set(${imageSet(mobileBase)})`,
  } as CSSProperties;
}

export function ServicePage({ data }: ServicePageProps) {
  const isGerman = data.language === "de";
  const serviceUrl = `https://eliaskouloures.com/${data.slug}/`;

  function offerEnquiry(title: string) {
    const subject = `${isGerman ? "Anfrage" : "Enquiry"} – ${title}`;
    const body = isGerman
      ? "Zielgruppe: \r\nWunschtermin: \r\nFormat: "
      : "Audience: \r\nPreferred date: \r\nFormat: ";
    return (
      <a
        className={`text-link ${offers.enquiry}`}
        data-event="email_click"
        data-event-label={`${data.label} ${title}`}
        href={`mailto:${contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`}
      >
        {isGerman ? `${title} anfragen` : `Enquire about ${title}`}
      </a>
    );
  }

  const spaciousCapabilityHeading = [
    "create",
    "loesen",
    "fortbilden",
    "entwickeln",
  ].includes(data.slug);
  const spaciousWorkHeading = [
    "solve",
    "create",
    "loesen",
    "fortbilden",
    "entwickeln",
  ].includes(data.slug);

  return (
    <main className={`service-page service-${data.slug}`} lang={data.language}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Service",
            "@id": `${serviceUrl}#service`,
            name: data.label,
            description: data.intro,
            url: serviceUrl,
            areaServed: ["Germany", "Austria", "Switzerland", "European Union"],
            availableLanguage: isGerman ? ["de", "en"] : ["en", "de"],
            provider: {
              "@type": "Person",
              "@id": "https://eliaskouloures.com/#elias-kouloures",
              name: "Elias Kouloures",
            },
          }),
        }}
      />
      {data.fixedPriceSection ? (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@graph": [
                ...data.fixedPriceSection.offers,
                data.fixedPriceSection.bundle,
              ].map((offer) => ({
                "@type": "Service",
                "@id": `${serviceUrl}#${offer.id}`,
                url: `${serviceUrl}#${offer.id}`,
                name: offer.title,
                description: "positioning" in offer ? offer.positioning : offer.text,
                provider: {
                  "@type": "Person",
                  "@id": "https://eliaskouloures.com/#elias-kouloures",
                  name: "Elias Kouloures",
                },
                offers: {
                  "@type": "Offer",
                  price: offer.schemaPrice,
                  priceCurrency: "EUR",
                  priceSpecification: {
                    "@type": "UnitPriceSpecification",
                    valueAddedTaxIncluded: false,
                  },
                },
              })),
            }),
          }}
        />
      ) : null}
      <SiteHeader
        language={data.language}
        pairSlug={data.pairSlug}
      />
      <section
        className="service-hero image-section"
        style={backgroundStyle(data.heroImage)}
      >
        <div className={`shell service-hero-content${data.fixedPriceSection ? ` ${offers.trainingHero}` : ""}`}>
          <p className="eyebrow">{data.eyebrow}</p>
          <h1>{data.title}</h1>
          <p className="hero-intro">
            {data.intro}
            {data.openingCase ? <strong>{`${profile.headline[data.language]}.`}</strong> : null}
          </p>
          {data.openingCase ? (
            <div className="hero-case">
              <p>{data.openingCase.text}</p>
              <Link className="text-link" href={data.openingCase.href}>
                {data.openingCase.label} →
              </Link>
            </div>
          ) : null}
          {data.fixedPriceSection ? (
            <div className={offers.prices}>
              {data.fixedPriceSection.offers.map((offer) => (
                <a className="text-link" href={`#${offer.id}`} key={offer.id}>
                  {`${offer.title} · ${offer.price}`}
                </a>
              ))}
              <small>{data.fixedPriceSection.offers[0].tax}</small>
            </div>
          ) : null}
          <div className="hero-actions">
            {data.fixedPriceSection ? (
              <a className="button" href="#fixed-price-offers">
                {isGerman ? "Angebote und Preise ansehen" : "View offers and prices"}
                <span aria-hidden="true">↓</span>
              </a>
            ) : null}
            <a
              className={data.fixedPriceSection ? "button button-secondary" : "button"}
              data-event="book_call_click"
              data-event-label={`${data.label} hero`}
              href={contact.calendar}
              target="_blank"
              rel="noreferrer"
            >
              {isGerman ? "Gespräch buchen" : "Book a call"}
              <span aria-hidden="true">↗</span>
            </a>
            <a
              className="button button-secondary"
              data-event="email_click"
              data-event-label={`${data.label} hero`}
              href={`mailto:${contact.email}`}
            >
              {isGerman ? "E-Mail senden" : "Email me"}
            </a>
          </div>
        </div>
        <a
          className="scroll-cue"
          href={data.flagship ? "#flagship" : "#capabilities"}
          aria-label={isGerman ? "Zum Inhalt" : "Scroll to content"}
        >
          <span />
          {isGerman ? "MEHR" : "EXPLORE"}
        </a>
      </section>

      <section className="proof-band" aria-label="Selected proof points">
        <div className="shell proof-grid">
          {data.proof.map((item) => (
            <div className="proof-item" key={`${item.value}-${item.label}`}>
              <strong>{item.value}</strong>
              <span>{item.label}</span>
            </div>
          ))}
        </div>
      </section>

      {data.flagship ? (
        <section className="flagship-section" id="flagship">
          <div className="shell flagship-grid">
            <div className="flagship-lede">
              <p className="eyebrow">{data.flagship.eyebrow}</p>
              <h2>{data.flagship.title}</h2>
              <p className="flagship-intro">{data.flagship.intro}</p>
              <a
                className="button"
                data-event="book_call_click"
                data-event-label={`${data.label} flagship`}
                href={contact.calendar}
                target="_blank"
                rel="noreferrer"
              >
                {data.flagship.cta}
                <span aria-hidden="true">↗</span>
              </a>
            </div>
            <div className="flagship-signals">
              <h3 className="flagship-signal-heading">
                {data.flagship.signalHeading}
              </h3>
              <ol>
                {data.flagship.signals.map((signal, index) => (
                  <li key={signal.title}>
                    <span aria-hidden="true">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <strong>{signal.title}</strong>
                      <p>{signal.text}</p>
                    </div>
                  </li>
                ))}
              </ol>
              <p className="flagship-response">{data.flagship.response}</p>
            </div>
            {data.entryOffer ? (
              <div id="decision-brief" className={`flagship-lede ${offers.entry}`}>
                <p className="eyebrow">{data.entryOffer.eyebrow}</p>
                <h2>{data.entryOffer.title}</h2>
                <p className="flagship-intro">{data.entryOffer.text}</p>
                <a
                  className="button button-secondary"
                  data-event="email_click"
                  data-event-label={`${data.label} decision brief`}
                  href={`mailto:${contact.email}?subject=${encodeURIComponent(data.entryOffer.cta)}`}
                >
                  {data.entryOffer.cta}
                </a>
              </div>
            ) : null}
          </div>
        </section>
      ) : null}

      <section className="content-section" id="capabilities">
        <div className="shell">
          <div
            className={`section-heading${spaciousCapabilityHeading ? " section-heading-spacious" : ""}`}
          >
            <p className="eyebrow">{data.label}</p>
            <h2>{data.capabilityHeading}</h2>
            <p>{data.capabilityIntro}</p>
          </div>
          <div className="capability-grid">
            {data.capabilities.map((capability) => (
              <article className="capability-card" key={capability.title}>
                <h3>{capability.title}</h3>
                <p>{capability.text}</p>
              </article>
            ))}
            {/* Closes the grid outline when the final row is short. */}
            {Array.from({
              length: (3 - (data.capabilities.length % 3)) % 3,
            }).map((_, index) => (
              <div
                aria-hidden="true"
                className="capability-card capability-card-filler"
                key={`filler-${index}`}
              />
            ))}
          </div>
        </div>
      </section>

      <section
        className="editorial image-section"
        style={backgroundStyle(data.editorialImage)}
      >
        <div className="shell editorial-inner">
          <div className="editorial-copy glass-panel">
            <p className="eyebrow">{data.editorialKicker}</p>
            <h2>{data.editorialTitle}</h2>
            <p>{data.editorialText}</p>
          </div>
        </div>
      </section>

      <section className="content-section work-section">
        <div className="shell">
          <div
            className={`section-heading${spaciousWorkHeading ? " section-heading-spacious" : ""}`}
          >
            <p className="eyebrow">{isGerman ? "AUS DER PRAXIS" : "FROM THE FIELD"}</p>
            <h2>{data.workHeading}</h2>
            <p>{data.workIntro}</p>
          </div>
          <div className="work-grid">
            {data.work.map((item) => (
              <article className="work-card" key={item.title}>
                <h3>{item.situation ?? item.title}</h3>
                <p>{item.text}</p>
                {item.caseId ? (
                  <Link
                    className="text-link"
                    href={`/${isGerman ? "projekte" : "work"}/#${item.caseId}`}
                  >
                    {isGerman ? "Fallstudie" : "Case study"} · {item.title} →
                  </Link>
                ) : null}
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="content-section testimonial-section">
        <div className="shell">
          <div className="section-heading compact section-heading-full">
            <p className="eyebrow">
              {isGerman ? "ÖFFENTLICHE EMPFEHLUNGEN" : "PUBLIC RECOMMENDATIONS"}
            </p>
            <h2>
              {isGerman
                ? "Vertrauen entsteht durch Arbeit, die andere loben."
                : "Trust is earned through work others praise."}
            </h2>
          </div>
          <TestimonialGrid
            ids={testimonialIdsByService[data.slug]}
            language={data.language}
          />
        </div>
      </section>

      <section className="engagement-section">
        <div className="shell">
          <div
            className={`section-heading compact${data.slug === "create" ? "" : " section-heading-full"}`}
          >
            <p className="eyebrow">{isGerman ? "ZUSAMMENARBEIT" : "ENGAGEMENT"}</p>
            <h2>
              {data.slug === "solve" ? (
                <>
                  Three proven approaches.
                  <br className="desktop-line-break" /> Infinitely many more
                  available.
                </>
              ) : (
                data.engagementHeading
              )}
            </h2>
            {data.engagementIntro ? <p>{data.engagementIntro}</p> : null}
          </div>
          <div className="engagement-list">
            {data.engagements.map((item) => (
              <article key={item.title}>
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </div>
                <strong>{item.timing}</strong>
              </article>
            ))}
          </div>
        </div>
      </section>

      {data.fixedPriceSection ? (
        <section
          aria-labelledby="fixed-price-offers-heading"
          className={`engagement-section ${styles.section}`}
          id="fixed-price-offers"
        >
          <div className="shell">
            <div className="section-heading section-heading-full">
              <p className="eyebrow">{data.fixedPriceSection.eyebrow}</p>
              <h2 id="fixed-price-offers-heading">
                {data.fixedPriceSection.title}
              </h2>
              <p>{data.fixedPriceSection.intro}</p>
            </div>
            <div className={`engagement-list ${styles.offerGrid}`}>
              {data.fixedPriceSection.offers.map((offer) => (
                <article className={styles.offerCard} id={offer.id} key={offer.id}>
                  <div>
                    <h3>{offer.title}</h3>
                    <p className={styles.positioning}>{offer.positioning}</p>
                    <ul className={styles.bullets}>
                      {offer.bullets.map((bullet) => (
                        <li key={bullet}>{bullet}</li>
                      ))}
                    </ul>
                  </div>
                  <div className={styles.offerFooter}>
                    <p className={styles.duration}>{offer.duration}</p>
                    <p className={styles.price}>{offer.price}</p>
                    <small className={styles.tax}>{offer.tax}</small>
                    {offerEnquiry(offer.title)}
                  </div>
                </article>
              ))}
            </div>
            <div className={`engagement-list ${styles.bundleList}`}>
              <article className={styles.bundle} id={data.fixedPriceSection.bundle.id}>
                <div>
                  <h3>{data.fixedPriceSection.bundle.title}</h3>
                  <p>{data.fixedPriceSection.bundle.text}</p>
                  {offerEnquiry(data.fixedPriceSection.bundle.title)}
                </div>
                <div className={styles.bundlePrice}>
                  <strong>{data.fixedPriceSection.bundle.price}</strong>
                  <small>{data.fixedPriceSection.bundle.tax}</small>
                </div>
              </article>
            </div>
            <p className={styles.honesty}>{data.fixedPriceSection.honesty}</p>
            <div className={`hero-actions ${styles.actions}`}>
              <a
                className="button"
                data-event="book_call_click"
                data-event-label={`${data.label} fixed-price offers`}
                href={contact.calendar}
                target="_blank"
                rel="noreferrer"
              >
                {isGerman ? "Gespräch buchen" : "Book a call"}
                <span aria-hidden="true">↗</span>
              </a>
              <a
                className="button button-secondary"
                data-event="email_click"
                data-event-label={`${data.label} fixed-price offers`}
                href={`mailto:${contact.email}`}
              >
                {isGerman ? "E-Mail senden" : "Email me"}
              </a>
            </div>
          </div>
        </section>
      ) : null}

      <section
        className="playlist-thumbnail-section"
        aria-label={
          isGerman
            ? `${data.label} YouTube-Playlist`
            : `${data.label} YouTube playlist`
        }
      >
        <div className="shell">
          <a
            className="playlist-thumbnail-link"
            data-event="youtube_playlist_click"
            data-event-label={`${data.label} playlist`}
            href={`https://www.youtube.com/playlist?list=${data.playlistId}`}
            target="_blank"
            rel="noreferrer"
            aria-label={
              isGerman
                ? `${data.label} YouTube-Playlist in einem neuen Fenster öffnen`
                : `Open the ${data.label} YouTube playlist in a new window`
            }
          >
            {/* Preserve the supplied artwork exactly, without optimizer resizing or cropping. */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={data.playlistThumbnail}
              alt={
                isGerman
                  ? `${data.label} YouTube-Playlist`
                  : `${data.label} YouTube playlist`
              }
              width="2752"
              height="1536"
            />
          </a>
        </div>
      </section>

      <section className="closing-section image-section">
        <div className="shell closing-inner">
          <p className="eyebrow">{isGerman ? "NÄCHSTER SCHRITT" : "NEXT STEP"}</p>
          <h2>{data.closingTitle}</h2>
          <p>{data.closingText}</p>
          <p>
            <strong>
              {isGerman
                ? "30-minütiges Kennenlerngespräch per Video"
                : "30-minute introductory video call"}
            </strong>
            <br />
            {isGerman
              ? "Wir besprechen Ihre Herausforderung, Ihr Ziel und Ihren Zeitrahmen. Anschließend klären wir, ob und wie ich Sie unterstützen kann."
              : "We discuss your challenge, desired outcome and deadline, then establish whether and how I can help."}
          </p>
          <div className="hero-actions">
            <a
              className="button"
              data-event="book_call_click"
              data-event-label={`${data.label} closing`}
              href={contact.calendar}
              target="_blank"
              rel="noreferrer"
            >
              {isGerman ? "Gespräch buchen" : "Book a call"}
              <span aria-hidden="true">↗</span>
            </a>
            <a
              className="button"
              data-event="email_click"
              data-event-label={`${data.label} closing`}
              href={`mailto:${contact.email}`}
            >
              {isGerman ? "E-Mail senden" : "Email me"}
            </a>
          </div>
          <Link className="back-home" href="/">
            ← {isGerman ? "Zur Übersicht" : "Back to overview"}
          </Link>
        </div>
      </section>

      <SiteFooter language={data.language} />
    </main>
  );
}
