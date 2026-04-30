import { Resend } from "resend";

/**
 * Thin wrapper around Resend that no-ops safely when RESEND_API_KEY isn't
 * configured. Lets us deploy to preview without mail creds, and light it up
 * in production by adding one env var.
 *
 * Env vars:
 *   RESEND_API_KEY  — required to actually send
 *   MAIL_FROM       — "InfraSingularity <noreply@yourdomain.com>" (verified sender)
 *   MAIL_TO         — destination mailbox (default: product@infrasingularity.com)
 */
export async function sendMail(args: {
  subject: string;
  body: string;
  replyTo?: string;
}): Promise<{ delivered: boolean; reason?: string }> {
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.MAIL_FROM;
  const to = process.env.MAIL_TO ?? "product@infrasingularity.com";

  if (!apiKey || !from) {
    // Intentionally not an error — preview envs should accept submissions
    // and log them, even without mail delivery configured.
    return { delivered: false, reason: "resend_not_configured" };
  }

  try {
    const resend = new Resend(apiKey);
    const result = await resend.emails.send({
      from,
      to,
      subject: args.subject,
      text: args.body,
      replyTo: args.replyTo,
    });
    if (result.error) {
      return { delivered: false, reason: result.error.message };
    }
    return { delivered: true };
  } catch (err) {
    return {
      delivered: false,
      reason: err instanceof Error ? err.message : "unknown_error",
    };
  }
}
