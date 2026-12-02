"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { TOPICS, type EnquiryErrors, type Topic } from "@/lib/enquiry";
import "./enquiry-form.css";

// The enquiry form for the Contact page and any page that needs one. Tracker task T128, GitHub issue 42.
// Field labels follow section 7 of the page structure. The consent wording is a proposal until Johan van Zyl approves it.
// The field, error and success styles are a proposal for the owner to approve, as DESIGN.md records.
export function EnquiryForm({ defaultTopic = "Talk to us" }: { defaultTopic?: Topic }) {
  const router = useRouter();
  const formRef = useRef<HTMLFormElement>(null);
  const startedAt = useRef(0);
  useEffect(() => {
    startedAt.current = Date.now();
  }, []);
  const [errors, setErrors] = useState<EnquiryErrors>({});
  const [failure, setFailure] = useState("");
  const [sending, setSending] = useState(false);

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFailure("");
    setErrors({});
    const form = new FormData(event.currentTarget);
    const payload = {
      name: form.get("name"),
      company: form.get("company"),
      email: form.get("email"),
      phone: form.get("phone"),
      topic: form.get("topic"),
      message: form.get("message"),
      consent: form.get("consent") === "on",
      website: form.get("website"),
      startedAt: startedAt.current,
    };
    setSending(true);
    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok) {
        router.push("/thank-you");
        return;
      }
      if (res.status === 400 && data.errors) {
        setErrors(data.errors);
        const first = Object.keys(data.errors)[0];
        formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      } else {
        setFailure(data.error ?? "Your message could not be sent. Please try again.");
      }
    } catch {
      setFailure("Your message could not be sent. Check your connection and try again.");
    }
    setSending(false);
  }

  const field = (name: keyof EnquiryErrors) => ({
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? `ef-${name}-error` : undefined,
  });
  const error = (name: keyof EnquiryErrors) =>
    errors[name] ? (
      <p className="ef-error" id={`ef-${name}-error`}>
        <span className="ef-error-label">Error:</span> {errors[name]}
      </p>
    ) : null;

  return (
    <form className="ef" ref={formRef} onSubmit={onSubmit} noValidate>
      <div className="ef-field">
        <label htmlFor="ef-name">Name</label>
        <input id="ef-name" name="name" type="text" autoComplete="name" required {...field("name")} />
        {error("name")}
      </div>
      <div className="ef-field">
        <label htmlFor="ef-company">Company</label>
        <input id="ef-company" name="company" type="text" autoComplete="organization" required {...field("company")} />
        {error("company")}
      </div>
      <div className="ef-field">
        <label htmlFor="ef-email">Email</label>
        <input id="ef-email" name="email" type="email" autoComplete="email" required {...field("email")} />
        {error("email")}
      </div>
      <div className="ef-field">
        <label htmlFor="ef-phone">Phone (optional)</label>
        <input id="ef-phone" name="phone" type="tel" autoComplete="tel" {...field("phone")} />
        {error("phone")}
      </div>
      <div className="ef-field">
        <label htmlFor="ef-topic">Topic</label>
        <select id="ef-topic" name="topic" defaultValue={defaultTopic} required {...field("topic")}>
          {TOPICS.map((t) => (
            <option key={t} value={t}>{t}</option>
          ))}
        </select>
        {error("topic")}
      </div>
      <div className="ef-field">
        <label htmlFor="ef-message">Message</label>
        <textarea id="ef-message" name="message" rows={6} required {...field("message")} />
        {error("message")}
      </div>
      <div className="ef-field ef-consent">
        <input id="ef-consent" name="consent" type="checkbox" {...field("consent")} />
        <label htmlFor="ef-consent">
          I agree that Athenium may use these details to reply to my enquiry, as set out in the{" "}
          <Link href="/privacy">privacy notice</Link>.
        </label>
        {error("consent")}
      </div>
      {/* Spam trap. People never see or fill this field. */}
      <div className="ef-trap" aria-hidden="true">
        <label htmlFor="ef-website">Leave this field empty</label>
        <input id="ef-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>
      {failure ? (
        <p className="ef-error" role="alert">
          <span className="ef-error-label">Error:</span> {failure}
        </p>
      ) : null}
      <button className="ef-button" type="submit" disabled={sending}>
        {sending ? "Sending" : "Send enquiry"}
      </button>
    </form>
  );
}
