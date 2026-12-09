const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization, X-Client-Info, Apikey",
};

const RESEND_API_KEY = Deno.env.get("RESEND_API_KEY");
const DEFAULT_TO_EMAILS = ["info@lingo-in.com", "agouramhicham@gmail.com"];
const DEFAULT_FROM_EMAIL = "Lingo-In Booking <info@lingo-in.com>";
const SANDBOX_FROM_EMAIL = "Lingo-In Booking <onboarding@resend.dev>";

function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

async function sendViaResend(
  apiKey: string,
  payload: {
    from: string;
    to: string[];
    reply_to?: string;
    subject: string;
    html: string;
  },
) {
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });
  const details = res.ok ? "" : await res.text().catch(() => "");
  return { ok: res.ok, status: res.status, details };
}

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { status: 200, headers: corsHeaders });
  }

  try {
    const body = await req.json();
    const name = String(body.name ?? "").trim();
    const email = String(body.email ?? "").trim();
    const phone = String(body.phone ?? "").trim();
    const language = String(body.language ?? "").trim();
    const packageName = String(body.packageName ?? "").trim();
    const currentLevel = String(body.currentLevel ?? "").trim();
    const classTime = String(body.classTime ?? "").trim();
    const message = String(body.message ?? "").trim();
    const customSubject = String(body.subject ?? "").trim();

    if (!name || (!phone && !email)) {
      return new Response(
        JSON.stringify({ error: "Missing required fields" }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    if (!RESEND_API_KEY) {
      return new Response(
        JSON.stringify({ error: "Email service not configured" }),
        { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    const emailHtml = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 24px;">
        <div style="background: #0b2d5b; color: white; padding: 24px; border-radius: 12px 12px 0 0;">
          <h1 style="margin: 0; font-size: 22px;">New Booking Request</h1>
          <p style="margin: 8px 0 0; color: #8ff4e8;">Lingoin Online-Deutschakademie</p>
        </div>
        <div style="background: #f7fbfc; padding: 24px; border: 1px solid #dcebef; border-radius: 0 0 12px 12px;">
          <table style="width: 100%; border-collapse: collapse;">
            <tr><td style="padding: 8px 0; font-weight: bold; color: #0b2d5b; width: 140px;">Name:</td><td style="padding: 8px 0; color: #374151;">${escapeHtml(name)}</td></tr>
            ${phone ? `<tr><td style="padding: 8px 0; font-weight: bold; color: #0b2d5b;">Phone:</td><td style="padding: 8px 0; color: #374151;">${escapeHtml(phone)}</td></tr>` : ""}
            ${email ? `<tr><td style="padding: 8px 0; font-weight: bold; color: #0b2d5b;">Email:</td><td style="padding: 8px 0; color: #374151;">${escapeHtml(email)}</td></tr>` : ""}
            ${language ? `<tr><td style="padding: 8px 0; font-weight: bold; color: #0b2d5b;">Language:</td><td style="padding: 8px 0; color: #374151;">${escapeHtml(language)}</td></tr>` : ""}
            ${packageName ? `<tr><td style="padding: 8px 0; font-weight: bold; color: #0b2d5b;">Course / Package:</td><td style="padding: 8px 0; color: #374151;">${escapeHtml(packageName)}</td></tr>` : ""}
            ${currentLevel ? `<tr><td style="padding: 8px 0; font-weight: bold; color: #0b2d5b;">Level:</td><td style="padding: 8px 0; color: #374151;">${escapeHtml(currentLevel)}</td></tr>` : ""}
            ${classTime ? `<tr><td style="padding: 8px 0; font-weight: bold; color: #0b2d5b;">Preferred time:</td><td style="padding: 8px 0; color: #374151;">${escapeHtml(classTime)}</td></tr>` : ""}
            ${message ? `<tr><td style="padding: 8px 0; font-weight: bold; color: #0b2d5b; vertical-align: top;">Notes:</td><td style="padding: 8px 0; color: #374151; white-space: pre-wrap;">${escapeHtml(message)}</td></tr>` : ""}
          </table>
        </div>
        <p style="text-align: center; color: #94a3b8; font-size: 12px; margin-top: 16px;">Submitted from the Lingoin website.</p>
      </div>
    `;

    const configuredTo = (Deno.env.get("BOOKING_TO_EMAIL") ?? "")
      .split(",")
      .map((item) => item.trim())
      .filter(Boolean);
    const primaryRecipients = configuredTo.length > 0 ? configuredTo : DEFAULT_TO_EMAILS;
    const primaryFrom = Deno.env.get("BOOKING_FROM_EMAIL")?.trim() || DEFAULT_FROM_EMAIL;
    const subject = customSubject || `New booking request from ${name}`;
    const replyTo = email.includes("@") ? email : undefined;

    let result = await sendViaResend(RESEND_API_KEY, {
      from: primaryFrom,
      to: primaryRecipients,
      reply_to: replyTo,
      subject,
      html: emailHtml,
    });

    if (!result.ok && result.status >= 400 && result.status < 500) {
      for (const fallbackRecipient of ["agouramhicham@gmail.com", "info@lingo-in.com"]) {
        result = await sendViaResend(RESEND_API_KEY, {
          from: SANDBOX_FROM_EMAIL,
          to: [fallbackRecipient],
          reply_to: replyTo,
          subject,
          html: emailHtml,
        });
        if (result.ok) break;
      }
    }

    if (!result.ok) {
      return new Response(
        JSON.stringify({ error: "Failed to send email", details: result.details }),
        { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    return new Response(
      JSON.stringify({ success: true }),
      { headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  } catch (err) {
    return new Response(
      JSON.stringify({ error: err instanceof Error ? err.message : "Unexpected error" }),
      { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  }
});
