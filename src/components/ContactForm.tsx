"use client";
import Script from "next/script";
import { useState, type FormEvent } from "react";
import { CONTACT_SUBJECTS } from "@/lib/contact-schema";

const SITE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;
type Status = "idle" | "sending" | "sent" | "error";

export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [message, setMessage] = useState("");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>;
    setStatus("sending"); setErrors({}); setMessage("");
    try {
      const res = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...data, turnstileToken: data["cf-turnstile-response"] }) });
      const json = (await res.json().catch(() => ({}))) as { errors?: Record<string, string>; error?: string };
      if (res.ok) { setStatus("sent"); form.reset(); return; } // success only after the server confirms delivery
      setErrors(json.errors ?? {}); setMessage(json.error ?? "Something went wrong. Please try again."); setStatus("error");
    } catch {
      setMessage("Network error. Please try again."); setStatus("error");
    }
  }

  const err = (id: string) => (errors[id] ? <span className="field-error" id={`${id}-err`}>{errors[id]}</span> : null);
  const a11y = (id: string) => ({ "aria-invalid": !!errors[id], "aria-describedby": errors[id] ? `${id}-err` : undefined });

  if (status === "sent") return <div className="form-status" role="status"><strong>Thank you.</strong> Your message has been sent. The team will reply by email.</div>;

  return (
    <form className="contact-form" onSubmit={onSubmit} noValidate>
      {SITE_KEY && <Script src="https://challenges.cloudflare.com/turnstile/v0/api.js" strategy="lazyOnload" />}
      <div className="field"><label htmlFor="name">Your name</label><input id="name" name="name" autoComplete="name" required maxLength={100} {...a11y("name")} />{err("name")}</div>
      <div className="field"><label htmlFor="email">Email address</label><input id="email" name="email" type="email" autoComplete="email" required maxLength={254} {...a11y("email")} />{err("email")}</div>
      <div className="field"><label htmlFor="subject">Subject</label>
        <select id="subject" name="subject" required defaultValue="" {...a11y("subject")}><option value="" disabled>Choose a subject</option>{CONTACT_SUBJECTS.map((s) => <option key={s}>{s}</option>)}</select>{err("subject")}</div>
      <div className="field"><label htmlFor="message">Message</label><textarea id="message" name="message" required minLength={10} maxLength={4000} {...a11y("message")} />{err("message")}</div>
      <div aria-hidden style={{ position: "absolute", insetInlineStart: -9999 }}><label>Website<input name="website" tabIndex={-1} autoComplete="off" /></label></div>
      {SITE_KEY && <div className="cf-turnstile" data-sitekey={SITE_KEY} />}
      {message && <div className="form-status" role="alert">{message}</div>}
      <button className="button button-dark" type="submit" disabled={status === "sending"}>{status === "sending" ? "Sending…" : "Send message"}</button>
      <p className="form-note">We use your details only to reply to your message. See the Privacy Policy once it is published.</p>
    </form>
  );
}
