"use client";
import Script from "next/script";
import { useState, type FormEvent } from "react";

const SITE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;
type Status = "idle" | "sending" | "sent" | "error";

export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [message, setMessage] = useState("");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    setStatus("sending"); setErrors({}); setMessage("");
    try {
      const res = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...data, turnstileToken: data["cf-turnstile-response"] }) });
      const json = (await res.json().catch(() => ({}))) as { errors?: Record<string, string>; error?: string };
      if (res.ok) { setStatus("sent"); form.reset(); return; }
      setErrors(json.errors ?? {}); setMessage(json.error ?? "Something went wrong. Please try again."); setStatus("error");
    } catch {
      setMessage("Network error. Please try again."); setStatus("error");
    }
  }

  const field = "mt-2 w-full rounded-lg border border-line-strong bg-paper px-4 py-3 text-base text-ink placeholder:text-muted";
  const err = (id: string) => errors[id] ? <p id={`${id}-err`} className="mt-1 text-sm text-red-700">{errors[id]}</p> : null;

  if (status === "sent") return <div role="status" className="rounded-xl border border-line bg-surface p-6 text-ink">Thank you. Your message has been sent.</div>;

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-6" aria-describedby={message ? "form-msg" : undefined}>
      {SITE_KEY && <Script src="https://challenges.cloudflare.com/turnstile/v0/api.js" strategy="lazyOnload" />}
      {(["name", "email", "subject"] as const).map((id) => (
        <div key={id}>
          <label htmlFor={id} className="text-sm font-semibold text-ink">{id[0]!.toUpperCase() + id.slice(1)}</label>
          <input id={id} name={id} type={id === "email" ? "email" : "text"} required autoComplete={id === "email" ? "email" : id === "name" ? "name" : "off"} aria-invalid={!!errors[id]} aria-describedby={errors[id] ? `${id}-err` : undefined} className={field} />
          {err(id)}
        </div>
      ))}
      <div>
        <label htmlFor="message" className="text-sm font-semibold text-ink">Message</label>
        <textarea id="message" name="message" rows={6} required aria-invalid={!!errors.message} aria-describedby={errors.message ? "message-err" : undefined} className={field} />
        {err("message")}
      </div>
      <div aria-hidden className="absolute -left-[9999px]"><label>Website<input name="website" tabIndex={-1} autoComplete="off" /></label></div>
      {SITE_KEY && <div className="cf-turnstile" data-sitekey={SITE_KEY} />}
      {message && <p id="form-msg" role="alert" className="text-sm text-red-700">{message}</p>}
      <button type="submit" disabled={status === "sending"} className="inline-flex min-h-11 items-center rounded-full bg-ink px-7 py-3 text-sm font-semibold text-paper transition hover:bg-ink-soft active:scale-[0.98] disabled:opacity-60">{status === "sending" ? "Sending…" : "Send message"}</button>
    </form>
  );
}
