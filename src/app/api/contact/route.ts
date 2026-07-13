import { NextResponse } from "next/server";
import { contactSchema } from "@/lib/contact-schema";

/**
 * Contact endpoint.
 *  - Validates with the shared Zod schema.
 *  - Honeypot: silently accepts (but drops) bot submissions.
 *  - Persists the submission to Supabase (table: public.contacts) via the
 *    REST API using the publishable key, subject to the table's insert RLS.
 *  - Optionally also emails via Resend if RESEND_API_KEY + CONTACT_TO are set.
 *  - If neither Supabase nor Resend is configured, runs in demo mode so the
 *    UX is fully demonstrable without any secrets.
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

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  const configured = Boolean(supabaseUrl && supabaseKey);

  // 1) Persist to Supabase.
  if (configured) {
    try {
      const res = await fetch(`${supabaseUrl}/rest/v1/contacts`, {
        method: "POST",
        headers: {
          apikey: supabaseKey as string,
          Authorization: `Bearer ${supabaseKey}`,
          "Content-Type": "application/json",
          Prefer: "return=minimal",
        },
        body: JSON.stringify({ name, email, subject, message }),
      });

      if (!res.ok) {
        const detail = await res.text();
        console.error("[contact] supabase insert error:", res.status, detail);
        return NextResponse.json({ ok: false, error: "Could not save message" }, { status: 502 });
      }
    } catch (error) {
      console.error("[contact] supabase request failed:", error);
      return NextResponse.json({ ok: false, error: "Could not save message" }, { status: 500 });
    }
  }

  // 2) Optionally send an email notification via Resend.
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO;
  const from = process.env.CONTACT_FROM ?? "Portfolio <onboarding@resend.dev>";

  if (apiKey && to) {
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
        console.error("[contact] resend error:", await res.text());
        // Non-fatal: the message is already stored in Supabase.
      }
    } catch (error) {
      console.error("[contact] resend request failed:", error);
    }
  }

  // 3) Demo mode when nothing is configured.
  if (!configured && !(apiKey && to)) {
    console.info("[contact] demo mode — message received:", { name, email, subject });
    return NextResponse.json({ ok: true, demo: true });
  }

  return NextResponse.json({ ok: true });
}
