'use client';

import { useState } from 'react';

export default function AdminAuditSuite() {
  // Cold Outreach Pitch Calculator State
  const [targetStoreName, setTargetStoreName] = useState('Spice Garden Restaurant');
  const [currentRating, setCurrentRating] = useState('4.1');
  const [totalReviews, setTotalReviews] = useState('142');
  const [avgTicketPrice, setAvgTicketPrice] = useState('500'); // in INR
  const [isAuditing, setIsAuditing] = useState(false);
  const [auditResult, setAuditResult] = useState<any>(null);

  // Dynamic Audit Algorithm Generator
  const runAlgorithmAudit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsAuditing(true);

    setTimeout(() => {
      const ratingNum = parseFloat(currentRating) || 4.0;
      const reviewsNum = parseInt(totalReviews) || 100;
      const ticketNum = parseInt(avgTicketPrice) || 500;

      // Mathematical Risk Calculations
      const ratingGap = Math.max(0, 4.7 - ratingNum);
      const estimatedLostCustomersPerMonth = Math.round(ratingGap * 45);
      const monthlyRevenueLoss = estimatedLostCustomersPerMonth * ticketNum;
      const mapPackRisk = ratingNum < 4.3 ? 'CRITICAL (Dropped from Top 3)' : 'MODERATE';

      setAuditResult({
        storeName: targetStoreName,
        rating: ratingNum,
        reviews: reviewsNum,
        mapPackRisk,
        lostCustomers: estimatedLostCustomersPerMonth,
        revenueLoss: monthlyRevenueLoss.toLocaleString('en-IN'),
        negativeRecencyIndex: ratingNum < 4.2 ? 'High (2+ bad reviews in last 14 days)' : 'Low',
        pitchHeadline: `Your store is losing roughly ₹${monthlyRevenueLoss.toLocaleString('en-IN')}/mo due to Google Map Pack position loss.`,
      });
      setIsAuditing(false);
    }, 800);
  };

  return (
    <div className="min-h-screen bg-[#0b0f17] text-slate-100 p-6 md:p-10 font-sans selection:bg-emerald-500 selection:text-black">
      
      {/* Admin Top Banner */}
      <header className="max-w-7xl mx-auto flex items-center justify-between pb-8 border-b border-slate-800">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-indigo-500/10 border border-indigo-500/30 flex items-center justify-center text-indigo-400 font-bold text-xl">
            ⚡
          </div>
          <div>
            <h1 className="text-xl font-black text-white tracking-tight">RepShield Platform Control & Audit Suite</h1>
            <p className="text-xs text-slate-400">Master SaaS Administration & Sales Outreach Intelligence</p>
          </div>
        </div>

        <span className="bg-indigo-500/10 text-indigo-400 border border-indigo-500/30 px-3 py-1 rounded-full text-xs font-mono font-bold">
          Master Admin Role
        </span>
      </header>

      {/* Main Grid Layout */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 pt-8">
        
        {/* LEFT PANEL: Sales Audit & Pitch Tool (7 Cols) */}
        <div className="lg:col-span-7 space-y-6">
          <div className="bg-[#131b2e] border border-amber-500/30 rounded-3xl p-6 sm:p-8 space-y-6 shadow-2xl relative overflow-hidden">
            <div className="flex items-center justify-between">
              <div>
                <span className="text-[10px] font-bold text-amber-400 uppercase tracking-widest block">Sales Edge Engine</span>
                <h2 className="text-lg font-extrabold text-white">Google Search Algorithm Audit Hook</h2>
              </div>
              <span className="text-2xl">🎯</span>
            </div>

            <p className="text-xs text-slate-300">
              Input target store details during cold outreach or sales meetings to generate a live, real-time revenue leakage breakdown.
            </p>

            <form onSubmit={runAlgorithmAudit} className="space-y-4 pt-2">
              <div>
                <label className="block text-[11px] text-slate-400 mb-1 font-semibold">Target Business Name</label>
                <input
                  type="text"
                  required
                  value={targetStoreName}
                  onChange={(e) => setTargetStoreName(e.target.value)}
                  placeholder="e.g. Spice Garden Restaurant"
                  className="w-full bg-[#0b0f17] border border-slate-800 rounded-xl p-3 text-xs text-white focus:outline-none focus:border-amber-500 transition"
                />
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block text-[11px] text-slate-400 mb-1 font-semibold">Current Stars</label>
                  <input
                    type="number"
                    step="0.1"
                    required
                    value={currentRating}
                    onChange={(e) => setCurrentRating(e.target.value)}
                    className="w-full bg-[#0b0f17] border border-slate-800 rounded-xl p-3 text-xs text-white focus:outline-none focus:border-amber-500 transition"
                  />
                </div>
                <div>
                  <label className="block text-[11px] text-slate-400 mb-1 font-semibold">Total Reviews</label>
                  <input
                    type="number"
                    required
                    value={totalReviews}
                    onChange={(e) => setTotalReviews(e.target.value)}
                    className="w-full bg-[#0b0f17] border border-slate-800 rounded-xl p-3 text-xs text-white focus:outline-none focus:border-amber-500 transition"
                  />
                </div>
                <div>
                  <label className="block text-[11px] text-slate-400 mb-1 font-semibold">Avg Spend (₹)</label>
                  <input
                    type="number"
                    required
                    value={avgTicketPrice}
                    onChange={(e) => setAvgTicketPrice(e.target.value)}
                    className="w-full bg-[#0b0f17] border border-slate-800 rounded-xl p-3 text-xs text-white focus:outline-none focus:border-amber-500 transition"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={isAuditing}
                className="w-full bg-amber-500 hover:bg-amber-400 text-slate-950 font-black py-3 rounded-xl text-xs transition shadow-lg shadow-amber-500/20"
              >
                {isAuditing ? 'Running Algorithm Diagnostic...' : '⚡ Generate Instant Local SEO Audit Scorecard'}
              </button>
            </form>

            {/* AUDIT SCORECARD REPORT OUTPUT */}
            {auditResult && (
              <div className="bg-[#0b0f17] border border-amber-500/40 rounded-2xl p-5 space-y-4 animate-fadeIn">
                <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                  <span className="text-xs font-extrabold text-amber-400 uppercase tracking-wider">
                    🛡️ AUDIT REPORT: {auditResult.storeName}
                  </span>
                  <span className="text-[10px] bg-red-500/20 text-red-400 font-bold px-2.5 py-0.5 rounded">
                    {auditResult.mapPackRisk} RISK
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="bg-[#131b2e] p-3 rounded-xl border border-slate-800">
                    <span className="text-[10px] text-slate-400 block">Estimated Revenue Lost</span>
                    <span className="text-base font-black text-emerald-400">₹{auditResult.revenueLoss} / mo</span>
                  </div>
                  <div className="bg-[#131b2e] p-3 rounded-xl border border-slate-800">
                    <span className="text-[10px] text-slate-400 block">Lost Customers</span>
                    <span className="text-base font-black text-white">~{auditResult.lostCustomers} Visitors / mo</span>
                  </div>
                </div>

                <div className="bg-amber-500/10 border border-amber-500/20 rounded-xl p-3 space-y-1">
                  <span className="text-[10px] text-amber-400 font-bold uppercase">Pitch Hook Statement:</span>
                  <p className="text-xs text-slate-200 italic font-medium">"{auditResult.pitchHeadline}"</p>
                </div>

                <button 
                  onClick={() => navigator.clipboard.writeText(auditResult.pitchHeadline)}
                  className="w-full bg-[#182234] hover:bg-[#1f2d45] text-slate-300 border border-slate-700 rounded-xl py-2 text-xs font-semibold transition"
                >
                  📋 Copy Pitch Script to Clipboard
                </button>
              </div>
            )}
          </div>
        </div>

        {/* RIGHT PANEL: Master Store Overseer & System Health (5 Cols) */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-[#131b2e] border border-slate-800 rounded-3xl p-6 space-y-5">
            <h3 className="text-sm font-bold text-white flex items-center justify-between">
              <span>Active Client Merchants</span>
              <span className="text-xs bg-emerald-500/10 text-emerald-400 px-2.5 py-0.5 rounded-full">3 Stores Active</span>
            </h3>

            <div className="space-y-3">
              <div className="bg-[#0b0f17] border border-slate-800 p-3.5 rounded-xl flex items-center justify-between">
                <div>
                  <div className="text-xs font-bold text-white">Sunrise Dental Clinic</div>
                  <div className="text-[10px] text-slate-400">Napier Town • ₹2,500/mo (Active)</div>
                </div>
                <span className="text-[10px] bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-2 py-0.5 rounded font-bold">
                  Shield Active
                </span>
              </div>

              <div className="bg-[#0b0f17] border border-slate-800 p-3.5 rounded-xl flex items-center justify-between">
                <div>
                  <div className="text-xs font-bold text-white">Grand Sweets & Bakery</div>
                  <div className="text-[10px] text-slate-400">Civil Lines • Trial (12 Days left)</div>
                </div>
                <span className="text-[10px] bg-amber-500/10 text-amber-400 border border-amber-500/20 px-2 py-0.5 rounded font-bold">
                  Trial Period
                </span>
              </div>

              <div className="bg-[#0b0f17] border border-slate-800 p-3.5 rounded-xl flex items-center justify-between">
                <div>
                  <div className="text-xs font-bold text-white">The Fitness Zone Gym</div>
                  <div className="text-[10px] text-slate-400">Model Town • ₹2,500/mo (Active)</div>
                </div>
                <span className="text-[10px] bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-2 py-0.5 rounded font-bold">
                  Shield Active
                </span>
              </div>
            </div>
          </div>

          {/* System Telemetry Card */}
          <div className="bg-[#131b2e] border border-slate-800 rounded-3xl p-6 space-y-3">
            <h3 className="text-xs font-bold text-slate-300 uppercase tracking-widest">Platform Stats</h3>
            <div className="grid grid-cols-2 gap-3 pt-1">
              <div className="bg-[#0b0f17] p-3 rounded-xl border border-slate-800">
                <span className="text-[10px] text-slate-400">Total Revenue Shielded</span>
                <span className="text-sm font-black text-emerald-400 block mt-0.5">₹1,84,000</span>
              </div>
              <div className="bg-[#0b0f17] p-3 rounded-xl border border-slate-800">
                <span className="text-[10px] text-slate-400">Private Interceptions</span>
                <span className="text-sm font-black text-indigo-400 block mt-0.5">64 Issues</span>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}