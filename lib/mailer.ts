import nodemailer from 'nodemailer';
import type { RfqRecord } from './storage';

const DEFAULT_RFQ_RECIPIENT = 'export@al-gamel.com';

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export interface EmailSendResult {
  sent: boolean;
  skipped?: boolean;
  error?: string;
}

/**
 * Sends an RFQ notification email via SMTP (defaults to Spaceship Spacemail SMTP).
 */
export async function sendRfqEmail(record: RfqRecord): Promise<EmailSendResult> {
  const user = process.env.SMTP_USER?.trim();
  const pass = process.env.SMTP_PASS?.trim();

  if (!user || !pass) {
    return {
      sent: false,
      skipped: true,
      error: 'SMTP_USER or SMTP_PASS is not configured',
    };
  }

  const host = (process.env.SMTP_HOST || 'mail.spacemail.com').trim();
  const port = Number(process.env.SMTP_PORT || '465');
  const to = (process.env.RFQ_TO_EMAIL || DEFAULT_RFQ_RECIPIENT).trim();

  const transporter = nodemailer.createTransport({
    host,
    port,
    secure: port === 465,
    auth: { user, pass },
  });

  const rows: Array<[string, string]> = [
    ['Reference', record.reference],
    ['Full Name', record.fullName || '-'],
    ['Company', record.companyName],
    ['Email', record.email],
    ['WhatsApp / Phone', record.whatsapp || '-'],
    ['Country', record.country || '-'],
    ['Product', record.product || '-'],
    ['Quantity', record.quantity || '-'],
    ['Packaging', record.packaging || '-'],
    ['Destination Port', record.destinationPort || '-'],
    ['Delivery Date', record.deliveryDate || '-'],
    ['Language', record.locale],
    ['Additional Notes', record.additionalNotes || '-'],
    ['Submitted At', record.createdAt],
  ];

  const text = rows.map(([label, val]) => `${label}: ${val}`).join('\n');

  const htmlRows = rows
    .map(
      ([label, val]) => `
        <tr>
          <td style="padding:8px 12px;border:1px solid #e2e8f0;font-weight:600;background:#f8fafc;width:180px;">${escapeHtml(label)}</td>
          <td style="padding:8px 12px;border:1px solid #e2e8f0;">${escapeHtml(val)}</td>
        </tr>`
    )
    .join('');

  const html = `
    <div style="font-family:Arial,sans-serif;max-width:640px;margin:0 auto;color:#1e293b;">
      <h2 style="color:#173D2B;margin-bottom:16px;">New RFQ Inquiry (${escapeHtml(record.reference)})</h2>
      <table style="border-collapse:collapse;width:100%;font-size:14px;">
        ${htmlRows}
      </table>
    </div>
  `;

  try {
    await transporter.sendMail({
      from: `"AL-GAMEL Website" <${user}>`,
      to,
      replyTo: record.email,
      subject: `New RFQ [${record.reference}] - ${record.product || 'General Inquiry'} (${record.companyName})`,
      text,
      html,
    });
    return { sent: true };
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Unknown SMTP error';
    return { sent: false, error: message };
  }
}
