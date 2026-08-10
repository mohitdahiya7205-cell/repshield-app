'use client';

import { useState } from 'react';
import { useParams } from 'next/navigation';

export default function DynamicPublicReviewPage() {
  const params = useParams();
  const storeSlug = params?.slug || 'our-store';

  // Store Mock Data
  const storeName = "Spice Garden Restaurant";
  const googleMapsUrl = "https://maps.google.com/?cid=123456789";

  // Navigation / View Modes: 'choice-menu' | 'star-rating' | 'voucher-screen'
  const [viewMode, setViewMode] = useState<'choice-menu' | 'star-rating' | 'voucher-screen'>('choice-menu');

  // Interception Form State
  const [rating, setRating] = useState<number | null>(null);
  const [category, setCategory] = useState<string>('');
  const [customerMessage, setCustomerMessage] = useState<string>('');
  const [customerName, setCustomerName] = useState<string>('');
  const [customerPhone, setCustomerPhone] = useState<string>('');
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [voucherCode, setVoucherCode] = useState('');

  const issueCategories = [
    '⚡ Slow Service',
    '🍲 Cold Food / Quality',
    '🧾 Billing Error',
    '🧹 Cleanliness',
    '🗣️ Staff Behavior'
  ];

  // Rating Interception Handler
  const handleRatingSelect = (selectedRating: number) => {
    setRating(selectedRating);

    if (selectedRating >= 4) {
      // Direct redirect to Google Maps for 4-5 stars
      window.location.href = googleMapsUrl;
    }
  };

  // Internal Interception Submission
  const handleSubmitFeedback = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    const generatedVoucher = `RECOVER-${Math.floor(1000 + Math.random() * 9000)}`;

    setTimeout(() => {
      setVoucherCode(generatedVoucher);
      setIsSubmitting(false);
      setViewMode('voucher-screen');
    }, 800);
  };

  return (
    <div className="min-h-screen bg-[#0b0f17] text-slate-100 flex items-center justify-center p-4 font-sans selection:bg-emerald-500 selection:text-black">
      <div className="w-full max-w-md bg-[#131b2e] border border-slate-800/80 rounded-3xl p-6 md:p-8 shadow-2xl space-y-6">
        
        {/* Store Header */}
        <div className="text-center space-y-2">
          <div className="w-12 h-12 bg-emerald-500/10 border border-emerald-500/30 rounded-2xl flex items-center justify-center text-xl mx-auto mb-2">
            🍽️
          </div>
          <h1 className="text-xl font-extrabold text-white tracking-tight">{storeName}</h1>
          <p className="text-xs text-slate-400">How can we best serve you today?</p>
        </div>

        {/* ------------------------------------------------------------- */}
        {/* MODE 1: OUTSIDE CHOICE MENU (Image 3)                          */}
        {/* ------------------------------------------------------------- */}
        {viewMode === 'choice-menu' && (
          <div className="space-y-3 pt-2 animate-fadeIn">
            
            {/* Option A: Direct Google Review */}
            <a
              href={googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full bg-[#0b0f17] hover:bg-slate-800/60 border border-slate-800 hover:border-slate-700 p-4 rounded-2xl flex items-center justify-between transition group text-left"
            >
              <div className="flex items-center gap-3">
                <span className="text-xl">⭐</span>
                <div>
                  <div className="text-xs font-bold text-white group-hover:text-amber-400 transition">Leave a Google Review</div>
                  <div className="text-[10px] text-slate-400">Share your experience with others</div>
                </div>
              </div>
              <span className="text-slate-500 text-xs font-mono">→</span>
            </a>

            {/* Option B: Private Management Direct Interception */}
            <button
              onClick={() => setViewMode('star-rating')}
              className="w-full bg-indigo-600/10 hover:bg-indigo-600/20 border border-indigo-500/30 p-4 rounded-2xl flex items-center justify-between transition group text-left"
            >
              <div className="flex items-center gap-3">
                <span className="text-xl">💬</span>
                <div>
                  <div className="text-xs font-bold text-indigo-300">Talk to Management Directly</div>
                  <div className="text-[10px] text-slate-400">Fast resolution for service, food, or feedback</div>
                </div>
              </div>
              <span className="text-indigo-400 text-xs font-mono">→</span>
            </button>

            <div className="pt-2 text-center">
              <span className="text-[10px] text-slate-500">🛡️ Powered by RepShield AI - Instant Care Portal</span>
            </div>
          </div>
        )}

        {/* ------------------------------------------------------------- */}
        {/* MODE 2: STAR RATING & INTERCEPTION FORM (Images 1 & 2)         */}
        {/* ------------------------------------------------------------- */}
        {viewMode === 'star-rating' && (
          <div className="space-y-5 animate-fadeIn">
            
            {/* Star Rating Bar */}
            {!rating && (
              <div className="space-y-4 pt-2">
                <div className="flex justify-center gap-2">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      onClick={() => handleRatingSelect(star)}
                      className="w-12 h-12 bg-[#0b0f17] hover:bg-amber-500/10 border border-slate-800 hover:border-amber-500/40 rounded-2xl text-2xl flex items-center justify-center transition active:scale-95"
                    >
                      ⭐
                    </button>
                  ))}
                </div>
                <p className="text-[11px] text-center text-slate-500">Tap a star rating above to give feedback</p>
              </div>
            )}

            {/* Interception Form (for 1-3 Stars) */}
            {rating && rating <= 3 && (
              <form onSubmit={handleSubmitFeedback} className="space-y-4 pt-1">
                <div className="bg-rose-500/10 border border-rose-500/20 p-3 rounded-xl text-center">
                  <p className="text-xs font-semibold text-rose-300">
                    We're so sorry your visit wasn't perfect! Let us make it right immediately.
                  </p>
                </div>

                {/* Quick Select Issue Chips */}
                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">What went wrong?</label>
                  <div className="flex flex-wrap gap-2">
                    {issueCategories.map((cat) => (
                      <button
                        key={cat}
                        type="button"
                        onClick={() => setCategory(cat)}
                        className={`text-xs px-3 py-2 rounded-xl border font-medium transition ${
                          category === cat
                            ? 'bg-indigo-600 border-indigo-500 text-white'
                            : 'bg-[#0b0f17] border-slate-800 text-slate-300 hover:border-slate-700'
                        }`}
                      >
                        {cat}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Optional Message */}
                <div>
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">Tell us more (Optional)</label>
                  <textarea
                    rows={2}
                    value={customerMessage}
                    onChange={(e) => setCustomerMessage(e.target.value)}
                    placeholder="Details help us fix this faster..."
                    className="w-full bg-[#0b0f17] border border-slate-800 rounded-xl p-3 text-xs text-white focus:outline-none focus:border-indigo-500"
                  />
                </div>

                {/* Contact Fields */}
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-[10px] font-bold text-slate-400 block mb-1">Your Name</label>
                    <input
                      type="text"
                      required
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder="Rahul"
                      className="w-full bg-[#0b0f17] border border-slate-800 rounded-xl p-2.5 text-xs text-white focus:outline-none focus:border-indigo-500"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] font-bold text-slate-400 block mb-1">Phone Number</label>
                    <input
                      type="tel"
                      required
                      value={customerPhone}
                      onChange={(e) => setCustomerPhone(e.target.value)}
                      placeholder="+91 98765..."
                      className="w-full bg-[#0b0f17] border border-slate-800 rounded-xl p-2.5 text-xs text-white focus:outline-none focus:border-indigo-500"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-bold py-3.5 rounded-xl text-xs transition shadow-lg shadow-indigo-600/20 flex items-center justify-center gap-2"
                >
                  {isSubmitting ? 'Generating Voucher...' : 'Submit Feedback & Claim Voucher'}
                </button>
              </form>
            )}

            {/* Back Button */}
            <button
              onClick={() => {
                setRating(null);
                setViewMode('choice-menu');
              }}
              className="w-full text-[11px] text-slate-500 hover:text-slate-400 text-center block pt-1"
            >
              ← Back to Main Menu
            </button>

          </div>
        )}

        {/* ------------------------------------------------------------- */}
        {/* MODE 3: RECOVERY VOUCHER SUCCESS SCREEN                       */}
        {/* ------------------------------------------------------------- */}
        {viewMode === 'voucher-screen' && (
          <div className="space-y-5 pt-2 text-center animate-fadeIn">
            <div className="w-12 h-12 bg-emerald-500/20 text-emerald-400 rounded-full flex items-center justify-center mx-auto text-xl font-bold">
              ✓
            </div>

            <div className="space-y-1">
              <h2 className="text-lg font-bold text-white">Feedback Received!</h2>
              <p className="text-xs text-slate-300">
                Management has been notified. Accept this recovery gift on your next visit:
              </p>
            </div>

            <div className="bg-emerald-500/10 border border-emerald-500/30 p-5 rounded-2xl space-y-2">
              <span className="text-[10px] uppercase font-bold text-emerald-400 tracking-wider">Your Exclusive Discount Voucher</span>
              <div className="text-2xl font-black text-white">15% OFF YOUR NEXT BILL</div>
              <div className="bg-[#0b0f17] border border-emerald-500/40 p-2.5 rounded-xl font-mono text-emerald-400 font-bold text-sm tracking-widest inline-block">
                {voucherCode}
              </div>
              <p className="text-[10px] text-slate-400 block pt-1">Show this code to the cashier upon checkout. Valid for 7 days.</p>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}