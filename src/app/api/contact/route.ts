import { NextResponse } from "next/server";
import { Resend } from "resend";
import { contactSchema } from "@/lib/contact-schema";

export const runtime = "nodejs";

const hits = new Map<string, { n: number; t: number }>();
function limited(ip: string) {
  const now = Date.now();
  const h = hits.get(ip);
  if (!h || now - h.t > 600_000) { hits.set(ip, { n: 1, t: now }); return false; }
  h.n += 1;
  return h.n > 5;
}

async function verifyTurnstile(token: string | undefined, ip: string) {
  const secret = process.env.TURNSTILE_SECRET_KEY;
  if (!secret) return process.env.NODE_ENV !== "production"; // fail closed in production
  if (!token) return false;
  const res = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", { method: "POST", body: new URLSearchParams({ secret, response: token, remoteip: ip }) });
  const json = (await res.json()) as { success?: boolean };
  return json.success === true;
}

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
  if (limited(ip)) return NextResponse.json({ error: "Too many requests. Please try later." }, { status: 429 });

  let body: unknown;
  try { body = await req.json(); } catch { return NextResponse.json({ error: "Invalid request." }, { status: 400 }); }

  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) {
    const errors: Record<string, string> = {};
    for (const i of parsed.error.issues) { const k = String(i.path[0] ?? "form"); errors[k] ??= i.message; }
    return NextResponse.json({ errors, error: "Please check the highlighted fields." }, { status: 400 });
  }
  const { name, email, subject, message, website, turnstileToken } = parsed.data;
  if (website) return NextResponse.json({ ok: true }); // honeypot: pretend success

  if (!(await verifyTurnstile(turnstileToken, ip))) return NextResponse.json({ error: "Verification failed. Please try again." }, { status: 400 });

  const { RESEND_API_KEY, CONTACT_FROM_EMAIL, CONTACT_TO_EMAIL } = process.env;
  if (!RESEND_API_KEY || !CONTACT_FROM_EMAIL || !CONTACT_TO_EMAIL) {
    console.error("Contact email is not configured.");
    return NextResponse.json({ error: "Contact form is temporarily unavailable." }, { status: 503 });
  }
  try {
    const { error } = await new Resend(RESEND_API_KEY).emails.send({
      from: CONTACT_FROM_EMAIL, to: CONTACT_TO_EMAIL, replyTo: email,
      subject: `[Website] ${subject.replace(/[\r\n]+/g, " ")}`,
      text: `From: ${name} <${email}>\n\n${message}`,
    });
    if (error) throw new Error(error.message);
    return NextResponse.json({ ok: true });
  } catch (e) {
    console.error("Contact send failed", e instanceof Error ? e.message : e);
    return NextResponse.json({ error: "We could not send your message. Please try again later." }, { status: 502 });
  }
}
