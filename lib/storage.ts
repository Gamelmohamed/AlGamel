import { promises as fs } from 'fs';
import path from 'path';
import { DEFAULT_PRODUCTS, type Product, type AvailabilityStatus } from './products-data';

const DATA_DIR = path.join(process.cwd(), 'data');
const PRODUCTS_FILE = path.join(DATA_DIR, 'products.json');
const RFQS_FILE = path.join(DATA_DIR, 'rfqs.json');

export type RfqStatus =
  | 'New'
  | 'Contacted'
  | 'Quotation Sent'
  | 'Negotiation'
  | 'Won'
  | 'Lost';

export interface RfqRecord {
  id: string;
  reference: string;
  fullName: string;
  companyName: string;
  email: string;
  country: string;
  whatsapp: string;
  product: string;
  quantity: string;
  packaging: string;
  destinationPort: string;
  deliveryDate: string;
  additionalNotes: string;
  locale: string;
  source: string;
  status: RfqStatus;
  createdAt: string;
}

async function ensureDataDir() {
  await fs.mkdir(DATA_DIR, { recursive: true });
}

export async function readProducts(): Promise<Product[]> {
  try {
    const raw = await fs.readFile(PRODUCTS_FILE, 'utf-8');
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed) && parsed.length > 0) {
      return parsed;
    }
  } catch {
    // Fall back to default products if file is missing or unavailable
  }
  try {
    await ensureDataDir();
    await fs.writeFile(PRODUCTS_FILE, JSON.stringify(DEFAULT_PRODUCTS, null, 2), 'utf-8');
  } catch {
    // Read-only serverless filesystem (e.g. Vercel) — safe to ignore
  }
  return DEFAULT_PRODUCTS;
}

export async function getProductBySlug(slug: string): Promise<Product | undefined> {
  const products = await readProducts();
  return products.find((p) => p.slug === slug);
}

export async function updateProductRecord(
  slug: string,
  patch: Partial<{
    availability: AvailabilityStatus;
    seasonMonths: number[];
    moq: Product['moq'];
    packaging: Product['packaging'];
    varieties: Product['varieties'];
    seasonLabel: Product['seasonLabel'];
  }>
): Promise<Product | null> {
  const products = await readProducts();
  const idx = products.findIndex((p) => p.slug === slug);
  if (idx === -1) return null;
  products[idx] = { ...products[idx], ...patch };
  await fs.writeFile(PRODUCTS_FILE, JSON.stringify(products, null, 2), 'utf-8');
  return products[idx];
}

export async function readRfqs(): Promise<RfqRecord[]> {
  await ensureDataDir();
  try {
    const raw = await fs.readFile(RFQS_FILE, 'utf-8');
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export async function createRfq(
  input: Omit<RfqRecord, 'id' | 'reference' | 'status' | 'createdAt'>
): Promise<RfqRecord> {
  const rfqs = await readRfqs();
  const num = String(rfqs.length + 101).padStart(4, '0');
  const year = new Date().getFullYear();
  const record: RfqRecord = {
    ...input,
    id: crypto.randomUUID(),
    reference: `ALG-${year}-${num}`,
    status: 'New',
    createdAt: new Date().toISOString(),
  };
  rfqs.unshift(record);
  await fs.writeFile(RFQS_FILE, JSON.stringify(rfqs, null, 2), 'utf-8');
  return record;
}

export async function updateRfqStatus(id: string, status: RfqStatus): Promise<RfqRecord | null> {
  const rfqs = await readRfqs();
  const idx = rfqs.findIndex((r) => r.id === id);
  if (idx === -1) return null;
  rfqs[idx] = { ...rfqs[idx], status };
  await fs.writeFile(RFQS_FILE, JSON.stringify(rfqs, null, 2), 'utf-8');
  return rfqs[idx];
}
