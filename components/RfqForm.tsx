'use client';

import { useState } from 'react';
import { CheckCircle2, Send, AlertCircle } from 'lucide-react';
import type { Locale } from '@/lib/i18n';
import type { Dictionary } from '@/lib/dictionaries';
import { DEFAULT_PRODUCTS, getLocalized } from '@/lib/products-data';

interface RfqFormProps {
  locale: Locale;
  dict: Dictionary;
  defaultProductSlug?: string;
  source?: string;
}

export default function RfqForm({
  locale,
  dict,
  defaultProductSlug = '',
  source = 'website-rfq',
}: RfqFormProps) {
  const defaultProductName = defaultProductSlug
    ? getLocalized(
        DEFAULT_PRODUCTS.find((p) => p.slug === defaultProductSlug)?.name || {
          en: defaultProductSlug,
          ar: defaultProductSlug,
          ru: defaultProductSlug,
        },
        'en'
      )
    : '';

  const [form, setForm] = useState({
    fullName: '',
    companyName: '',
    email: '',
    country: '',
    whatsapp: '',
    product: defaultProductName,
    quantity: '',
    packaging: '',
    destinationPort: '',
    deliveryDate: '',
    additionalNotes: '',
    website: '', // Honeypot anti-spam field
  });

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [submittedRef, setSubmittedRef] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);

    try {
      const res = await fetch('/api/rfq', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, locale, source }),
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        setError(data.error || dict.rfqForm.errorGeneric);
      } else {
        setSubmittedRef(data.inquiry.reference);
      }
    } catch {
      setError(dict.rfqForm.errorGeneric);
    } finally {
      setSubmitting(false);
    }
  };

  if (submittedRef) {
    return (
      <div className="rounded-2xl border border-[#173D2B]/15 bg-white p-8 text-center shadow-sm">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#173D2B]/10 text-[#173D2B]">
          <CheckCircle2 className="h-8 w-8" />
        </div>
        <h3 className="mt-4 text-xl font-bold text-[#173D2B]">{dict.rfqForm.successTitle}</h3>
        <p className="mx-auto mt-2 max-w-md text-sm text-[#252B27]/80">
          {dict.rfqForm.successDesc}
        </p>
        <div className="mt-5 inline-block rounded-lg bg-[#F5F3EC] px-5 py-3">
          <div className="text-xs font-medium uppercase tracking-wider text-[#252B27]/60">
            {dict.rfqForm.refLabel}
          </div>
          <div className="mt-1 text-lg font-bold tracking-wide text-[#173D2B]" dir="ltr">
            {submittedRef}
          </div>
        </div>
        <div className="mt-6">
          <button
            type="button"
            onClick={() => {
              setSubmittedRef('');
              setForm((prev) => ({
                ...prev,
                quantity: '',
                packaging: '',
                destinationPort: '',
                deliveryDate: '',
                additionalNotes: '',
              }));
            }}
            className="rounded-lg border border-[#173D2B]/20 px-5 py-2 text-sm font-semibold text-[#173D2B] hover:bg-[#F5F3EC]"
          >
            {dict.rfqForm.submitAnother}
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl border border-[#173D2B]/10 bg-white p-6 shadow-sm sm:p-8"
    >
      <div className="mb-6">
        <h3 className="text-xl font-bold text-[#173D2B] sm:text-2xl">{dict.rfqForm.title}</h3>
        <p className="mt-1.5 text-sm text-[#252B27]/75">{dict.rfqForm.subtitle}</p>
      </div>

      {error && (
        <div className="mb-5 flex items-center gap-2 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          <AlertCircle className="h-4 w-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {/* Honeypot field hidden from real users to catch automated spam bots */}
      <div className="sr-only" aria-hidden="true">
        <label htmlFor="rfq-website">Website</label>
        <input
          id="rfq-website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={form.website}
          onChange={(e) => setForm({ ...form, website: e.target.value })}
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-[#252B27]/80">
            {dict.rfqForm.fullName}
          </label>
          <input
            type="text"
            value={form.fullName}
            onChange={(e) => setForm({ ...form, fullName: e.target.value })}
            placeholder={dict.rfqForm.fullNamePh}
            className="w-full rounded-lg border border-[#173D2B]/20 bg-[#F5F3EC]/40 px-3.5 py-2.5 text-sm text-[#252B27] outline-none focus:border-[#173D2B] focus:bg-white"
          />
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-[#252B27]/80">
            {dict.rfqForm.companyName} *
          </label>
          <input
            type="text"
            required
            value={form.companyName}
            onChange={(e) => setForm({ ...form, companyName: e.target.value })}
            placeholder={dict.rfqForm.companyNamePh}
            className="w-full rounded-lg border border-[#173D2B]/20 bg-[#F5F3EC]/40 px-3.5 py-2.5 text-sm text-[#252B27] outline-none focus:border-[#173D2B] focus:bg-white"
          />
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-[#252B27]/80">
            {dict.rfqForm.email} *
          </label>
          <input
            type="email"
            required
            dir="ltr"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            placeholder={dict.rfqForm.emailPh}
            className="w-full rounded-lg border border-[#173D2B]/20 bg-[#F5F3EC]/40 px-3.5 py-2.5 text-sm text-[#252B27] outline-none focus:border-[#173D2B] focus:bg-white"
          />
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-[#252B27]/80">
            {dict.rfqForm.whatsapp}
          </label>
          <input
            type="text"
            dir="ltr"
            value={form.whatsapp}
            onChange={(e) => setForm({ ...form, whatsapp: e.target.value })}
            placeholder={dict.rfqForm.whatsappPh}
            className="w-full rounded-lg border border-[#173D2B]/20 bg-[#F5F3EC]/40 px-3.5 py-2.5 text-sm text-[#252B27] outline-none focus:border-[#173D2B] focus:bg-white"
          />
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-[#252B27]/80">
            {dict.rfqForm.country}
          </label>
          <input
            type="text"
            value={form.country}
            onChange={(e) => setForm({ ...form, country: e.target.value })}
            placeholder={dict.rfqForm.countryPh}
            className="w-full rounded-lg border border-[#173D2B]/20 bg-[#F5F3EC]/40 px-3.5 py-2.5 text-sm text-[#252B27] outline-none focus:border-[#173D2B] focus:bg-white"
          />
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-[#252B27]/80">
            {dict.rfqForm.product}
          </label>
          <select
            value={form.product}
            onChange={(e) => setForm({ ...form, product: e.target.value })}
            className="w-full rounded-lg border border-[#173D2B]/20 bg-[#F5F3EC]/40 px-3.5 py-2.5 text-sm text-[#252B27] outline-none focus:border-[#173D2B] focus:bg-white"
          >
            <option value="">{dict.rfqForm.productPh}</option>
            {DEFAULT_PRODUCTS.map((p) => (
              <option key={p.slug} value={p.name.en}>
                {getLocalized(p.name, locale)}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-[#252B27]/80">
            {dict.rfqForm.quantity}
          </label>
          <input
            type="text"
            value={form.quantity}
            onChange={(e) => setForm({ ...form, quantity: e.target.value })}
            placeholder={dict.rfqForm.quantityPh}
            className="w-full rounded-lg border border-[#173D2B]/20 bg-[#F5F3EC]/40 px-3.5 py-2.5 text-sm text-[#252B27] outline-none focus:border-[#173D2B] focus:bg-white"
          />
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-[#252B27]/80">
            {dict.rfqForm.packaging}
          </label>
          <input
            type="text"
            value={form.packaging}
            onChange={(e) => setForm({ ...form, packaging: e.target.value })}
            placeholder={dict.rfqForm.packagingPh}
            className="w-full rounded-lg border border-[#173D2B]/20 bg-[#F5F3EC]/40 px-3.5 py-2.5 text-sm text-[#252B27] outline-none focus:border-[#173D2B] focus:bg-white"
          />
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-[#252B27]/80">
            {dict.rfqForm.destinationPort}
          </label>
          <input
            type="text"
            value={form.destinationPort}
            onChange={(e) => setForm({ ...form, destinationPort: e.target.value })}
            placeholder={dict.rfqForm.destinationPortPh}
            className="w-full rounded-lg border border-[#173D2B]/20 bg-[#F5F3EC]/40 px-3.5 py-2.5 text-sm text-[#252B27] outline-none focus:border-[#173D2B] focus:bg-white"
          />
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-[#252B27]/80">
            {dict.rfqForm.deliveryDate}
          </label>
          <input
            type="date"
            value={form.deliveryDate}
            onChange={(e) => setForm({ ...form, deliveryDate: e.target.value })}
            className="w-full rounded-lg border border-[#173D2B]/20 bg-[#F5F3EC]/40 px-3.5 py-2.5 text-sm text-[#252B27] outline-none focus:border-[#173D2B] focus:bg-white"
          />
        </div>

        <div className="sm:col-span-2">
          <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-[#252B27]/80">
            {dict.rfqForm.additionalNotes}
          </label>
          <textarea
            rows={3}
            value={form.additionalNotes}
            onChange={(e) => setForm({ ...form, additionalNotes: e.target.value })}
            placeholder={dict.rfqForm.additionalNotesPh}
            className="w-full rounded-lg border border-[#173D2B]/20 bg-[#F5F3EC]/40 px-3.5 py-2.5 text-sm text-[#252B27] outline-none focus:border-[#173D2B] focus:bg-white"
          />
        </div>
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#173D2B] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#0F291D] disabled:opacity-60"
      >
        <Send className="h-4 w-4 text-[#C6A15B]" />
        <span>{submitting ? dict.rfqForm.submitting : dict.rfqForm.submit}</span>
      </button>
    </form>
  );
}
