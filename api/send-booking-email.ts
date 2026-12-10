type RequestLike = {
  method?: string;
  body?: unknown;
  [Symbol.asyncIterator]?: () => AsyncIterator<Uint8Array | string>;
};

type ResponseLike = {
  status: (code: number) => ResponseLike;
  json: (payload: unknown) => void;
  setHeader: (name: string, value: string) => void;
  end: (chunk?: string) => void;
};

type EmailAttachment = {
  filename: string;
  content: string;
};

type BookingPayload = {
  name?: string;
  email?: string | null;
  phone?: string | null;
  language?: string;
  packageName?: string | null;
  currentLevel?: string | null;
  classTime?: string | null;
  message?: string | null;
  subject?: string | null;
  heading?: string | null;
  attachments?: EmailAttachment[] | null;
};

const TO_EMAIL = 'info@lingo-in.com';
const FROM_EMAIL = 'info@lingo-in.com';
const MAX_ATTACHMENT_BASE64_LENGTH = 5_000_000;

function getEnv(): Record<string, string | undefined> {
  return (globalThis as { process?: { env?: Record<string, string | undefined> } }).process?.env ?? {};
}

function escapeHtml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function sanitizeAttachments(raw: unknown): EmailAttachment[] {
  if (!Array.isArray(raw)) return [];
  const valid: EmailAttachment[] = [];
  for (const item of raw.slice(0, 3)) {
    if (!item || typeof item !== 'object') continue;
    const record = item as { filename?: unknown; content?: unknown };
    const filename = String(record.filename ?? '')
      .replace(/[^\w.\- ()]/g, '_')
      .trim()
      .slice(0, 160);
    const content = String(record.content ?? '').replace(/\s+/g, '');
    if (!filename || !content || content.length > MAX_ATTACHMENT_BASE64_LENGTH) continue;
    valid.push({ filename, content });
  }
  return valid;
}

async function parseJsonBody(req: RequestLike): Promise<BookingPayload> {
  if (req.body && typeof req.body === 'object') {
    return req.body as BookingPayload;
  }
  if (typeof req.body === 'string' && req.body.trim()) {
    return JSON.parse(req.body) as BookingPayload;
  }
  if (req[Symbol.asyncIterator]) {
    const chunks: string[] = [];
    for await (const chunk of req as AsyncIterable<Uint8Array | string>) {
      chunks.push(typeof chunk === 'string' ? chunk : new TextDecoder().decode(chunk));
    }
    const raw = chunks.join('').trim();
    if (raw) {
      return JSON.parse(raw) as BookingPayload;
    }
  }
  return {};
}

async function sendViaResend(
  apiKey: string,
  payload: {
    from: string;
    to: string[];
    reply_to?: string;
    subject: string;
    html: string;
    attachments?: EmailAttachment[];
  },
): Promise<{ ok: boolean; status: number; details: string }> {
  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(payload),
  });
  const details = res.ok ? '' : await res.text().catch(() => '');
  return { ok: res.ok, status: res.status, details };
}

