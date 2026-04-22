import { NextResponse } from "next/server";
import { sendMail } from "@/lib/mail";

export const runtime = "nodejs";

// Minimal in-memory rate limit. For production, back this with Upstash/Redis.
const hits = new Map<string, { count: number; resetAt: number }>();
const WINDOW_MS = 60_000;
const MAX = 5;

function rateLimit(ip: string): boolean {
  const now = Date.now();
  const entry = hits.get(ip);
  if (!entry || entry.resetAt < now) {
    hits.set(ip, { count: 1, resetAt: now + WINDOW_MS });
    return true;
  }
  if (entry.count >= MAX) return false;
  entry.count += 1;
  return true;
}

type Body = {
  name?: string;
  email?: string;
  company?: string;
  role?: string;
  interest?: string;
  message?: string;
  // Honeypot — real users never fill this
  website?: string;
};

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(req: Request) {
  const ip =
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    req.headers.get("x-real-ip") ||
    "unknown";

  if (!rateLimit(ip)) {
    return NextResponse.json(
      { ok: false, error: "rate_limited" },
      { status: 429 }
    );
  }

  let body: Body;
  try {
    body = (await req.json()) as Body;
  } catch {
    return NextResponse.json({ ok: false, error: "bad_json" }, { status: 400 });
  }

  // Honeypot — silently succeed for bots
  if (body.website && body.website.length > 0) {
    return NextResponse.json({ ok: true });
  }

  const name = (body.name ?? "").trim();
  const email = (body.email ?? "").trim();
  const message = (body.message ?? "").trim();

  if (!name || name.length > 200) {
    return NextResponse.json({ ok: false, error: "name" }, { status: 400 });
  }
  if (!EMAIL.test(email) || email.length > 320) {
    return NextResponse.json({ ok: false, error: "email" }, { status: 400 });
  }
  if (!message || message.length > 5000) {
    return NextResponse.json({ ok: false, error: "message" }, { status: 400 });
  }

  const company = (body.company ?? "").slice(0, 200);
  const role = (body.role ?? "").slice(0, 200);
  const interest = (body.interest ?? "").slice(0, 100);
  const cleanMessage = message.slice(0, 5000);

  const emailBody = [
    `New contact form submission`,
    ``,
    `Name:     ${name}`,
    `Email:    ${email}`,
    `Company:  ${company || "—"}`,
    `Role:     ${role || "—"}`,
    `Interest: ${interest || "—"}`,
    ``,
    `Message:`,
    cleanMessage,
    ``,
    `---`,
    `IP: ${ip}`,
    `At: ${new Date().toISOString()}`,
  ].join("\n");

  const delivery = await sendMail({
    subject: `[contact] ${name}${company ? ` @ ${company}` : ""} — ${interest || "general"}`,
    body: emailBody,
    replyTo: email,
  });

  // Always log server-side — even when mail delivered — so we have a paper
  // trail in Vercel function logs independent of the inbox.
  console.log("[contact]", {
    ip,
    name,
    email,
    company,
    role,
    interest,
    delivered: delivery.delivered,
    reason: delivery.reason,
    ts: new Date().toISOString(),
  });

  return NextResponse.json({ ok: true, delivered: delivery.delivered });
}
