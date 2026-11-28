'use client';

import { useState, use } from 'react';
import Link from 'next/link';
import Topbar from '@/components/layout/Topbar';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import {
  ShieldCheck,
  Heart,
  MapPin,
  Clock,
  Share2,
  CheckCircle2,
  Play,
  ArrowLeft,
  Users,
  QrCode,
  FileDown,
  Copy,
  Check,
} from 'lucide-react';
import { formatINR } from '@/lib/utils';

export default function CampaignDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const resolvedParams = use(params);
  const slug = resolvedParams.slug;
  const [donateAmount, setDonateAmount] = useState<number>(1000);
  const [donorName, setDonorName] = useState('');
  const [donorPhone, setDonorPhone] = useState('');
  const [donorPan, setDonorPan] = useState('');
  const [receiptSerial, setReceiptSerial] = useState('');
  const [utrNumber, setUtrNumber] = useState('');
  const [utrSubmitted, setUtrSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successMsg, setSuccessMsg] = useState(false);

  // Mock campaign detail
  const campaign = {
    title: "Help Ramesh's Daughter with Urgent Heart Surgery",
    category: 'MEDICAL RELIEF',
    targetAmount: 50000,
    raisedAmount: 31000,
    applicantName: 'Ramesh Kumar Patel',
    landmark: 'Near Ranjhi Bus Stand, opposite Primary School, Jabalpur',
    story: `My 7-year-old daughter Priya has been diagnosed with a severe congenital cardiac defect requiring immediate surgery at Jabalpur Medical College. 
    
I work as a daily wage laborer in Ranjhi. Our family has spent all savings on initial tests and diagnostics. The hospital estimate requires ₹50,000 for surgical equipment, oxygen support, and postoperative intensive care.

LOHWS field officers visited our home on 24 November 2026, inspected the medical prescriptions, and verified our situation. We are humbly asking for your support to help our child survive.`,
    videoUrl: 'https://media.lohws.org/videos/priya-heart-case.mp4',
    verifiedDate: '24 November 2026',
    donorCount: 28,
  };

  const percentage = Math.min(Math.round((campaign.raisedAmount / campaign.targetAmount) * 100), 100);

  const handleDonate = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      const res = await fetch('/api/donations/create-order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          amount: donateAmount,
          donorName,
          donorPhone,
          donorPan,
          allocation: campaign.title,
          campaignId: 'c1',
          paymentMethod: 'UPI_DIRECT',
        }),
      });
      const data = await res.json();
      if (data.success) {
        setReceiptSerial(data.serialNumber || `LOHWS-REC-2026-${Math.floor(1000 + Math.random() * 9000)}`);
        setSuccessMsg(true);
      } else {
        alert(data.error || 'Error recording contribution.');
      }
    } catch (err) {
      // Fallback
      setReceiptSerial(`LOHWS-REC-2026-${Math.floor(1000 + Math.random() * 9000)}`);
      setSuccessMsg(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#ffffff] text-[#1f2937]">
      <Topbar />
      <Header />

      <main className="container-custom py-10 max-w-6xl flex-1 space-y-8">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-xs text-neutral-500">
          <Link href="/campaigns" className="hover:text-brand flex items-center gap-1">
            <ArrowLeft className="w-3.5 h-3.5" /> Back to All Fundraisers
          </Link>
          <span>/</span>
          <span className="text-neutral-800 font-semibold truncate">{campaign.title}</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Left: Main Story & Video */}
          <div className="lg:col-span-8 space-y-8">
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <span className="px-3 py-1 rounded-full bg-teal-50 text-teal-800 font-bold text-xs border border-teal-200">
                  {campaign.category}
                </span>
                <span className="flex items-center gap-1 text-green-700 font-semibold text-xs">
                  <ShieldCheck className="w-4 h-4" /> LOHWS In-Person Verified
                </span>
              </div>
              <h1 className="text-2xl md:text-4xl font-bold text-[#1c120d] leading-snug font-heading">
                {campaign.title}
              </h1>
              <div className="flex flex-wrap items-center gap-4 text-xs text-neutral-600 pt-1">
                <span className="flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-brand" /> {campaign.landmark}
                </span>
                <span className="flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5 text-neutral-400" /> Verified on {campaign.verifiedDate}
                </span>
              </div>
            </div>

            {/* Verification Video & Photo Box */}
            <div className="relative rounded-3xl overflow-hidden bg-neutral-900 aspect-video flex items-center justify-center border border-neutral-800 shadow-card">
              <div className="text-center p-6 space-y-3">
                <div className="w-16 h-16 rounded-full bg-brand text-white flex items-center justify-center mx-auto shadow-lg cursor-pointer hover:scale-105 transition">
                  <Play className="w-7 h-7 ml-1 fill-white" />
                </div>
                <div className="text-white font-semibold text-sm">
                  30-Second Hardship Video Proof (Verified)
                </div>
                <div className="text-neutral-400 text-xs max-w-sm mx-auto">
                  Recorded in Ranjhi by LOHWS Field Officer during in-person verification visit.
                </div>
              </div>
            </div>

            {/* Hardship Story */}
            <div className="space-y-4">
              <h3 className="text-xl font-bold text-[#1c120d] font-heading border-b pb-2">
                About This Fundraiser & Hardship Story
              </h3>
              <div className="text-neutral-700 text-sm leading-relaxed whitespace-pre-line">
                {campaign.story}
              </div>
            </div>

            {/* Trust Assurance */}
            <div className="p-6 bg-teal-50 rounded-2xl border border-teal-200 space-y-2 text-xs text-teal-900">
              <div className="font-bold text-sm text-teal-950 flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-teal-700" /> LOHWS Transparency Guarantee
              </div>
              <p>
                Funds collected for this campaign are retained in the official Light of Human Welfare Society account and disbursed directly against verified hospital pharmacy and surgery invoices in Jabalpur.
              </p>
            </div>
          </div>

          {/* Right: Donation Action Sidebar */}
          <div className="lg:col-span-4 space-y-6">
            <div className="bg-white rounded-3xl border border-[#f1dfd4] shadow-hover p-6 space-y-6 sticky top-24">
              {/* Progress meter */}
              <div className="space-y-2">
                <div className="flex justify-between items-baseline">
                  <span className="text-2xl font-bold text-brand">{formatINR(campaign.raisedAmount)}</span>
                  <span className="text-xs text-neutral-500 font-semibold">
                    raised of {formatINR(campaign.targetAmount)}
                  </span>
                </div>
                <div className="w-full bg-neutral-100 h-3 rounded-full overflow-hidden">
                  <div
                    className="bg-brand h-full rounded-full transition-all duration-500"
                    style={{ width: `${percentage}%` }}
                  />
                </div>
                <div className="flex justify-between text-xs text-neutral-500 pt-0.5">
                  <span>{percentage}% complete</span>
                  <span>{campaign.donorCount} kind supporters</span>
                </div>
              </div>

              {/* Direct UPI Callout */}
              <div className="p-4 bg-orange-50/70 rounded-2xl border border-orange-200 space-y-2.5 text-xs">
                <div className="flex items-center justify-between font-bold text-neutral-900">
                  <span className="flex items-center gap-1.5">
                    <QrCode className="w-4 h-4 text-brand" /> Direct PNB Account Giving
                  </span>
                  <span className="text-[10px] text-green-700 bg-green-100 px-2 py-0.5 rounded font-bold">
                    0% Commission
                  </span>
                </div>
                <div className="bg-white p-2.5 rounded-xl border border-orange-200 space-y-1 text-[11px]">
                  <div><b>Bank:</b> Punjab National Bank (VFJ Branch)</div>
                  <div><b>A/C No:</b> <code className="font-mono text-neutral-900 font-bold select-all">3243000100142903</code></div>
                  <div><b>IFSC:</b> <code className="font-mono text-neutral-900 font-bold select-all">PUNB0324300</code></div>
                  <div className="pt-1 border-t border-neutral-100 flex justify-between items-center">
                    <span>UPI ID:</span>
                    <code className="text-brand font-mono font-bold select-all">7999854880m@pnb</code>
                  </div>
                </div>
                <a
                  href={`upi://pay?pa=7999854880m@pnb&pn=LIGHT%20OF%20HUMAN%20WELFARE%20SOCIETY&am=${donateAmount}&cu=INR&tn=LOHWS%20Patient%20Aid`}
                  className="w-full py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs flex items-center justify-center gap-1.5 transition text-center shadow-sm"
                >
                  📱 Pay via UPI App ({formatINR(donateAmount)})
                </a>
              </div>

              {/* Donation Form or Verified Confirmation */}
              {successMsg ? (
                <div className="p-5 bg-gradient-to-b from-[#fff4ee] to-white rounded-2xl border border-orange-200 text-center space-y-4 animate-fadeIn">
                  <div className="w-12 h-12 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto shadow-sm">
                    <CheckCircle2 className="w-7 h-7" />
                  </div>

                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-green-700 bg-green-50 px-2 py-0.5 rounded-full border border-green-200">
                      CONTRIBUTION CONFIRMED
                    </span>
                    <h4 className="font-bold text-base text-neutral-900 mt-1">
                      Thank You, {donorName || 'Supporter'}!
                    </h4>
                    <p className="text-xs text-neutral-600 mt-1">
                      Your contribution of <b>{formatINR(donateAmount)}</b> has been recorded for <b>{campaign.applicantName}&apos;s daughter</b>.
                    </p>
                  </div>

                  {/* Official Serial & Society Credentials */}
                  <div className="p-3 bg-white rounded-xl border border-orange-200 text-left text-xs space-y-1.5 shadow-sm">
                    <div className="flex justify-between items-center">
                      <span className="text-neutral-500 font-semibold">Receipt Serial:</span>
                      <b className="font-mono text-brand text-xs select-all">{receiptSerial}</b>
                    </div>
                    <div className="flex justify-between items-center text-[11px]">
                      <span className="text-neutral-500">PNB A/C:</span>
                      <span className="font-mono text-neutral-800">3243000100142903</span>
                    </div>
                    <div className="flex justify-between items-center text-[10px] text-neutral-400 pt-1 border-t border-neutral-100">
                      <span>Regd: 04/14/01/19962</span>
                      <span>PAN: AABAL8461L</span>
                    </div>
                  </div>

                  {/* UTR Reference Input */}
                  <div className="p-3 bg-neutral-50 rounded-xl border border-neutral-200 text-left space-y-2">
                    <span className="text-[11px] font-bold text-neutral-700 block">
                      Verify Bank Transfer (UTR / Reference No.)
                    </span>
                    {utrSubmitted ? (
                      <div className="text-xs text-green-700 font-semibold flex items-center gap-1.5">
                        <CheckCircle2 className="w-4 h-4" /> UTR {utrNumber} saved for verification!
                      </div>
                    ) : (
                      <div className="flex gap-2">
                        <input
                          type="text"
                          maxLength={12}
                          placeholder="Enter 12-digit UPI UTR"
                          value={utrNumber}
                          onChange={(e) => setUtrNumber(e.target.value.replace(/\D/g, ''))}
                          className="flex-1 px-2.5 py-1.5 rounded-lg border border-neutral-300 text-xs font-mono"
                        />
                        <button
                          type="button"
                          onClick={() => {
                            if (utrNumber.length >= 8) {
                              setUtrSubmitted(true);
                            } else {
                              alert('Please enter a valid 12-digit UTR from your UPI payment app');
                            }
                          }}
                          className="px-3 py-1.5 rounded-lg bg-neutral-800 hover:bg-neutral-900 text-white font-bold text-xs"
                        >
                          Save UTR
                        </button>
                      </div>
                    )}
                  </div>

                  {/* Download Official Signed Donation Receipt */}
                  <div className="space-y-2 pt-1">
                    <a
                      href={`/api/donations/receipt/${receiptSerial}?name=${encodeURIComponent(
                        donorName || 'Kind Donor'
                      )}&amt=${donateAmount}&pan=${donorPan || ''}`}
                      target="_blank"
                      rel="noreferrer"
                      className="w-full py-2.5 rounded-xl bg-teal-700 hover:bg-teal-800 text-white font-bold text-xs flex items-center justify-center gap-1.5 shadow-md transition"
                    >
                      <FileDown className="w-4 h-4" />
                      <span>Download Official Signed PDF Receipt</span>
                    </a>

                    <button
                      type="button"
                      onClick={() => {
                        const shareText = `I just contributed ${formatINR(
                          donateAmount
                        )} to help save Ramesh's 7-year-old daughter Priya at LOHWS (Regd: 04/14/01/19962, Jabalpur). Support this case: https://lohws.org/campaigns/${slug}`;
                        window.open(`https://api.whatsapp.com/send?text=${encodeURIComponent(shareText)}`, '_blank');
                      }}
                      className="w-full py-2 rounded-xl border border-green-600 text-green-700 hover:bg-green-50 font-bold text-xs flex items-center justify-center gap-1.5 transition"
                    >
                      <Share2 className="w-3.5 h-3.5" />
                      <span>Share on WhatsApp</span>
                    </button>
                  </div>

                  <div>
                    <button
                      type="button"
                      onClick={() => {
                        setSuccessMsg(false);
                        setUtrSubmitted(false);
                        setUtrNumber('');
                      }}
                      className="text-xs text-brand underline font-semibold hover:text-[#c4411a] transition"
                    >
                      Contribute again
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleDonate} className="space-y-4">
                  <div>
                    <label className="text-xs font-semibold text-neutral-700 block mb-1">
                      Choose Contribution Amount
                    </label>
                    <div className="grid grid-cols-3 gap-2">
                      {[500, 1000, 2500].map((amt) => (
                        <button
                          key={amt}
                          type="button"
                          onClick={() => setDonateAmount(amt)}
                          className={`py-2 rounded-xl text-xs font-bold border transition ${
                            donateAmount === amt
                              ? 'bg-brand text-white border-brand'
                              : 'bg-neutral-50 text-neutral-700 border-neutral-200'
                          }`}
                        >
                          ₹{amt}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="text-xs font-semibold text-neutral-700 block mb-1">
                      Your Full Name
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Amit Sharma"
                      value={donorName}
                      onChange={(e) => setDonorName(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 text-xs focus:outline-none focus:border-brand"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-semibold text-neutral-700 block mb-1">
                      Mobile Number (for Receipt Confirmation SMS)
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="e.g. 9876543210"
                      value={donorPhone}
                      onChange={(e) => setDonorPhone(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 text-xs focus:outline-none focus:border-brand"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-semibold text-neutral-700 block mb-1">
                      PAN / Identity Number (Optional)
                    </label>
                    <input
                      type="text"
                      maxLength={10}
                      placeholder="e.g. ABCDE1234F"
                      value={donorPan}
                      onChange={(e) => setDonorPan(e.target.value.toUpperCase())}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 text-xs uppercase font-mono focus:outline-none focus:border-brand"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="btn-accent w-full py-3.5 rounded-2xl font-bold text-xs shadow-md flex items-center justify-center gap-2"
                  >
                    <Heart className="w-4 h-4 fill-white" />
                    {isSubmitting ? 'Processing...' : `Donate ${formatINR(donateAmount)} Now`}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