export default async function handler(req: RequestLike, res: ResponseLike) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');

  if (req.method === 'OPTIONS') {
    res.status(200).end();
    return;
  }

  if (req.method !== 'POST') {
    res.status(405).json({ error: 'Method not allowed' });
    return;
  }

  try {
    const env = getEnv();
    const resendApiKey = env.RESEND_API_KEY;
    if (!resendApiKey) {
      res.status(500).json({ error: 'Email service not configured' });
      return;
    }

    const body = await parseJsonBody(req);
    const name = String(body.name ?? '').trim();
    const email = String(body.email ?? '').trim();
    const phone = String(body.phone ?? '').trim();
    const language = String(body.language ?? '').trim();
    const packageName = String(body.packageName ?? '').trim();
    const currentLevel = String(body.currentLevel ?? '').trim();
    const classTime = String(body.classTime ?? '').trim();
    const message = String(body.message ?? '').trim();
    const customSubject = String(body.subject ?? '').trim();
    const customHeading = String(body.heading ?? '').trim() || 'New Booking Request';
    const attachments = sanitizeAttachments(body.attachments);

    if (!name || (!phone && !email)) {
      res.status(400).json({ error: 'Missing required fields' });
      return;
    }

    const emailHtml = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 24px;">
        <div style="background: #0b2d5b; color: white; padding: 24px; border-radius: 12px 12px 0 0;">
          <h1 style="margin: 0; font-size: 22px;">${escapeHtml(customHeading)}</h1>
          <p style="margin: 8px 0 0; color: #8ff4e8;">Lingoin Online-Deutschakademie</p>
        </div>
        <div style="background: #f7fbfc; padding: 24px; border: 1px solid #dcebef; border-radius: 0 0 12px 12px;">
          <table style="width: 100%; border-collapse: collapse;">
            <tr><td style="padding: 8px 0; font-weight: bold; color: #0b2d5b; width: 140px;">Name:</td><td style="padding: 8px 0; color: #374151;">${escapeHtml(name)}</td></tr>
            ${phone ? `<tr><td style="padding: 8px 0; font-weight: bold; color: #0b2d5b;">Phone:</td><td style="padding: 8px 0; color: #374151;">${escapeHtml(phone)}</td></tr>` : ''}
            ${email ? `<tr><td style="padding: 8px 0; font-weight: bold; color: #0b2d5b;">Email:</td><td style="padding: 8px 0; color: #374151;">${escapeHtml(email)}</td></tr>` : ''}
            ${language ? `<tr><td style="padding: 8px 0; font-weight: bold; color: #0b2d5b;">Language:</td><td style="padding: 8px 0; color: #374151;">${escapeHtml(language)}</td></tr>` : ''}
            ${packageName ? `<tr><td style="padding: 8px 0; font-weight: bold; color: #0b2d5b;">Course / Package:</td><td style="padding: 8px 0; color: #374151;">${escapeHtml(packageName)}</td></tr>` : ''}
            ${currentLevel ? `<tr><td style="padding: 8px 0; font-weight: bold; color: #0b2d5b;">Level:</td><td style="padding: 8px 0; color: #374151;">${escapeHtml(currentLevel)}</td></tr>` : ''}
            ${classTime ? `<tr><td style="padding: 8px 0; font-weight: bold; color: #0b2d5b;">Preferred time:</td><td style="padding: 8px 0; color: #374151;">${escapeHtml(classTime)}</td></tr>` : ''}
            ${attachments.length > 0 ? `<tr><td style="padding: 8px 0; font-weight: bold; color: #0b2d5b;">Attachment:</td><td style="padding: 8px 0; color: #0d8e83; font-weight: bold;">${attachments.map((a) => escapeHtml(a.filename)).join(', ')}</td></tr>` : ''}
            ${message ? `<tr><td style="padding: 8px 0; font-weight: bold; color: #0b2d5b; vertical-align: top;">Details:</td><td style="padding: 8px 0; color: #374151; white-space: pre-wrap;">${escapeHtml(message)}</td></tr>` : ''}
          </table>
        </div>
        <p style="text-align: center; color: #94a3b8; font-size: 12px; margin-top: 16px;">Submitted from the Lingoin website.</p>
      </div>
    `;

    const subject = customSubject || `New booking request from ${name}`;
    const replyTo = email.includes('@') ? email : undefined;

    const result = await sendViaResend(resendApiKey, {
      from: FROM_EMAIL,
      to: [TO_EMAIL],
      reply_to: replyTo,
      subject,
      html: emailHtml,
      ...(attachments.length > 0 ? { attachments } : {}),
    });

    if (!result.ok) {
      res.status(500).json({ error: 'Failed to send email', details: result.details });
      return;
    }

    res.status(200).json({ success: true });
  } catch (err) {
    res.status(500).json({ error: err instanceof Error ? err.message : 'Unexpected server error' });
  }
}
