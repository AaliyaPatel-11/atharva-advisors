import { NextRequest, NextResponse } from "next/server";

const TO_EMAIL = process.env.CONTACT_TO_EMAIL || "hello@atharvaadvisors.com";
const FROM_EMAIL =
  process.env.RESEND_FROM_EMAIL || "Atharva Advisors <onboarding@resend.dev>";

export async function POST(request: NextRequest) {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    return NextResponse.json(
      {
        error:
          "Email service is not configured yet. Add RESEND_API_KEY in Vercel Environment Variables.",
      },
      { status: 503 }
    );
  }

  try {
    const body = await request.json();
    const name = String(body.name || "").trim();
    const email = String(body.email || "").trim();
    const service = String(body.service || "General Advisory").trim();
    const message = String(body.message || "").trim();

    if (!name || !email || !message) {
      return NextResponse.json(
        { error: "Name, email, and message are required." },
        { status: 400 }
      );
    }

    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: FROM_EMAIL,
        to: [TO_EMAIL],
        reply_to: email,
        subject: `New Website Inquiry: ${service} — ${name}`,
        html: `
          <div style="font-family: Calibri, Arial, sans-serif; color: #04185A; line-height: 1.6;">
            <h2 style="color: #04185A; border-bottom: 2px solid #0098BB; padding-bottom: 8px;">
              New Contact Inquiry — Atharva Advisors
            </h2>
            <p><strong>Name:</strong> ${escapeHtml(name)}</p>
            <p><strong>Email:</strong> ${escapeHtml(email)}</p>
            <p><strong>Service Area:</strong> ${escapeHtml(service)}</p>
            <p><strong>Message:</strong></p>
            <div style="background: #F3F5F4; padding: 14px; border-radius: 8px; white-space: pre-wrap;">${escapeHtml(message)}</div>
          </div>
        `,
      }),
    });

    if (!res.ok) {
      const errData = await res.json().catch(() => ({}));
      return NextResponse.json(
        { error: errData.message || "Failed to send inquiry email." },
        { status: 502 }
      );
    }

    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json(
      { error: "Invalid request or server error." },
      { status: 500 }
    );
  }
}

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}
