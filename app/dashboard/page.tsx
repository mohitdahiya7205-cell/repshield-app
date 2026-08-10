'use client';

import { useState,useEffect } from 'react';
import Link from 'next/link';

type TabType = 
  | 'executive-dashboard'
  | 'smart-qr'
  | 'feedback-log'
  | 'voucher-redeem'
  | 'post-visit-outreach'
  | 'google-auto-reply'
  | 'control-center'
  | 'billing';

export default function MasterDashboard() {
  const [activeTab, setActiveTab] = useState<TabType>('executive-dashboard');
  
  // Trial Days State
  const [trialDaysRemaining] = useState(14);
useEffect(() => {
    async function fetchLiveDashboard() {
      try {
        const res = await fetch('/api/dashboard');
        const data = await res.json();

        if (data.success && data.store) {
          // You can feed live database stats right into your state here!
          console.log('Live DB Data Loaded:', data);
        }
      } catch (err) {
        console.error('Failed to load DB metrics', err);
      }
    }

    fetchLiveDashboard();
  }, []);
  // Merchant Store Config
  const [selectedBranch, setSelectedBranch] = useState('Spice Garden Restaurant');
  const [googleMapsUrl, setGoogleMapsUrl] = useState('https://maps.google.com/?cid=123456789');
  
  // System Toggles & Configuration
  const [aiResponseEnabled, setAiResponseEnabled] = useState(true);
  const [aiVoucherEnabled, setAiVoucherEnabled] = useState(true);
  const [voucherDiscount, setVoucherDiscount] = useState('15% OFF');
  const [voucherExpiryDays, setVoucherExpiryDays] = useState(7);
  const [whatsappAlertPhone, setWhatsappAlertPhone] = useState('+91 98765 43210');
  
  // Voucher Redemption Logic (Cashier Mode)
  const [inputVoucherCode, setInputVoucherCode] = useState('');
  const [billAmountInput, setBillAmountInput] = useState('');
  const [redemptionStatus, setRedemptionStatus] = useState<{ success: boolean; message: string } | null>(null);
  const [totalRevenueRecovered, setTotalRevenueRecovered] = useState(14800); // in INR ₹

  // Post-Visit SMS/WhatsApp Queue Input
  const [bulkPhoneInput, setBulkPhoneInput] = useState('');
  const [outreachStatus, setOutreachStatus] = useState<string | null>(null);

  // Intercepted Feedback Logs
  const [feedbackLogs] = useState([
    { id: 1, name: 'Aarav Patel', phone: '+91 98765 43210', category: 'Slow Service', type: 'Quick Select', message: 'Waited 35 mins for main course.', time: '12 mins ago', voucherCode: 'RECOVER-8921', voucherSent: true },
    { id: 2, name: 'Priya Singh', phone: '+91 91234 56789', category: 'Food Quality', type: 'Manual Typed', message: 'Soup was served cold and bread was tough.', time: '2 hours ago', voucherCode: 'RECOVER-4412', voucherSent: true },
    { id: 3, name: 'Vikram Mehta', phone: '+91 99887 76655', category: 'Billing Issue', type: 'Quick Select', message: 'Extra item added by mistake in bill.', time: '1 day ago', voucherCode: 'RECOVER-1092', voucherSent: false },
  ]);

  // Google Reviews Sync Mock Data
  const [googleReviews] = useState([
    { id: 1, author: 'Rohan Sharma', rating: 5, text: 'Amazing food and great ambient lighting! Butter chicken was top notch.', time: 'Yesterday', status: 'Auto-Replied', aiReply: 'Thanks Rohan! Glad you loved the butter chicken. Looking forward to welcoming you back soon!' },
    { id: 2, author: 'Neha Gupta', rating: 5, text: 'Quick service and friendly staff. Highly recommended.', time: '3 days ago', status: 'Auto-Replied', aiReply: 'Thank you Neha! Appreciate the kind words and support.' },
  ]);

  // Handle Voucher Redemption
  const handleRedeemVoucher = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputVoucherCode) return;

    const amount = parseFloat(billAmountInput) || 0;
    setTotalRevenueRecovered((prev) => prev + amount);
    setRedemptionStatus({
      success: true,
      message: `Voucher ${inputVoucherCode.toUpperCase()} Validated! Applied ${voucherDiscount}. Added ₹${amount} to Recovered Revenue.`
    });
    setInputVoucherCode('');
    setBillAmountInput('');
  };

  // Handle Post-Visit Batch Request
  const handleSendOutreach = (e: React.FormEvent) => {
    e.preventDefault();
    if (!bulkPhoneInput) return;
    const phoneCount = bulkPhoneInput.split(',').length;
    setOutreachStatus(`Success! Dispatched ${phoneCount} review request link(s) via WhatsApp/SMS queue.`);
    setBulkPhoneInput('');
  };

  return (
    <div className="min-h-screen bg-[#0b0f17] text-slate-100 flex flex-col md:flex-row font-sans selection:bg-emerald-500 selection:text-black">
      
      {/* SIDEBAR NAVIGATION */}
      <aside className="w-full md:w-64 bg-[#131b2e] border-r border-slate-800/80 p-5 flex flex-col justify-between shrink-0">
        <div className="space-y-6">
          
          {/* Brand Header */}
          <div className="flex items-center gap-3 px-2">
            <div className="w-9 h-9 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 font-bold text-lg">
              🛡️
            </div>
            <div>
              <h1 className="text-sm font-extrabold text-white tracking-tight">RepShield AI</h1>
              <div className="flex items-center gap-1.5 mt-0.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                <span className="text-[10px] text-slate-400 font-medium">Algorithmic Shield Active</span>
              </div>
            </div>
          </div>

          {/* Navigation Links */}
          <nav className="space-y-1.5 pt-4">
            <button
              onClick={() => setActiveTab('executive-dashboard')}
              className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-semibold transition ${
                activeTab === 'executive-dashboard' ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/20' : 'text-slate-400 hover:bg-slate-800/50 hover:text-slate-200'
              }`}
            >
              <span>📊</span> Executive Dashboard
            </button>

            <button
              onClick={() => setActiveTab('smart-qr')}
              className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-semibold transition ${
                activeTab === 'smart-qr' ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/20' : 'text-slate-400 hover:bg-slate-800/50 hover:text-slate-200'
              }`}
            >
              <span>🖨️</span> Smart QR & Standees
            </button>

            <button
              onClick={() => setActiveTab('feedback-log')}
              className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-semibold transition ${
                activeTab === 'feedback-log' ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/20' : 'text-slate-400 hover:bg-slate-800/50 hover:text-slate-200'
              }`}
            >
              <span>📬</span> Intercepted Complaints
            </button>

            <button
              onClick={() => setActiveTab('voucher-redeem')}
              className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-semibold transition ${
                activeTab === 'voucher-redeem' ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/20' : 'text-slate-400 hover:bg-slate-800/50 hover:text-slate-200'
              }`}
            >
              <span>🎟️</span> Redeem Cashier Vouchers
            </button>

            <button
              onClick={() => setActiveTab('post-visit-outreach')}
              className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-semibold transition ${
                activeTab === 'post-visit-outreach' ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/20' : 'text-slate-400 hover:bg-slate-800/50 hover:text-slate-200'
              }`}
            >
              <span>📲</span> Post-Visit Requests
            </button>

            <button
              onClick={() => setActiveTab('google-auto-reply')}
              className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-semibold transition ${
                activeTab === 'google-auto-reply' ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/20' : 'text-slate-400 hover:bg-slate-800/50 hover:text-slate-200'
              }`}
            >
              <span>🤖</span> Google Review Auto-Reply
            </button>

            <button
              onClick={() => setActiveTab('control-center')}
              className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-semibold transition ${
                activeTab === 'control-center' ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/20' : 'text-slate-400 hover:bg-slate-800/50 hover:text-slate-200'
              }`}
            >
              <span>⚙️</span> Store Control Center
            </button>

            <button
              onClick={() => setActiveTab('billing')}
              className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-semibold transition ${
                activeTab === 'billing' ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/20' : 'text-slate-400 hover:bg-slate-800/50 hover:text-slate-200'
              }`}
            >
              <span>💳</span> Billing & Subscription
            </button>
          </nav>
        </div>

        {/* Trial Days Box */}
        <div className="bg-[#0b0f17] border border-slate-800 p-3.5 rounded-2xl mt-6 space-y-2">
          <div className="flex items-center justify-between text-[10px]">
            <span className="text-slate-400">Trial Status</span>
            <span className="text-emerald-400 font-mono font-bold">{trialDaysRemaining} Days Left</span>
          </div>
          <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
            <div className="h-full bg-emerald-500 rounded-full" style={{ width: `${(trialDaysRemaining / 14) * 100}%` }} />
          </div>
        </div>
      </aside>

      {/* MAIN WORKSPACE VIEW */}
      <main className="flex-1 p-6 md:p-10 space-y-8 overflow-y-auto">
        
        {/* TAB 1: EXECUTIVE DASHBOARD */}
        {activeTab === 'executive-dashboard' && (
          <div className="space-y-6">
            <div>
              <h2 className="text-xl font-black text-white">Executive Control Overview</h2>
              <p className="text-xs text-slate-400">High-level telemetry, rating shields, and customer retention metrics.</p>
            </div>

            {/* Top Stat Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
              <div className="bg-[#131b2e] border border-slate-800 p-5 rounded-2xl space-y-1">
                <span className="text-xs text-slate-400">Total QR Scans</span>
                <div className="text-2xl font-black text-white">303</div>
                <span className="text-[10px] text-emerald-400">+22% this week</span>
              </div>
              <div className="bg-[#131b2e] border border-slate-800 p-5 rounded-2xl space-y-1">
                <span className="text-xs text-slate-400">5★ Direct Redirects</span>
                <div className="text-2xl font-black text-emerald-400">241</div>
                <span className="text-[10px] text-slate-400">Pushed to Google Maps</span>
              </div>
              <div className="bg-[#131b2e] border border-slate-800 p-5 rounded-2xl space-y-1">
                <span className="text-xs text-slate-400">Bad Reviews Shielded</span>
                <div className="text-2xl font-black text-indigo-400">62</div>
                <span className="text-[10px] text-indigo-300">Intercepted privately</span>
              </div>
              <div className="bg-[#131b2e] border border-emerald-500/30 p-5 rounded-2xl space-y-1 bg-emerald-500/5">
                <span className="text-xs text-slate-400">Recovered Revenue</span>
                <div className="text-2xl font-black text-emerald-400 font-mono">₹{totalRevenueRecovered.toLocaleString('en-IN')}</div>
                <span className="text-[10px] text-emerald-300">Via redeemed vouchers</span>
              </div>
            </div>

            {/* Health Shield Banner */}
            <div className="bg-[#131b2e] border border-amber-500/20 rounded-2xl p-6 space-y-2">
              <div className="flex items-center gap-2">
                <span className="text-amber-400 font-bold text-sm">⚡ Google Local Pack Protection:</span>
                <span className="bg-emerald-500/10 text-emerald-400 text-[10px] px-2 py-0.5 rounded font-mono font-bold">ACTIVE & SAFE</span>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">
                RepShield has intercepted **62 potential 1–3 star public complaints** this month. Your Google Maps local ranking remains protected from star rating drops.
              </p>
            </div>

            {/* Complaint Breakdown */}
            <div className="bg-[#131b2e] border border-slate-800 rounded-2xl p-6 space-y-4">
              <h3 className="text-xs font-bold text-white uppercase tracking-wider">Intercepted Complaint Categories</h3>
              <div className="space-y-3">
                <div>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-slate-300">Slow Service / Wait Time</span>
                    <span className="font-mono text-indigo-400 font-bold">52% (32)</span>
                  </div>
                  <div className="w-full h-2 bg-[#0b0f17] rounded-full overflow-hidden border border-slate-800">
                    <div className="h-full bg-indigo-500 rounded-full" style={{ width: '52%' }} />
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-slate-300">Food Quality / Temp</span>
                    <span className="font-mono text-amber-400 font-bold">31% (19)</span>
                  </div>
                  <div className="w-full h-2 bg-[#0b0f17] rounded-full overflow-hidden border border-slate-800">
                    <div className="h-full bg-amber-500 rounded-full" style={{ width: '31%' }} />
                  </div>
                </div>
              </div>
            </div>

          </div>
        )}

        {/* TAB 2: SMART QR */}
        {activeTab === 'smart-qr' && (
          <div className="space-y-6">
            <div>
              <h2 className="text-xl font-black text-white">Smart QR Standee Generator</h2>
              <p className="text-xs text-slate-400">Generate clean store-wide table/counter standees in 1-click.</p>
            </div>

            <div className="bg-[#131b2e] border border-slate-800 rounded-2xl p-6 max-w-md space-y-4">
              <Link
                href={`/dashboard/print-qr?store=${encodeURIComponent(selectedBranch)}&slug=repshield-store`}
                target="_blank"
                className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-3.5 rounded-xl text-xs flex items-center justify-center gap-2 transition shadow-lg shadow-emerald-600/20"
              >
                🖨️ Open & Print Store Standee PDF
              </Link>
            </div>
          </div>
        )}

        {/* TAB 3: FEEDBACK LOG */}
        {activeTab === 'feedback-log' && (
          <div className="space-y-6">
            <div>
              <h2 className="text-xl font-black text-white">Intercepted Complaints Log</h2>
              <p className="text-xs text-slate-400">Private 1–3 star customer complaints captured internally.</p>
            </div>

            <div className="bg-[#131b2e] border border-slate-800 rounded-2xl overflow-hidden">
              <table className="w-full text-left text-xs">
                <thead className="bg-[#0b0f17] text-slate-400 uppercase text-[10px] tracking-wider border-b border-slate-800">
                  <tr>
                    <th className="p-4">Customer</th>
                    <th className="p-4">Category</th>
                    <th className="p-4">Complaint Message</th>
                    <th className="p-4">Voucher Code</th>
                    <th className="p-4">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/60 text-slate-200">
                  {feedbackLogs.map((log) => (
                    <tr key={log.id} className="hover:bg-slate-800/30 transition">
                      <td className="p-4">
                        <div className="font-bold text-white">{log.name}</div>
                        <div className="text-[10px] text-slate-400">{log.phone}</div>
                      </td>
                      <td className="p-4">
                        <span className="bg-rose-500/10 text-rose-400 border border-rose-500/20 px-2 py-1 rounded-md text-[10px] font-semibold">
                          {log.category}
                        </span>
                      </td>
                      <td className="p-4 max-w-xs text-slate-300">{log.message}</td>
                      <td className="p-4 font-mono text-emerald-400 font-bold">{log.voucherCode}</td>
                      <td className="p-4">
                        <a
                          href={`tel:${log.phone}`}
                          className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold px-3 py-1.5 rounded-lg text-[10px] inline-flex items-center gap-1 transition"
                        >
                          📞 Call Customer
                        </a>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB 4: CASHIER VOUCHER REDEMPTION */}
        {activeTab === 'voucher-redeem' && (
          <div className="space-y-6 max-w-xl">
            <div>
              <h2 className="text-xl font-black text-white">Cashier Voucher Redemption Portal</h2>
              <p className="text-xs text-slate-400">Validate recovery vouchers presented by returning customers to calculate saved revenue.</p>
            </div>

            <div className="bg-[#131b2e] border border-slate-800 rounded-2xl p-6 space-y-4">
              <form onSubmit={handleRedeemVoucher} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Customer Voucher Code</label>
                  <input
                    type="text"
                    placeholder="e.g. RECOVER-8921"
                    value={inputVoucherCode}
                    onChange={(e) => setInputVoucherCode(e.target.value)}
                    className="w-full bg-[#0b0f17] border border-slate-800 rounded-xl p-3 text-xs text-white uppercase font-mono tracking-wider focus:outline-none focus:border-emerald-500"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Total Bill Amount (₹)</label>
                  <input
                    type="number"
                    placeholder="e.g. 1250"
                    value={billAmountInput}
                    onChange={(e) => setBillAmountInput(e.target.value)}
                    className="w-full bg-[#0b0f17] border border-slate-800 rounded-xl p-3 text-xs text-white font-mono focus:outline-none focus:border-emerald-500"
                    required
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black py-3 rounded-xl text-xs transition shadow-lg shadow-emerald-500/20"
                >
                  ✓ Validate & Redeem Voucher
                </button>
              </form>

              {redemptionStatus && (
                <div className={`p-3.5 rounded-xl text-xs font-medium border ${
                  redemptionStatus.success ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-300' : 'bg-rose-500/10 border-rose-500/30 text-rose-300'
                }`}>
                  {redemptionStatus.message}
                </div>
              )}
            </div>
          </div>
        )}

        {/* TAB 5: POST-VISIT REVIEW OUTREACH */}
        {activeTab === 'post-visit-outreach' && (
          <div className="space-y-6 max-w-xl">
            <div>
              <h2 className="text-xl font-black text-white">Post-Visit Review Request Automation</h2>
              <p className="text-xs text-slate-400">Send automatic WhatsApp / SMS review request links to customers post-checkout.</p>
            </div>

            <div className="bg-[#131b2e] border border-slate-800 rounded-2xl p-6 space-y-4">
              <form onSubmit={handleSendOutreach} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Customer Phone Numbers (Comma Separated)</label>
                  <textarea
                    rows={4}
                    placeholder="+919876543210, +919123456789"
                    value={bulkPhoneInput}
                    onChange={(e) => setBulkPhoneInput(e.target.value)}
                    className="w-full bg-[#0b0f17] border border-slate-800 rounded-xl p-3 text-xs text-white font-mono focus:outline-none focus:border-indigo-500"
                    required
                  />
                  <span className="text-[10px] text-slate-500">Sends 1-click friendly review invitation to customer phones.</span>
                </div>

                <button
                  type="submit"
                  className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-bold py-3 rounded-xl text-xs transition shadow-lg shadow-indigo-600/20"
                >
                  🚀 Dispatch Review Invitations
                </button>
              </form>

              {outreachStatus && (
                <div className="p-3.5 rounded-xl text-xs bg-indigo-500/10 border border-indigo-500/30 text-indigo-300 font-medium">
                  {outreachStatus}
                </div>
              )}
            </div>
          </div>
        )}

        {/* TAB 6: GOOGLE REVIEW AUTO-REPLY */}
        {activeTab === 'google-auto-reply' && (
          <div className="space-y-6">
            <div>
              <h2 className="text-xl font-black text-white">Google Maps Review Auto-Reply Engine</h2>
              <p className="text-xs text-slate-400">RepShield AI automatically drafts and posts replies to public 5-star Google reviews.</p>
            </div>

            <div className="bg-[#131b2e] border border-slate-800 rounded-2xl overflow-hidden">
              <div className="p-4 bg-[#0b0f17] border-b border-slate-800 flex justify-between items-center">
                <span className="text-xs font-bold text-slate-200">Google My Business Sync Status</span>
                <span className="bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-[10px] font-mono px-2 py-0.5 rounded font-bold">
                  ● SYNCED & AUTO-RESPONDING
                </span>
              </div>

              <div className="divide-y divide-slate-800/60">
                {googleReviews.map((rev) => (
                  <div key={rev.id} className="p-5 space-y-2">
                    <div className="flex justify-between items-start">
                      <div>
                        <span className="font-bold text-white text-xs">{rev.author}</span>
                        <div className="text-amber-400 text-xs">★★★★★</div>
                      </div>
                      <span className="text-[10px] text-slate-500 font-mono">{rev.time}</span>
                    </div>

                    <p className="text-xs text-slate-300 italic">"{rev.text}"</p>

                    <div className="bg-[#0b0f17] border border-slate-800/80 p-3 rounded-xl text-xs space-y-1">
                      <span className="text-[10px] font-bold text-emerald-400 uppercase tracking-wider">AI Generated Public Reply:</span>
                      <p className="text-slate-400">{rev.aiReply}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* TAB 7: STORE CONTROL CENTER */}
        {activeTab === 'control-center' && (
          <div className="space-y-6 max-w-2xl">
            <div>
              <h2 className="text-xl font-black text-white">Store Control Center</h2>
              <p className="text-xs text-slate-400">Configure store settings, recovery voucher offers, and alert dispatch channels.</p>
            </div>

            <div className="bg-[#131b2e] border border-slate-800 rounded-2xl p-6 space-y-5">
              <div className="space-y-4">
                <h3 className="text-xs font-bold text-slate-200 uppercase tracking-wider">Store Routing Details</h3>
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Store Name</label>
                  <input
                    type="text"
                    value={selectedBranch}
                    onChange={(e) => setSelectedBranch(e.target.value)}
                    className="w-full bg-[#0b0f17] border border-slate-800 rounded-xl p-3 text-xs text-white"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Google Maps Direct Review Link</label>
                  <input
                    type="text"
                    value={googleMapsUrl}
                    onChange={(e) => setGoogleMapsUrl(e.target.value)}
                    className="w-full bg-[#0b0f17] border border-slate-800 rounded-xl p-3 text-xs text-white"
                  />
                </div>
              </div>

              <hr className="border-slate-800" />

              {/* WhatsApp Alert Number Setup */}
              <div className="space-y-4">
                <h3 className="text-xs font-bold text-emerald-400 uppercase tracking-wider">📲 Instant WhatsApp Alert Settings</h3>
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Manager WhatsApp Number for Emergency Alerts</label>
                  <input
                    type="text"
                    value={whatsappAlertPhone}
                    onChange={(e) => setWhatsappAlertPhone(e.target.value)}
                    className="w-full bg-[#0b0f17] border border-slate-800 rounded-xl p-3 text-xs text-white font-mono"
                    placeholder="+91 98765 43210"
                  />
                  <p className="text-[10px] text-slate-500 mt-1">When a 1–3 star complaint is intercepted, an alert SMS/WhatsApp is sent to this number instantly.</p>
                </div>
              </div>

              <hr className="border-slate-800" />

              {/* Voucher Specs */}
              <div className="space-y-4">
                <h3 className="text-xs font-bold text-slate-200 uppercase tracking-wider">Recovery Voucher Engine</h3>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1">Discount Offer</label>
                    <input
                      type="text"
                      value={voucherDiscount}
                      onChange={(e) => setVoucherDiscount(e.target.value)}
                      className="w-full bg-[#0b0f17] border border-slate-800 rounded-xl p-3 text-xs text-white"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1">Expiry (Days)</label>
                    <input
                      type="number"
                      value={voucherExpiryDays}
                      onChange={(e) => setVoucherExpiryDays(Number(e.target.value))}
                      className="w-full bg-[#0b0f17] border border-slate-800 rounded-xl p-3 text-xs text-white"
                    />
                  </div>
                </div>
              </div>

              <button className="bg-indigo-600 hover:bg-indigo-500 text-white font-bold px-6 py-2.5 rounded-xl text-xs transition">
                Save Control Center Configuration
              </button>
            </div>
          </div>
        )}

        {/* TAB 8: BILLING */}
        {activeTab === 'billing' && (
          <div className="space-y-6">
            <div>
              <h2 className="text-xl font-black text-white">Billing & Plan Subscription</h2>
              <p className="text-xs text-slate-400">All-in-one protection tier for local businesses.</p>
            </div>

            <div className="bg-[#131b2e] border border-emerald-500/30 rounded-3xl p-8 max-w-xl space-y-6 shadow-2xl relative overflow-hidden">
              <div className="flex justify-between items-start border-b border-slate-800/80 pb-6">
                <div>
                  <h3 className="text-lg font-black text-white">Shield Pro Plan</h3>
                  <p className="text-xs text-slate-400">Complete Local SEO Protection & Recovery Engine</p>
                </div>
                <div className="text-right">
                  <span className="text-3xl font-black text-emerald-400">₹2,500</span>
                  <span className="text-xs text-slate-400"> / mo</span>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs text-slate-300">
                <div className="flex items-center gap-2"><span className="text-emerald-400 font-bold">✓</span> Smart Dynamic QR Interception</div>
                <div className="flex items-center gap-2"><span className="text-emerald-400 font-bold">✓</span> AI Apology Generator (&lt; 5s)</div>
                <div className="flex items-center gap-2"><span className="text-emerald-400 font-bold">✓</span> Instant WhatsApp Manager Alerts</div>
                <div className="flex items-center gap-2"><span className="text-emerald-400 font-bold">✓</span> Voucher Cashier Redemption Portal</div>
                <div className="flex items-center gap-2"><span className="text-emerald-400 font-bold">✓</span> Google Review Auto-Reply Engine</div>
                <div className="flex items-center gap-2"><span className="text-emerald-400 font-bold">✓</span> Post-Visit WhatsApp Review Request</div>
              </div>

              <button className="w-full bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black py-4 rounded-xl text-xs transition shadow-lg shadow-emerald-500/20">
                Lock Subscription Plan →
              </button>
            </div>
          </div>
        )}

      </main>

    </div>
  );
}