import { NextResponse } from "next/server";
import { contactSchema } from "@/lib/contact-schema";

/**
 * Contact endpoint.
 *  - Validates with the shared Zod schema.
 *  - Honeypot: silently accepts (but drops) bot submissions.
 *  - If RESEND_API_KEY + CONTACT_TO are set, sends a real email via Resend's
 *    HTTP API (no SDK dependency). Otherwise runs in demo mode and logs.
 */
export async function POST(request: Request) {
  let json: unknown;
  try {
    json = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid JSON" }, { status: 400 });
  }

  const parsed = contactSchema.safeParse(json);
  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, error: "Validation failed", issues: parsed.error.flatten() },
      { status: 422 },
    );
  }

  const { name, email, subject, message, company } = parsed.data;

  // Honeypot filled → pretend success, do nothing.
  if (company) {
    return NextResponse.json({ ok: true });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO;
  const from = process.env.CONTACT_FROM ?? "Portfolio <onboarding@resend.dev>";

  if (!apiKey || !to) {
    // Demo mode — no provider configured. Log server-side and succeed so the
    // UX is fully demonstrable without secrets.
    console.info("[contact] demo mode — message received:", { name, email, subject });
    return NextResponse.json({ ok: true, demo: true });
  }

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to,
        reply_to: email,
        subject: `[Portfolio] ${subject}`,
        text: `From: ${name} <${email}>\n\n${message}`,
      }),
    });

    if (!res.ok) {
      const detail = await res.text();
      console.error("[contact] resend error:", detail);
      return NextResponse.json({ ok: false, error: "Email provider error" }, { status: 502 });
    }

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("[contact] unexpected error:", error);
    return NextResponse.json({ ok: false, error: "Unexpected error" }, { status: 500 });
  }
}
