import { NextResponse } from 'next/server';
import { createRfq, readRfqs, updateRfqStatus, type RfqRecord, type RfqStatus } from '@/lib/storage';
import { isAdminAuthorized } from '@/lib/admin-auth';
import { sendRfqEmail } from '@/lib/mailer';

const VALID_STATUSES: RfqStatus[] = [
  'New',
  'Contacted',
  'Quotation Sent',
  'Negotiation',
  'Won',
  'Lost',
];

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const RATE_WINDOW_MS = 15 * 60 * 1000; // 15 minutes
const RATE_MAX_REQUESTS = 5;
const rateBuckets = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const timestamps = (rateBuckets.get(ip) || []).filter((ts) => now - ts < RATE_WINDOW_MS);
  if (timestamps.length >= RATE_MAX_REQUESTS) {
    rateBuckets.set(ip, timestamps);
    return true;
  }
  timestamps.push(now);
  rateBuckets.set(ip, timestamps);
  // Keep memory bounded across long-lived warm serverless instances
  if (rateBuckets.size > 1000) {
    for (const [key, list] of rateBuckets.entries()) {
      if (list.every((ts) => now - ts >= RATE_WINDOW_MS)) rateBuckets.delete(key);
    }
  }
  return false;
}

function getClientIp(req: Request): string {
  const forwarded = req.headers.get('x-forwarded-for');
  if (forwarded) return forwarded.split(',')[0].trim();
  return req.headers.get('x-real-ip') || 'unknown';
}

function cleanField(value: unknown, maxLen = 200): string {
  return String(value || '').trim().slice(0, maxLen);
}

export async function GET(req: Request) {
  if (!isAdminAuthorized(req)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  const rfqs = await readRfqs();
  return NextResponse.json({ rfqs });
}

export async function POST(req: Request) {
  try {
    const body = await req.json();

    // Honeypot check: bots fill the invisible `website` field
    if (body.website && String(body.website).trim().length > 0) {
      return NextResponse.json(
        {
          success: true,
          inquiry: { reference: `ALG-${new Date().getFullYear()}-0000` },
          emailSent: false,
        },
        { status: 201 }
      );
    }

    const ip = getClientIp(req);
    if (isRateLimited(ip)) {
      return NextResponse.json(
        { error: 'Too many inquiries submitted. Please wait a few minutes and try again.' },
        { status: 429 }
      );
    }

    const required = ['companyName', 'email'];
    for (const field of required) {
      if (!body[field] || String(body[field]).trim().length === 0) {
        return NextResponse.json(
          { error: `Missing required field: ${field}` },
          { status: 400 }
        );
      }
    }

    const emailStr = cleanField(body.email, 254);
    if (!EMAIL_RE.test(emailStr)) {
      return NextResponse.json({ error: 'Invalid email address' }, { status: 400 });
    }

    const payload = {
      fullName: cleanField(body.fullName, 120),
      companyName: cleanField(body.companyName, 160),
      email: emailStr,
      country: cleanField(body.country, 100),
      whatsapp: cleanField(body.whatsapp, 40),
      product: cleanField(body.product, 120),
      quantity: cleanField(body.quantity, 100),
      packaging: cleanField(body.packaging, 160),
      destinationPort: cleanField(body.destinationPort, 120),
      deliveryDate: cleanField(body.deliveryDate, 60),
      additionalNotes: cleanField(body.additionalNotes, 2000),
      locale: cleanField(body.locale || 'en', 10),
      source: cleanField(body.source || 'website-rfq', 80),
    };

    let record: RfqRecord;
    let savedToFile = false;
    try {
      record = await createRfq(payload);
      savedToFile = true;
    } catch (err) {
      console.warn('Could not persist RFQ to local JSON file:', err);
      const year = new Date().getFullYear();
      const rand = String(Math.floor(1000 + Math.random() * 9000));
      record = {
        ...payload,
        id: crypto.randomUUID(),
        reference: `ALG-${year}-${rand}`,
        status: 'New',
        createdAt: new Date().toISOString(),
      };
    }

    const emailResult = await sendRfqEmail(record);
    if (!emailResult.sent) {
      console.error('Failed to send RFQ email:', emailResult.error);
      if (!savedToFile) {
        return NextResponse.json(
          { error: 'Unable to deliver inquiry right now. Please try again later.' },
          { status: 500 }
        );
      }
    }

    return NextResponse.json(
      { success: true, inquiry: record, emailSent: emailResult.sent },
      { status: 201 }
    );
  } catch {
    return NextResponse.json({ error: 'Invalid request payload' }, { status: 400 });
  }
}

export async function PATCH(req: Request) {
  if (!isAdminAuthorized(req)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  try {
    const body = await req.json();
    const { id, status } = body;
    if (!id || !VALID_STATUSES.includes(status)) {
      return NextResponse.json({ error: 'Invalid id or status' }, { status: 400 });
    }
    const updated = await updateRfqStatus(String(id), status);
    if (!updated) {
      return NextResponse.json({ error: 'Inquiry not found' }, { status: 404 });
    }
    return NextResponse.json({ success: true, inquiry: updated });
  } catch {
    return NextResponse.json({ error: 'Invalid request payload' }, { status: 400 });
  }
}
