import { NextResponse } from "next/server";
import { sendMail } from "@/lib/mail";

export const runtime = "nodejs";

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

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

type Body = { email?: string; website?: string };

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

  if (body.website && body.website.length > 0) {
    return NextResponse.json({ ok: true });
  }

  const email = (body.email ?? "").trim();
  if (!EMAIL.test(email) || email.length > 320) {
    return NextResponse.json({ ok: false, error: "email" }, { status: 400 });
  }

  const delivery = await sendMail({
    subject: `[waitlist] ${email}`,
    body: `New agentic-infrastructure waitlist signup\n\nEmail: ${email}\nIP: ${ip}\nAt: ${new Date().toISOString()}`,
    replyTo: email,
  });

  console.log("[waitlist]", {
    ip,
    email,
    delivered: delivery.delivered,
    reason: delivery.reason,
    ts: new Date().toISOString(),
  });

  return NextResponse.json({ ok: true, delivered: delivery.delivered });
}
