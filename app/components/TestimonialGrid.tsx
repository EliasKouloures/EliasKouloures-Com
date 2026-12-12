import { contact, type Language } from "../site-data";
import { caseLabel, clientReferences, getTestimonials } from "../authority-data";

type TestimonialGridProps = {
  ids: string[];
  language: Language;
};

export function TestimonialProject({ id, language }: { id: string; language: Language }) {
  const project = clientReferences.find((item) => item.id === id);
  if (!project) return null;
  const german = language === "de";
  return (
    <a className="testimonial-project" lang={language} href={`/${german ? "projekte" : "work"}/#${id}`}>
      {german ? "Fallstudie" : "Case study"} · {caseLabel(project, language)} →
    </a>
  );
}

export function TestimonialGrid({ ids, language }: TestimonialGridProps) {
  const items = getTestimonials(ids);
  const isGerman = language === "de";
  const sourceUrl = `${contact.linkedin}/details/recommendations/`;

  return (
    <div className="testimonial-grid">
      {items.map((item) => (
        <figure className="testimonial-card" key={item.id}>
          <blockquote>“{item.quote[language]}”</blockquote>
          <figcaption>
            <strong>{item.author}</strong>
            <span>{item.role}</span>
            {item.caseId && <TestimonialProject id={item.caseId} language={language} />}
            <a href={sourceUrl} target="_blank" rel="noreferrer">
              {isGerman
                ? "Öffentliche LinkedIn-Empfehlung"
                : "Public LinkedIn recommendation"}{" "}
              ↗
            </a>
          </figcaption>
        </figure>
      ))}
    </div>
  );
}
