import { NextResponse } from "next/server";
import { Resend } from "resend";
import { site } from "@/lib/site";
import { getSupabaseServerClient } from "@/lib/supabase/server";
import { CALL_NAME, TRADES, looksLikePhone } from "@/lib/constructionCall";

export const runtime = "nodejs";

/**
 * 2026-12-04: the /call/construction booking form.
 *
 * Two posts per visitor:
 * - stage "started": after step 1 (details), so someone who drops off at
 *   the time pick is still a lead. Stored only, no email (otherwise every
 *   booking would land in the inbox twice).
 * - stage "booked": a requested time. Stored, the founders are emailed,
 *   and the visitor gets a confirmation.
 *
 * Rows go into the same `contact_leads` table as /api/lead, with every
 * answer in `message`, so no schema change was needed. This is
 * request-then-confirm: nothing is put on a calendar automatically.
 */

type Body = {
  stage?: unknown;
  name?: unknown;
  email?: unknown;
  phone?: unknown;
  company?: unknown;
  trade?: unknown;
  hatedTask?: unknown;
  slotIso?: unknown;
  timezone?: unknown;
  utm?: unknown;
  headline?: unknown;
};

const str = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");

function escapeHtml(value: string): string {
  return value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

export async function POST(request: Request) {
  let body: Body;
  try {
    body = (await request.json()) as Body;
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  const stage = body.stage === "booked" ? "booked" : body.stage === "started" ? "started" : null;
  const name = str(body.name, 120);
  const email = str(body.email, 200);
  const phone = str(body.phone, 40);
  const company = str(body.company, 160);
  const trade = str(body.trade, 60);
  const hatedTask = str(body.hatedTask, 3000);
  const timezone = str(body.timezone, 100);
  const utm = str(body.utm, 800);
  const headline = str(body.headline, 10);

  if (!stage) return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  if (!name || !company || !hatedTask) {
    return NextResponse.json({ error: "Name, company and the task you hate most are all required." }, { status: 400 });
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json({ error: "That email address doesn't look right." }, { status: 400 });
  }
  if (!phone) {
    return NextResponse.json({ error: "Please enter your phone number." }, { status: 400 });
  }
  if (!looksLikePhone(phone)) {
    return NextResponse.json({ error: "That phone number doesn't look right." }, { status: 400 });
  }
  if (!(TRADES as readonly string[]).includes(trade)) {
    return NextResponse.json({ error: "Pick your trade." }, { status: 400 });
  }

  let when: Date | null = null;
  if (stage === "booked") {
    when = typeof body.slotIso === "string" ? new Date(body.slotIso) : null;
    if (!when || Number.isNaN(when.getTime()) || when.getTime() < Date.now()) {
      return NextResponse.json({ error: "Pick a time in the future." }, { status: 400 });
    }
  }

  const whenEt = when
    ? when.toLocaleString("en-US", {
        timeZone: "America/New_York",
        weekday: "long",
        month: "long",
        day: "numeric",
        hour: "numeric",
        minute: "2-digit",
        timeZoneName: "short",
      })
    : "";

  const message = [
    `Funnel: /call/construction (${CALL_NAME})`,
    stage === "booked" ? `Requested time: ${whenEt} (visitor timezone: ${timezone || "unknown"})` : "Status: started booking, no time picked yet",
    `Name: ${name}`,
    `Phone: ${phone}`,
    `Trade: ${trade}`,
    headline ? `Headline variant: ${headline}` : null,
    utm ? `UTM: ${utm}` : null,
    `Task they hate most:\n${hatedTask}`,
  ]
    .filter(Boolean)
    .join("\n");

  let stored = false;
  const supabase = getSupabaseServerClient();
  if (supabase) {
    const { error } = await supabase.from("contact_leads").insert({ company, email, message });
    if (error) console.error("[api/call] Supabase insert failed:", error.message);
    else stored = true;
  }

  // A drop-off lead is stored only. Report success either way so the
  // visitor is never blocked from picking a time.
  if (stage === "started") return NextResponse.json({ ok: true, stored });

  let emailed = false;
  const apiKey = process.env.RESEND_API_KEY;
  if (apiKey) {
    const resend = new Resend(apiKey);
    const team = await resend.emails.send({
      from: `${site.name} <${site.email}>`,
      to: [...site.notifyEmails],
      replyTo: email,
      subject: `Construction call requested: ${company}, ${whenEt}`,
      text: `${name} at ${company} (${email}) asked for a ${CALL_NAME}.\n\n${message}\n\nConfirm the time with them and send the invite.`,
    });
    if (team.error) console.error("[api/call] team email failed:", team.error);
    else emailed = true;

    const firstName = name.split(/\s+/)[0];
    const visitor = await resend.emails.send({
      from: `${site.name} <${site.email}>`,
      to: [email],
      replyTo: site.email,
      subject: `Your ${CALL_NAME}: ${whenEt}`,
      text: `${firstName},\n\nYou asked for a free 30-minute ${CALL_NAME} with Aristotle and Eliya on ${whenEt}. We'll confirm it and send the calendar invite, or email you here if we need to move it.\n\nBefore the call: write down your 3 most-dreaded, time-eating tasks. That's what we work from.\n\nLevron Partners`,
      html: `<p>${escapeHtml(firstName)},</p><p>You asked for a free 30-minute ${CALL_NAME} with Aristotle and Eliya on <strong>${escapeHtml(whenEt)}</strong>. We'll confirm it and send the calendar invite, or email you here if we need to move it.</p><p>Before the call: write down your 3 most-dreaded, time-eating tasks. That's what we work from.</p><p>Levron Partners</p>`,
    });
    if (visitor.error) console.error("[api/call] confirmation email failed:", visitor.error);
  } else {
    console.error("[api/call] RESEND_API_KEY is not set, email not sent.");
  }

  if (!stored && !emailed) {
    return NextResponse.json({ error: "Something went wrong booking that. Please email us directly." }, { status: 502 });
  }
  return NextResponse.json({ ok: true });
}
