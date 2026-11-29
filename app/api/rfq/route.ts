import { NextResponse } from 'next/server';
import { createRfq, readRfqs, updateRfqStatus, type RfqStatus } from '@/lib/storage';
import { isAdminAuthorized } from '@/lib/admin-auth';

const VALID_STATUSES: RfqStatus[] = [
  'New',
  'Contacted',
  'Quotation Sent',
  'Negotiation',
  'Won',
  'Lost',
];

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
    const required = ['fullName', 'companyName', 'email', 'country', 'product', 'quantity'];
    for (const field of required) {
      if (!body[field] || String(body[field]).trim().length === 0) {
        return NextResponse.json(
          { error: `Missing required field: ${field}` },
          { status: 400 }
        );
      }
    }

    const emailStr = String(body.email).trim();
    if (!emailStr.includes('@') || !emailStr.includes('.')) {
      return NextResponse.json({ error: 'Invalid email address' }, { status: 400 });
    }

    const record = await createRfq({
      fullName: String(body.fullName).trim(),
      companyName: String(body.companyName).trim(),
      email: emailStr,
      country: String(body.country).trim(),
      whatsapp: String(body.whatsapp || '').trim(),
      product: String(body.product).trim(),
      quantity: String(body.quantity).trim(),
      packaging: String(body.packaging || '').trim(),
      destinationPort: String(body.destinationPort || '').trim(),
      deliveryDate: String(body.deliveryDate || '').trim(),
      additionalNotes: String(body.additionalNotes || '').trim(),
      locale: String(body.locale || 'en'),
      source: String(body.source || 'website-rfq'),
    });

    return NextResponse.json({ success: true, inquiry: record }, { status: 201 });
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
