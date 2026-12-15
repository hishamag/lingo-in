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

type TestReviewRow = {
  id: number;
  level: string;
  question: string;
  studentAnswer: string;
  correctAnswer: string;
  isCorrect: boolean;
};

type TestLevelStat = {
  level: string;
  correct: number;
  total: number;
};

type TestReviewPayload = {
  scoreText: string;
  recommendedLevel: string;
  levelStats: TestLevelStat[];
  rows: TestReviewRow[];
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
  academyTagline?: string | null;
  submittedAt?: string | null;
  attachments?: EmailAttachment[] | null;
  testReview?: TestReviewPayload | null;
  website?: string | null;
  turnstileToken?: string | null;
  formDurationMs?: number | null;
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

function sanitizeTestReview(raw: unknown): TestReviewPayload | null {
  if (!raw || typeof raw !== 'object') return null;
  const obj = raw as {
    scoreText?: unknown;
    recommendedLevel?: unknown;
    levelStats?: unknown;
    rows?: unknown;
  };
  if (!Array.isArray(obj.rows) || obj.rows.length === 0) return null;

  const levelStats: TestLevelStat[] = Array.isArray(obj.levelStats)
    ? obj.levelStats.slice(0, 10).map((stat) => {
        const s = (stat && typeof stat === 'object' ? stat : {}) as Record<string, unknown>;
        return {
          level: String(s.level ?? '').trim().slice(0, 16),
          correct: Number(s.correct ?? 0) || 0,
          total: Number(s.total ?? 0) || 0,
        };
      })
    : [];

  const rows: TestReviewRow[] = obj.rows.slice(0, 100).map((row, idx) => {
    const r = (row && typeof row === 'object' ? row : {}) as Record<string, unknown>;
    return {
      id: Number(r.id ?? idx + 1) || idx + 1,
      level: String(r.level ?? '').trim().slice(0, 16),
      question: String(r.question ?? '').trim().slice(0, 400),
      studentAnswer: String(r.studentAnswer ?? '—').trim().slice(0, 200),
      correctAnswer: String(r.correctAnswer ?? '—').trim().slice(0, 200),
      isCorrect: Boolean(r.isCorrect),
    };
  });

  return {
    scoreText: String(obj.scoreText ?? '').trim().slice(0, 100),
    recommendedLevel: String(obj.recommendedLevel ?? '').trim().slice(0, 80),
    levelStats,
    rows,
  };
}

function renderTestReviewHtml(review: TestReviewPayload): string {
  const levelStatsHtml = review.levelStats.length
    ? `
      <div style="margin-top: 20px;">
        <p style="margin: 0 0 8px; font-size: 12px; font-weight: bold; text-transform: uppercase; letter-spacing: 0.06em; color: #0b2d5b;">Score Breakdown by Level</p>
        <table style="width: 100%; border-collapse: collapse; background: #ffffff; border: 1px solid #dcebef;">
          <tr>
            ${review.levelStats
              .map(
                (stat) => `
              <td style="padding: 10px 8px; text-align: center; border: 1px solid #dcebef;">
                <div style="font-size: 11px; font-weight: bold; color: #64748b;">${escapeHtml(stat.level)}</div>
                <div style="font-size: 15px; font-weight: bold; color: #0b2d5b; margin-top: 2px;">${stat.correct} / ${stat.total}</div>
              </td>`,
              )
              .join('')}
          </tr>
        </table>
      </div>
    `
    : '';

  const rowsHtml = review.rows
    .map((row, idx) => {
      const bg = idx % 2 === 0 ? '#ffffff' : '#f8fbfc';
      const studentColor = row.isCorrect ? '#047857' : '#be123c';
      const statusBadge = row.isCorrect
        ? '<span style="display: inline-block; padding: 3px 8px; border-radius: 999px; background: #d1fae5; color: #065f46; font-size: 11px; font-weight: bold;">Correct</span>'
        : '<span style="display: inline-block; padding: 3px 8px; border-radius: 999px; background: #ffe4e6; color: #9f1239; font-size: 11px; font-weight: bold;">Wrong</span>';

      return `
        <tr style="background: ${bg};">
          <td style="padding: 8px 10px; border: 1px solid #dcebef; font-size: 12px; font-weight: bold; color: #0b2d5b; text-align: center; white-space: nowrap;">${row.id}</td>
          <td style="padding: 8px 8px; border: 1px solid #dcebef; font-size: 11px; font-weight: bold; color: #0b2d5b; text-align: center; white-space: nowrap;">${escapeHtml(row.level)}</td>
          <td style="padding: 8px 10px; border: 1px solid #dcebef; font-size: 12px; color: #1e293b; line-height: 1.45;">${escapeHtml(row.question)}</td>
          <td style="padding: 8px 10px; border: 1px solid #dcebef; font-size: 12px; font-weight: bold; color: ${studentColor};">${escapeHtml(row.studentAnswer)}</td>
          <td style="padding: 8px 10px; border: 1px solid #dcebef; font-size: 12px; font-weight: bold; color: #047857;">${escapeHtml(row.correctAnswer)}</td>
          <td style="padding: 8px 8px; border: 1px solid #dcebef; text-align: center; white-space: nowrap;">${statusBadge}</td>
        </tr>
      `;
    })
    .join('');

  return `
    ${levelStatsHtml}
    <div style="margin-top: 22px;">
      <p style="margin: 0 0 8px; font-size: 12px; font-weight: bold; text-transform: uppercase; letter-spacing: 0.06em; color: #0b2d5b;">Questions &amp; Student Answers Summary (${review.rows.length} Questions)</p>
      <table style="width: 100%; border-collapse: collapse; background: #ffffff; border: 1px solid #dcebef;">
        <thead>
          <tr style="background: #0b2d5b; color: #ffffff;">
            <th style="padding: 10px; border: 1px solid #0b2d5b; font-size: 11px; text-align: center;">#</th>
            <th style="padding: 10px 8px; border: 1px solid #0b2d5b; font-size: 11px; text-align: center;">Level</th>
            <th style="padding: 10px; border: 1px solid #0b2d5b; font-size: 11px; text-align: left;">Question</th>
            <th style="padding: 10px; border: 1px solid #0b2d5b; font-size: 11px; text-align: left;">Student Answer</th>
            <th style="padding: 10px; border: 1px solid #0b2d5b; font-size: 11px; text-align: left;">Correct Answer</th>
            <th style="padding: 10px 8px; border: 1px solid #0b2d5b; font-size: 11px; text-align: center;">Result</th>
          </tr>
        </thead>
        <tbody>
          ${rowsHtml}
        </tbody>
      </table>
    </div>
  `;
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
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization, Cache-Control');
  res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate, max-age=0');
  res.setHeader('Pragma', 'no-cache');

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
    const academyTagline = String(body.academyTagline ?? '').trim().slice(0, 120) || 'Online German Academy';
    const rawSubmittedAt = String(body.submittedAt ?? '').trim().slice(0, 64);
    const parsedSubmittedAt = rawSubmittedAt ? new Date(rawSubmittedAt) : new Date();
    const formattedSubmittedAt = Number.isNaN(parsedSubmittedAt.getTime())
      ? new Date().toISOString().replace('T', ' ').slice(0, 19) + ' UTC'
      : parsedSubmittedAt.toISOString().replace('T', ' ').slice(0, 19) + ' UTC';
    const attachments = sanitizeAttachments(body.attachments);
    const testReview = sanitizeTestReview(body.testReview);
    const honeypot = String(body.website ?? '').trim();
    const turnstileToken = String(body.turnstileToken ?? '').trim().slice(0, 4096);
    const formDurationMs = typeof body.formDurationMs === 'number' ? body.formDurationMs : null;

    if (honeypot.length > 0) {
      res.status(400).json({ error: 'Verification failed' });
      return;
    }

    if (formDurationMs !== null && formDurationMs < 1200) {
      res.status(400).json({ error: 'Verification failed' });
      return;
    }

    const isDirectBookingForm = attachments.length === 0 && !testReview;
    const turnstileSecretKey = (env.TURNSTILE_SECRET_KEY ?? '').trim();

    if (isDirectBookingForm && !turnstileToken) {
      res.status(400).json({ error: 'Human verification required' });
      return;
    }

    if (turnstileSecretKey && (isDirectBookingForm || turnstileToken)) {
      if (!turnstileToken || turnstileToken.startsWith('human-verified-')) {
        res.status(403).json({ error: 'Human verification failed' });
        return;
      }

      const verifyRes = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams({
          secret: turnstileSecretKey,
          response: turnstileToken,
        }).toString(),
      }).catch(() => null);

      const verifyJson = verifyRes
        ? ((await verifyRes.json().catch(() => null)) as { success?: boolean } | null)
        : null;

      if (!verifyRes?.ok || !verifyJson?.success) {
        res.status(403).json({ error: 'Human verification failed' });
        return;
      }
    }

    if (!name || (!phone && !email)) {
      res.status(400).json({ error: 'Missing required fields' });
      return;
    }

    const containerMaxWidth = testReview ? '820px' : '600px';
    const testReviewHtml = testReview ? renderTestReviewHtml(testReview) : '';

    const emailHtml = `
      <div style="font-family: Arial, sans-serif; max-width: ${containerMaxWidth}; margin: 0 auto; padding: 24px;">
        <div style="background: #0b2d5b; color: white; padding: 24px; border-radius: 12px 12px 0 0;">
          <h1 style="margin: 0; font-size: 22px;">${escapeHtml(customHeading)}</h1>
          <p style="margin: 8px 0 0; color: #8ff4e8;">Lingoin · ${escapeHtml(academyTagline)}</p>
        </div>
        <div style="background: #f7fbfc; padding: 24px; border: 1px solid #dcebef; border-radius: 0 0 12px 12px;">
          <table style="width: 100%; border-collapse: collapse;">
            <tr><td style="padding: 8px 0; font-weight: bold; color: #0b2d5b; width: 150px;">Name / Contact:</td><td style="padding: 8px 0; color: #374151;">${escapeHtml(name)}</td></tr>
            ${phone ? `<tr><td style="padding: 8px 0; font-weight: bold; color: #0b2d5b;">Phone / WhatsApp:</td><td style="padding: 8px 0; color: #374151;">${escapeHtml(phone)}</td></tr>` : ''}
            ${email ? `<tr><td style="padding: 8px 0; font-weight: bold; color: #0b2d5b;">Email:</td><td style="padding: 8px 0; color: #374151;">${escapeHtml(email)}</td></tr>` : ''}
            ${language ? `<tr><td style="padding: 8px 0; font-weight: bold; color: #0b2d5b;">Language:</td><td style="padding: 8px 0; color: #374151;">${escapeHtml(language)}</td></tr>` : ''}
            ${packageName ? `<tr><td style="padding: 8px 0; font-weight: bold; color: #0b2d5b;">Course / Package:</td><td style="padding: 8px 0; color: #374151;">${escapeHtml(packageName)}</td></tr>` : ''}
            ${currentLevel ? `<tr><td style="padding: 8px 0; font-weight: bold; color: #0b2d5b;">Level / Score:</td><td style="padding: 8px 0; font-weight: bold; color: #0d8e83;">${escapeHtml(currentLevel)}</td></tr>` : ''}
            ${classTime ? `<tr><td style="padding: 8px 0; font-weight: bold; color: #0b2d5b;">Preferred time:</td><td style="padding: 8px 0; color: #374151;">${escapeHtml(classTime)}</td></tr>` : ''}
            ${attachments.length > 0 ? `<tr><td style="padding: 8px 0; font-weight: bold; color: #0b2d5b;">Attachment:</td><td style="padding: 8px 0; color: #0d8e83; font-weight: bold;">${attachments.map((a) => escapeHtml(a.filename)).join(', ')}</td></tr>` : ''}
            ${!testReview && message ? `<tr><td style="padding: 8px 0; font-weight: bold; color: #0b2d5b; vertical-align: top;">Details:</td><td style="padding: 8px 0; color: #374151; white-space: pre-wrap;">${escapeHtml(message)}</td></tr>` : ''}
            <tr><td style="padding: 8px 0; font-weight: bold; color: #64748b; font-size: 12px;">Submitted:</td><td style="padding: 8px 0; color: #64748b; font-size: 12px;">${escapeHtml(formattedSubmittedAt)}</td></tr>
          </table>
          ${testReviewHtml}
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
