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
    const formData = await request.formData();
    const fullName = String(formData.get("fullName") || "").trim();
    const email = String(formData.get("email") || "").trim();
    const phone = String(formData.get("phone") || "").trim();
    const domain = String(formData.get("domain") || "").trim();
    const experience = String(formData.get("experience") || "Not specified").trim();
    const linkedinUrl = String(formData.get("linkedinUrl") || "Not provided").trim();
    const note = String(formData.get("note") || "").trim();
    const resume = formData.get("resume");

    if (!fullName || !email || !phone || !domain) {
      return NextResponse.json(
        { error: "Full name, email, mobile number, and domain are required." },
        { status: 400 }
      );
    }

    const attachments: Array<{ filename: string; content: string }> = [];
    if (resume && resume instanceof File && resume.size > 0) {
      if (resume.size > 5 * 1024 * 1024) {
        return NextResponse.json(
          { error: "Resume file must be smaller than 5 MB." },
          { status: 400 }
        );
      }
      const buffer = Buffer.from(await resume.arrayBuffer());
      attachments.push({
        filename: resume.name || "resume.pdf",
        content: buffer.toString("base64"),
      });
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
        subject: `Career Application (${domain}) — ${fullName}`,
        html: `
          <div style="font-family: Calibri, Arial, sans-serif; color: #04185A; line-height: 1.6;">
            <h2 style="color: #04185A; border-bottom: 2px solid #0098BB; padding-bottom: 8px;">
              New Career Application — Atharva Advisors
            </h2>
            <p><strong>Full Name:</strong> ${escapeHtml(fullName)}</p>
            <p><strong>Email:</strong> ${escapeHtml(email)}</p>
            <p><strong>Mobile:</strong> ${escapeHtml(phone)}</p>
            <p><strong>Domain of Interest:</strong> ${escapeHtml(domain)}</p>
            <p><strong>Years of Experience:</strong> ${escapeHtml(experience)}</p>
            <p><strong>LinkedIn:</strong> ${escapeHtml(linkedinUrl)}</p>
            ${
              note
                ? `<p><strong>Cover Note:</strong></p><div style="background: #F3F5F4; padding: 14px; border-radius: 8px; white-space: pre-wrap;">${escapeHtml(note)}</div>`
                : ""
            }
          </div>
        `,
        ...(attachments.length > 0 ? { attachments } : {}),
      }),
    });

    if (!res.ok) {
      const errData = await res.json().catch(() => ({}));
      return NextResponse.json(
        { error: errData.message || "Failed to send application email." },
        { status: 502 }
      );
    }

    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json(
      { error: "Failed to process application." },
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
