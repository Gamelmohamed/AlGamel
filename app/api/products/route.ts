import { NextResponse } from 'next/server';
import { readProducts, updateProductRecord } from '@/lib/storage';
import { isAdminAuthorized } from '@/lib/admin-auth';
import type { AvailabilityStatus } from '@/lib/products-data';

const VALID_AVAILABILITY: AvailabilityStatus[] = ['in_season', 'upcoming', 'off_season'];

export async function GET() {
  const products = await readProducts();
  return NextResponse.json({ products });
}

export async function PATCH(req: Request) {
  if (!isAdminAuthorized(req)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  try {
    const body = await req.json();
    const { slug, availability, seasonMonths, moq, packaging, varieties, seasonLabel } = body;
    if (!slug) {
      return NextResponse.json({ error: 'Missing product slug' }, { status: 400 });
    }
    const patch: Parameters<typeof updateProductRecord>[1] = {};
    if (availability && VALID_AVAILABILITY.includes(availability)) {
      patch.availability = availability;
    }
    if (Array.isArray(seasonMonths)) {
      patch.seasonMonths = seasonMonths.filter((m) => Number.isInteger(m) && m >= 1 && m <= 12);
    }
    if (moq) patch.moq = moq;
    if (packaging) patch.packaging = packaging;
    if (varieties) patch.varieties = varieties;
    if (seasonLabel) patch.seasonLabel = seasonLabel;

    const updated = await updateProductRecord(String(slug), patch);
    if (!updated) {
      return NextResponse.json({ error: 'Product not found' }, { status: 404 });
    }
    return NextResponse.json({ success: true, product: updated });
  } catch {
    return NextResponse.json({ error: 'Invalid request payload' }, { status: 400 });
  }
}
