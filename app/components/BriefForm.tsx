"use client";

import { useRef, useState, useSyncExternalStore, type FormEvent } from "react";
import { contact } from "../site-data";

declare global {
  interface Window {
    plausible?: (
      event: string,
      options?: { props?: Record<string, string> },
    ) => void;
  }
}

type FormLanguage = "en" | "de";

const copy = {
  en: {
    toggleLabel: "Form language",
    name: "Name",
    email: "Work email",
    organisation: "Organisation",
    challenge: "Challenge or desired outcome",
    timing: "Timing",
    timingPlaceholder: "Now, this quarter, exploring",
    optional: "optional",
    submit: "Prepare email",
    subject: "Project brief",
    language: "Preferred language: English",
    to: "To",
    subjectLabel: "Subject",
    note: "Opens your email app with a prepared message. No form data is stored on this website.",
    fallbackHeading: "Your email is ready.",
    fallbackBody: "Please send it from your email app. If no window opened, copy the message below and send it manually.",
    manualCopy: "Copy the selected message manually.",
    copy: "Copy message",
    copied: "Copied",
    preparedLabel: "Prepared message",
  },
  de: {
    toggleLabel: "Formularsprache",
    name: "Name",
    email: "Geschäftliche E-Mail",
    organisation: "Organisation",
    challenge: "Herausforderung oder Ziel",
    timing: "Zeitrahmen",
    timingPlaceholder: "Jetzt, dieses Quartal, Orientierung",
    optional: "optional",
    submit: "E-Mail vorbereiten",
    subject: "Projektanfrage",
    language: "Bevorzugte Sprache: Deutsch",
    to: "An",
    subjectLabel: "Betreff",
    note: "Öffnet Ihr E-Mail-Programm mit einer vorbereiteten Nachricht. Diese Website speichert keine Formulardaten.",
    fallbackHeading: "Ihre E-Mail ist vorbereitet.",
    fallbackBody: "Bitte senden Sie sie in Ihrem E-Mail-Programm ab. Falls sich kein Fenster geöffnet hat, kopieren Sie die Nachricht unten und versenden Sie sie manuell.",
    manualCopy: "Kopieren Sie die markierte Nachricht manuell.",
    copy: "Nachricht kopieren",
    copied: "Kopiert",
    preparedLabel: "Vorbereitete Nachricht",
  },
} as const;

const noopSubscribe = () => () => {};
function readFormLanguage(): FormLanguage {
  const language = new URLSearchParams(window.location.search).get("lang");
  if (language === "de" || language === "en") return language;
  return navigator.language.toLowerCase().startsWith("de") ? "de" : "en";
}

export function BriefForm() {
  const preferred = useSyncExternalStore(noopSubscribe, readFormLanguage, () => null);
  const [chosen, setChosen] = useState<FormLanguage | null>(null);
  const [prepared, setPrepared] = useState<string | null>(null);
  const [copyState, setCopyState] = useState<"idle" | "copied" | "manual">("idle");
  const message = useRef<HTMLTextAreaElement>(null);

  // With no handler a native GET would put the brief in the page URL.
  if (!preferred) {
    return (
      <div className="brief-form">
        <p>Send your project brief by email.</p>
        <p lang="de">Schicken Sie Ihre Projektanfrage per E-Mail.</p>
        <a className="text-link" href={`mailto:${contact.email}`}>{contact.email}</a>
      </div>
    );
  }

  const language = chosen ?? preferred;
  const t = copy[language];

  function prepareBrief(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const bodyText = [
      t.language,
      `${t.name}: ${form.get("name")}`,
      `${t.email}: ${form.get("email")}`,
      `${t.organisation}: ${form.get("organisation")}`,
      `${t.timing}: ${form.get("timing")}`,
      "",
      `${t.challenge}:`,
      form.get("challenge"),
    ].join("\n");

    setCopyState("idle");
    setPrepared(
      [`${t.to}: ${contact.email}`, `${t.subjectLabel}: ${t.subject}`, "", bodyText].join("\n"),
    );

    const subject = encodeURIComponent(t.subject);
    const body = encodeURIComponent(bodyText);

    window.location.href = `mailto:${contact.email}?subject=${subject}&body=${body}`;
    window.plausible?.("brief_prepared", { props: { language } });
  }

  async function copyPrepared() {
    if (!prepared) return;
    try {
      await navigator.clipboard.writeText(prepared);
      setCopyState("copied");
    } catch {
      message.current?.select();
      setCopyState("manual");
    }
  }

  return (
    <form
      className="brief-form"
      lang={language}
      onChange={() => setPrepared(null)}
      onSubmit={prepareBrief}
    >
      <div
        aria-label={t.toggleLabel}
        className="brief-lang-toggle"
        role="group"
      >
        {(["en", "de"] as const).map((code) => (
          <button
            aria-pressed={language === code}
            className="brief-lang-option"
            key={code}
            onClick={() => {
              if (language !== code) setPrepared(null);
              setChosen(code);
            }}
            type="button"
          >
            {code === "en" ? "EN" : "DE"}
          </button>
        ))}
      </div>
      <div className="brief-form-grid">
        <label>
          <span>{t.name}</span>
          <input autoComplete="name" name="name" required />
        </label>
        <label>
          <span>{t.email}</span>
          <input autoComplete="email" name="email" required type="email" />
        </label>
        <label className="brief-form-wide">
          <span>
            {t.organisation}{" "}
            <em className="brief-optional">({t.optional})</em>
          </span>
          <input autoComplete="organization" name="organisation" />
        </label>
        <label className="brief-form-wide">
          <span>{t.challenge}</span>
          <textarea name="challenge" required rows={5} />
        </label>
        <label className="brief-form-wide">
          <span>
            {t.timing} <em className="brief-optional">({t.optional})</em>
          </span>
          <input name="timing" placeholder={t.timingPlaceholder} />
        </label>
      </div>
      <div className="brief-form-actions">
        <button className="button" type="submit">
          {t.submit} <span aria-hidden="true">↗</span>
        </button>
        <p>{t.note}</p>
      </div>
      {prepared ? (
        <div className="brief-fallback" role="status">
          <p className="brief-fallback-heading">{t.fallbackHeading}</p>
          <p>{t.fallbackBody}</p>
          <a className="text-link" href={`mailto:${contact.email}`}>{contact.email}</a>
          <textarea
            aria-label={t.preparedLabel}
            className="brief-fallback-text"
            readOnly
            ref={message}
            rows={8}
            value={prepared}
          />
          <button
            className="button button-secondary"
            onClick={copyPrepared}
            type="button"
          >
            {copyState === "copied" ? `${t.copied} ✓` : t.copy}
          </button>
          {copyState === "manual" ? <p>{t.manualCopy}</p> : null}
        </div>
      ) : null}
    </form>
  );
}
