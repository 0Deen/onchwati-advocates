import { NextResponse } from "next/server";
import { firm } from "@/lib/data";

export const runtime = "nodejs";

const hits = new Map<string, number[]>();
const WINDOW_MS = 10 * 60 * 1000;
const MAX_HITS = 5;

const clean = (v: unknown, max: number) =>
  typeof v === "string" ? v.replace(/<[^>]*>/g, "").replace(/[\u0000-\u001F\u007F]/g, " ").trim().slice(0, max) : "";
const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

function limited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > MAX_HITS;
}

async function sendMail(to: string, subject: string, html: string, replyTo?: string) {
  const key = process.env.RESEND_API_KEY;
  const from = process.env.INQUIRY_FROM_EMAIL;
  if (!key || !from) return false;
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({ from, to, subject, html, reply_to: replyTo }),
  });
  return res.ok;
}

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
  if (limited(ip)) return NextResponse.json({ ok: false, error: "Too many requests. Please wait a few minutes or call us." }, { status: 429 });

  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request." }, { status: 400 });
  }

  // Spam trap: bots fill the hidden field. Pretend success.
  if (clean(body.website, 50)) return NextResponse.json({ ok: true, reference: "ONC-0000-0000" });

  const d = {
    name: clean(body.name, 120),
    phone: clean(body.phone, 25),
    email: clean(body.email, 160),
    service: clean(body.service, 120),
    method: clean(body.method, 30),
    type: clean(body.type, 30),
    date: clean(body.date, 20),
    message: clean(body.message, 2000),
    variant: body.variant === "consultation" ? "Consultation request" : "General inquiry",
  };

  if (d.name.length < 2 || d.phone.length < 7 || d.message.length < 10 || !d.service)
    return NextResponse.json({ ok: false, error: "Please complete all required fields." }, { status: 400 });
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d.email))
    return NextResponse.json({ ok: false, error: "Please enter a valid email address." }, { status: 400 });
  if (body.consent !== "on" && body.consent !== true)
    return NextResponse.json({ ok: false, error: "Please accept the privacy notice to continue." }, { status: 400 });

  const stamp = new Date().toISOString().slice(0, 10).replace(/-/g, "");
  const reference = `ONC-${stamp}-${Math.random().toString(36).slice(2, 6).toUpperCase()}`;

  const rows = Object.entries({ Reference: reference, Type: d.variant, Name: d.name, Phone: d.phone, Email: d.email, Service: d.service, "Contact method": d.method, "Consultation type": d.type, "Preferred date": d.date, Message: d.message })
    .filter(([, v]) => v)
    .map(([k, v]) => `<p><strong>${k}:</strong> ${esc(v)}</p>`)
    .join("");

  try {
    const to = process.env.INQUIRY_TO_EMAIL ?? firm.email;
    const delivered = await sendMail(to, `${d.variant} ${reference}: ${d.name}`, rows, d.email);
    if (!delivered) console.log("[inquiry]", reference, JSON.stringify(d));
    await sendMail(
      d.email,
      `We received your request (${reference})`,
      `<p>Dear ${esc(d.name)},</p><p>Thank you for contacting ${esc(firm.name)}. We have received your request, reference <strong>${reference}</strong>, and will respond by your preferred method, usually within one working day.</p><p>Sending a request does not mean the firm has accepted your instructions. For urgent matters call ${esc(firm.phone)}.</p>`,
    );
  } catch (err) {
    console.error("[inquiry:error]", err);
    return NextResponse.json({ ok: false, error: "We could not send your request just now." }, { status: 500 });
  }

  return NextResponse.json({ ok: true, reference });
}
