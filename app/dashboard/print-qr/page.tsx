'use client';

import { useSearchParams } from 'next/navigation';

export default function PrintQrPage() {
  const searchParams = useSearchParams();
  const storeName = searchParams.get('store') || 'Spice Garden Restaurant';
  const storeSlug = searchParams.get('slug') || 'test';

  const qrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=${encodeURIComponent(
    `http://localhost:3000/r/${storeSlug}`
  )}`;

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col items-center justify-center p-6 text-slate-900 font-sans print:p-0 print:bg-white">
      
      {/* Print Trigger Button (Hidden in Print View) */}
      <div className="mb-6 print:hidden flex gap-4">
        <button
          onClick={() => window.print()}
          className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-6 py-3 rounded-xl shadow-lg transition text-xs"
        >
          🖨️ Print / Save Standee PDF
        </button>
      </div>

      {/* Standee Container */}
      <div className="w-[380px] bg-white border-2 border-slate-900 rounded-3xl p-8 text-center space-y-6 shadow-2xl print:shadow-none print:border-4 print:w-full print:max-w-md">
        
        {/* Brand Badge */}
        <div className="space-y-2">
          <div className="w-12 h-12 bg-emerald-100 border border-emerald-300 text-emerald-700 rounded-2xl flex items-center justify-center text-2xl mx-auto">
            🍽️
          </div>
          <h1 className="text-2xl font-black text-slate-900">{storeName}</h1>
          <p className="text-xs font-semibold text-slate-500">Official Guest Feedback Portal</p>
        </div>

        {/* QR Code Container */}
        <div className="bg-slate-50 border-2 border-dashed border-slate-300 p-4 rounded-2xl inline-block">
          {/* eslint-disable-next-next/no-img-element */}
          <img src={qrUrl} alt="Store QR Code" className="w-56 h-56 mx-auto rounded-xl" />
        </div>

        <div className="space-y-1">
          <h2 className="text-sm font-extrabold text-slate-800 uppercase tracking-wide">Scan to Share Feedback</h2>
          <p className="text-[11px] text-slate-500 leading-relaxed">
            Have a minute? Scan the QR code with your smartphone camera to leave a review or reach management directly.
          </p>
        </div>

        {/* Footer */}
        <div className="border-t border-slate-200 pt-4 flex items-center justify-between text-[10px] text-slate-400 font-medium">
          <span>🛡️ RepShield Verified</span>
          <span>Instant Care System</span>
        </div>

      </div>
    </div>
  );
}