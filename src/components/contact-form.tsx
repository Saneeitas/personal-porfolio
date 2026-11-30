"use client";

import { useState, type FormEvent } from "react";
import { site } from "@/content/site";

const TOPICS = ["Job opportunity", "Project or consulting", "Speaking or collaboration", "Something else"];
const LIMITS = { name: 80, email: 120, message: 1000 };

type Errors = Partial<Record<"name" | "email" | "message", string>>;

/**
 * Contact form that hands the message to WhatsApp: on submit it opens
 * wa.me with the message pre-filled and addressed to site.whatsapp.
 * No server, no API keys, and nothing is stored.
 */
export function ContactForm() {
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState(false);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const topic = String(data.get("topic") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();

    const next: Errors = {};
    if (!name) next.name = "Please enter your name.";
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) next.email = "That email doesn't look right.";
    if (message.length < 10) next.message = "Please write a short message (at least 10 characters).";
    setErrors(next);
    if (Object.keys(next).length) return;

    const lines = [`Hi Muhammad, I'm ${name}.`];
    if (topic) lines.push(`Topic: ${topic}`);
    if (email) lines.push(`Email: ${email}`);
    lines.push("", message, "", `(Sent from ${site.url.replace("https://", "")})`);
    const text = lines.join("\n");

    window.open(`https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`, "_blank", "noopener,noreferrer");
    setSent(true);
  }

  const field =
    "w-full rounded-lg border border-line-strong bg-bg px-3.5 py-2.5 text-sm text-fg placeholder:text-subtle transition-colors focus:border-accent focus:outline-none aria-[invalid=true]:border-red-500/70";

  return (
    <form onSubmit={onSubmit} noValidate className="flex flex-col gap-4 text-left">
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="flex flex-col gap-1.5">
          <span className="text-sm text-muted">Name</span>
          <input
            name="name"
            autoComplete="name"
            maxLength={LIMITS.name}
            aria-invalid={!!errors.name}
            aria-describedby={errors.name ? "err-name" : undefined}
            className={field}
            placeholder="Your name"
          />
          {errors.name && <span id="err-name" className="text-xs text-red-500">{errors.name}</span>}
        </label>
        <label className="flex flex-col gap-1.5">
          <span className="text-sm text-muted">
            Email <span className="text-subtle">(optional)</span>
          </span>
          <input
            name="email"
            type="email"
            autoComplete="email"
            maxLength={LIMITS.email}
            aria-invalid={!!errors.email}
            aria-describedby={errors.email ? "err-email" : undefined}
            className={field}
            placeholder="you@company.com"
          />
          {errors.email && <span id="err-email" className="text-xs text-red-500">{errors.email}</span>}
        </label>
      </div>

      <label className="flex flex-col gap-1.5">
        <span className="text-sm text-muted">What's it about?</span>
        <select name="topic" defaultValue={TOPICS[0]} className={field}>
          {TOPICS.map((t) => (
            <option key={t}>{t}</option>
          ))}
        </select>
      </label>

      <label className="flex flex-col gap-1.5">
        <span className="text-sm text-muted">Message</span>
        <textarea
          name="message"
          rows={5}
          maxLength={LIMITS.message}
          aria-invalid={!!errors.message}
          aria-describedby={errors.message ? "err-message" : undefined}
          className={`${field} resize-y`}
          placeholder="A few lines about what you have in mind"
        />
        {errors.message && <span id="err-message" className="text-xs text-red-500">{errors.message}</span>}
      </label>

      <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs text-subtle">Opens WhatsApp with your message ready to send.</p>
        <button
          type="submit"
          className="inline-flex h-10 shrink-0 items-center justify-center gap-2 rounded-full bg-fg px-5 text-sm font-medium whitespace-nowrap text-bg transition-opacity hover:opacity-85"
        >
          <WhatsAppIcon />
          Send on WhatsApp
        </button>
      </div>

      <p role="status" className="text-sm text-muted">
        {sent && (
          <>
            WhatsApp should have opened with your message. If it didn&apos;t, email me at{" "}
            <a href={`mailto:${site.email}`} className="text-fg underline underline-offset-4">
              {site.email}
            </a>
            .
          </>
        )}
      </p>
    </form>
  );
}

function WhatsAppIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.08c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.22 1.36.19 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35M12.05 21.79h-.01a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.86 9.86 0 0 1-1.51-5.26c0-5.45 4.44-9.88 9.9-9.88 2.64 0 5.12 1.03 6.99 2.9a9.82 9.82 0 0 1 2.89 6.99c0 5.45-4.44 9.88-9.89 9.88m8.41-18.3A11.81 11.81 0 0 0 12.05 0C5.5 0 .16 5.34.16 11.89c0 2.1.55 4.14 1.59 5.95L.06 24l6.31-1.65a11.88 11.88 0 0 0 5.68 1.45h.01c6.55 0 11.89-5.34 11.89-11.89 0-3.18-1.24-6.16-3.49-8.41" />
    </svg>
  );
}
