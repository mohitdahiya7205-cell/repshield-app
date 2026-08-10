'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function OnboardingPage() {
  const [name, setName] = useState('Spicy Bites Cafe');
  const [slug, setSlug] = useState('spicy-bites');
  const [googleMapsUrl, setGoogleMapsUrl] = useState('https://maps.google.com/?q=spicy-bites');
  const [whatsappNumber, setWhatsappNumber] = useState('+919876543210');
  const [discountOffer, setDiscountOffer] = useState('15% OFF');
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch('/api/store', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          slug,
          googleMapsUrl,
          whatsappNumber,
          discountOffer,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || 'Failed to save store configuration.');
      }

      router.push('/dashboard');
      router.refresh();
    } catch (err: any) {
      alert(err.message || 'An unexpected error occurred.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-slate-900 border border-slate-800 rounded-2xl p-8 shadow-2xl">
        <h1 className="text-2xl font-bold text-white mb-1">Store Setup</h1>
        <p className="text-slate-400 text-xs mb-6">
          Configure your business details to generate your review link.
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs text-slate-400 mb-1">Store Name</label>
            <input
              type="text"
              required
              suppressHydrationWarning
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full bg-slate-800 border border-slate-700 rounded-lg p-3 text-sm focus:outline-none focus:border-emerald-500 text-white"
            />
          </div>

          <div>
            <label className="block text-xs text-slate-400 mb-1">URL Slug (e.g. store-name)</label>
            <input
              type="text"
              required
              suppressHydrationWarning
              value={slug}
              onChange={(e) => setSlug(e.target.value.toLowerCase().replace(/\s+/g, '-'))}
              className="w-full bg-slate-800 border border-slate-700 rounded-lg p-3 text-sm focus:outline-none focus:border-emerald-500 text-white"
            />
          </div>

          <div>
            <label className="block text-xs text-slate-400 mb-1">Google Maps Review Link (5-Star Redirect)</label>
            <input
              type="url"
              required
              suppressHydrationWarning
              value={googleMapsUrl}
              onChange={(e) => setGoogleMapsUrl(e.target.value)}
              className="w-full bg-slate-800 border border-slate-700 rounded-lg p-3 text-sm focus:outline-none focus:border-emerald-500 text-white"
            />
          </div>

          <div>
            <label className="block text-xs text-slate-400 mb-1">Owner WhatsApp Number</label>
            <input
              type="text"
              suppressHydrationWarning
              value={whatsappNumber}
              onChange={(e) => setWhatsappNumber(e.target.value)}
              className="w-full bg-slate-800 border border-slate-700 rounded-lg p-3 text-sm focus:outline-none focus:border-emerald-500 text-white"
            />
          </div>

          <div>
            <label className="block text-xs text-slate-400 mb-1">Recovery Voucher Offer</label>
            <input
              type="text"
              suppressHydrationWarning
              value={discountOffer}
              onChange={(e) => setDiscountOffer(e.target.value)}
              className="w-full bg-slate-800 border border-slate-700 rounded-lg p-3 text-sm focus:outline-none focus:border-emerald-500 text-white"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-emerald-500 hover:bg-emerald-600 font-semibold text-slate-950 p-3 rounded-lg transition-all text-sm mt-4 disabled:opacity-50"
          >
            {loading ? 'Saving Store...' : 'Save & Launch Dashboard →'}
          </button>
        </form>
      </div>
    </div>
  );
}