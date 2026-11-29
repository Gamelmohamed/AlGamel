'use client';

import { useState } from 'react';
import { Lock, RefreshCw, Package, Inbox } from 'lucide-react';
import type { RfqRecord, RfqStatus } from '@/lib/storage';
import type { Product, AvailabilityStatus } from '@/lib/products-data';

const RFQ_STATUSES: RfqStatus[] = [
  'New',
  'Contacted',
  'Quotation Sent',
  'Negotiation',
  'Won',
  'Lost',
];

const AVAILABILITY_OPTIONS: { value: AvailabilityStatus; label: string }[] = [
  { value: 'in_season', label: 'In Season' },
  { value: 'upcoming', label: 'Upcoming' },
  { value: 'off_season', label: 'Off Season' },
];

export default function AdminDashboardPage() {
  const [token, setToken] = useState('');
  const [authenticated, setAuthenticated] = useState(false);
  const [authError, setAuthError] = useState('');
  const [tab, setTab] = useState<'rfqs' | 'products'>('rfqs');

  const [rfqs, setRfqs] = useState<RfqRecord[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(false);

  const loadData = async (adminToken: string) => {
    setLoading(true);
    setAuthError('');
    try {
      const [rfqRes, prodRes] = await Promise.all([
        fetch('/api/rfq', { headers: { 'x-admin-token': adminToken } }),
        fetch('/api/products'),
      ]);

      if (rfqRes.status === 401) {
        setAuthError('Invalid admin passcode.');
        setAuthenticated(false);
        return;
      }

      const rfqData = await rfqRes.json();
      const prodData = await prodRes.json();
      setRfqs(rfqData.rfqs || []);
      setProducts(prodData.products || []);
      setAuthenticated(true);
    } catch {
      setAuthError('Failed to connect to server.');
    } finally {
      setLoading(false);
    }
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    loadData(token);
  };

  const handleRfqStatusChange = async (id: string, status: RfqStatus) => {
    const res = await fetch('/api/rfq', {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        'x-admin-token': token,
      },
      body: JSON.stringify({ id, status }),
    });
    if (res.ok) {
      setRfqs((prev) => prev.map((r) => (r.id === id ? { ...r, status } : r)));
    }
  };

  const handleAvailabilityChange = async (slug: string, availability: AvailabilityStatus) => {
    const res = await fetch('/api/products', {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        'x-admin-token': token,
      },
      body: JSON.stringify({ slug, availability }),
    });
    if (res.ok) {
      setProducts((prev) => prev.map((p) => (p.slug === slug ? { ...p, availability } : p)));
    }
  };

  if (!authenticated) {
    return (
      <div className="mx-auto max-w-md px-4 py-20">
        <form
          onSubmit={handleLogin}
          className="rounded-2xl border border-[#173D2B]/15 bg-white p-8 shadow-sm"
        >
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#173D2B] text-[#C6A15B]">
            <Lock className="h-5 w-5" />
          </div>
          <h1 className="mt-4 text-center text-xl font-bold text-[#173D2B]">
            AL-GAMEL Export Admin
          </h1>
          <p className="mt-1 text-center text-xs text-[#252B27]/70">
            Enter your admin passcode to manage RFQs and seasonal product availability.
          </p>

          {authError && (
            <div className="mt-4 rounded-lg bg-red-50 px-3 py-2 text-center text-xs font-medium text-red-700">
              {authError}
            </div>
          )}

          <input
            type="password"
            required
            value={token}
            onChange={(e) => setToken(e.target.value)}
            placeholder="Admin passcode"
            className="mt-5 w-full rounded-lg border border-[#173D2B]/20 px-3.5 py-2.5 text-sm outline-none focus:border-[#173D2B]"
          />

          <button
            type="submit"
            disabled={loading}
            className="mt-4 w-full rounded-lg bg-[#173D2B] py-2.5 text-sm font-semibold text-white hover:bg-[#0F291D]"
          >
            {loading ? 'Verifying...' : 'Sign In'}
          </button>
        </form>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#173D2B]">AL-GAMEL Export Dashboard</h1>
          <p className="text-sm text-[#252B27]/70">
            Manage importer RFQ pipeline and seasonal crop availability.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setTab('rfqs')}
            className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold ${
              tab === 'rfqs'
                ? 'bg-[#173D2B] text-white'
                : 'border border-[#173D2B]/15 bg-white text-[#252B27]'
            }`}
          >
            <Inbox className="h-4 w-4" />
            <span>RFQs ({rfqs.length})</span>
          </button>
          <button
            type="button"
            onClick={() => setTab('products')}
            className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold ${
              tab === 'products'
                ? 'bg-[#173D2B] text-white'
                : 'border border-[#173D2B]/15 bg-white text-[#252B27]'
            }`}
          >
            <Package className="h-4 w-4" />
            <span>Products ({products.length})</span>
          </button>
          <button
            type="button"
            onClick={() => loadData(token)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#173D2B]/15 bg-white px-3 py-2 text-sm font-medium text-[#173D2B] hover:bg-[#F5F3EC]"
          >
            <RefreshCw className="h-4 w-4" />
          </button>
        </div>
      </div>

      {tab === 'rfqs' && (
        <div className="mt-6 overflow-x-auto rounded-2xl border border-[#173D2B]/15 bg-white shadow-sm">
          {rfqs.length === 0 ? (
            <div className="p-10 text-center text-sm text-[#252B27]/70">
              No RFQ inquiries submitted yet.
            </div>
          ) : (
            <table className="w-full min-w-[900px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-[#173D2B]/10 bg-[#F5F3EC] text-xs uppercase text-[#173D2B]">
                  <th className="px-4 py-3">Ref</th>
                  <th className="px-4 py-3">Buyer / Company</th>
                  <th className="px-4 py-3">Country / Port</th>
                  <th className="px-4 py-3">Product & Qty</th>
                  <th className="px-4 py-3">Contact</th>
                  <th className="px-4 py-3">Status</th>
                </tr>
              </thead>
              <tbody>
                {rfqs.map((r) => (
                  <tr key={r.id} className="border-b border-[#173D2B]/10 align-top">
                    <td className="px-4 py-3.5 font-mono text-xs font-bold text-[#173D2B]">
                      {r.reference}
                      <div className="mt-1 font-sans text-[11px] font-normal text-[#252B27]/60">
                        {new Date(r.createdAt).toLocaleDateString()}
                      </div>
                    </td>
                    <td className="px-4 py-3.5">
                      <div className="font-semibold text-[#173D2B]">{r.fullName}</div>
                      <div className="text-xs text-[#252B27]/75">{r.companyName}</div>
                    </td>
                    <td className="px-4 py-3.5 text-xs">
                      <div className="font-semibold">{r.country}</div>
                      <div className="text-[#252B27]/70">{r.destinationPort || '—'}</div>
                    </td>
                    <td className="px-4 py-3.5 text-xs">
                      <div className="font-semibold text-[#173D2B]">{r.product}</div>
                      <div>{r.quantity}</div>
                      {r.packaging && <div className="text-[#252B27]/70">{r.packaging}</div>}
                    </td>
                    <td className="px-4 py-3.5 text-xs">
                      <div>{r.email}</div>
                      <div className="text-[#252B27]/70">{r.whatsapp || '—'}</div>
                    </td>
                    <td className="px-4 py-3.5">
                      <select
                        value={r.status}
                        onChange={(e) => handleRfqStatusChange(r.id, e.target.value as RfqStatus)}
                        className="rounded-lg border border-[#173D2B]/20 bg-[#F5F3EC] px-2.5 py-1.5 text-xs font-semibold text-[#173D2B]"
                      >
                        {RFQ_STATUSES.map((s) => (
                          <option key={s} value={s}>
                            {s}
                          </option>
                        ))}
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      )}

      {tab === 'products' && (
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((p) => (
            <div
              key={p.slug}
              className="rounded-2xl border border-[#173D2B]/15 bg-white p-5 shadow-sm"
            >
              <div className="flex items-center gap-3">
                <img
                  src={p.image}
                  alt={p.name.en}
                  className="h-12 w-12 rounded-lg object-cover"
                />
                <div>
                  <div className="font-bold text-[#173D2B]">{p.name.en}</div>
                  <div className="text-xs text-[#252B27]/70">{p.seasonLabel.en}</div>
                </div>
              </div>
              <div className="mt-4">
                <label className="mb-1 block text-xs font-semibold text-[#252B27]/70">
                  Seasonal Availability
                </label>
                <select
                  value={p.availability}
                  onChange={(e) =>
                    handleAvailabilityChange(p.slug, e.target.value as AvailabilityStatus)
                  }
                  className="w-full rounded-lg border border-[#173D2B]/20 bg-[#F5F3EC] px-3 py-2 text-xs font-semibold text-[#173D2B]"
                >
                  {AVAILABILITY_OPTIONS.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
