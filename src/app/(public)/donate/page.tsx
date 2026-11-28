'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Topbar from '@/components/layout/Topbar';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import {
  Heart,
  QrCode,
  ShieldCheck,
  CheckCircle2,
  Lock,
} from 'lucide-react';
import { formatINR } from '@/lib/utils';

export default function DonatePage() {
  const router = useRouter();
  const [amount, setAmount] = useState<number>(1000);
  const [customAmount, setCustomAmount] = useState<string>('');
  const [donorName, setDonorName] = useState<string>('');
  const [donorPhone, setDonorPhone] = useState<string>('');
  const [donorEmail, setDonorEmail] = useState<string>('');
  const [donorPan, setDonorPan] = useState<string>('');
  const [allocation, setAllocation] = useState<string>('Where Needed Most');
  const [paymentMode, setPaymentMode] = useState<'UPI_DIRECT' | 'RAZORPAY'>('UPI_DIRECT');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const finalAmount = customAmount ? parseFloat(customAmount) || 0 : amount;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (finalAmount <= 0) return;

    setIsSubmitting(true);
    try {
      const res = await fetch('/api/donations/create-order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          amount: finalAmount,
          donorName,
          donorPhone,
          donorEmail,
          donorPan,
          allocation,
          paymentMethod: paymentMode,
        }),
      });

      const data = await res.json();
      if (data.success) {
        router.push(
          `/donate/success?id=${data.serialNumber}&amt=${finalAmount}&name=${encodeURIComponent(
            donorName
          )}`
        );
      } else {
        alert(data.error || 'Failed to process contribution');
      }
    } catch (err) {
      alert('Network error. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#fbf7ee] text-[#1f2937]">
      <Topbar />
      <Header />

      <main className="container-custom py-12 max-w-4xl flex-1">
        <div className="bg-white rounded-3xl border border-[#f1dfd4] shadow-card overflow-hidden">
          {/* Header Banner */}
          <div className="bg-gradient-to-r from-[#1c120d] to-[#3b1d10] text-white p-8 md:p-10 space-y-3">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-accent-amber/20 text-accent-amber text-xs font-bold">
              <ShieldCheck className="w-4 h-4" /> 100% SECURE & VERIFIED DONATION
            </div>
            <h1 className="text-2xl md:text-4xl font-bold font-heading">
              Support Underprivileged Children in Jabalpur
            </h1>
            <p className="text-xs md:text-sm text-neutral-300 max-w-2xl">
              Choose zero-commission direct PNB UPI transfer or pay securely with Credit/Debit Cards and NetBanking. Instant signed donation PDF receipts generated automatically.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="p-5 sm:p-8 md:p-10 space-y-6 sm:space-y-8">
            {/* Amount Selection */}
            <div className="space-y-3">
              <label className="text-sm font-bold text-[#1c120d] block">
                1. Select Contribution Amount
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
                {[250, 500, 1000, 2500, 5000].map((amt) => (
                  <button
                    key={amt}
                    type="button"
                    onClick={() => {
                      setAmount(amt);
                      setCustomAmount('');
                    }}
                    className={`py-3 rounded-2xl text-sm font-bold border transition ${
                      amount === amt && !customAmount
                        ? 'bg-brand text-white border-brand shadow-sm'
                        : 'bg-neutral-50 text-neutral-700 border-neutral-200 hover:border-brand'
                    }`}
                  >
                    ₹{amt}
                  </button>
                ))}
              </div>

              <div>
                <input
                  type="number"
                  min="10"
                  placeholder="Or enter custom amount in INR (₹)"
                  value={customAmount}
                  onChange={(e) => setCustomAmount(e.target.value)}
                  className="w-full px-4 py-3 rounded-2xl border border-neutral-300 text-sm focus:outline-none focus:border-brand"
                />
              </div>
            </div>

            {/* Allocation */}
            <div className="space-y-2">
              <label className="text-sm font-bold text-[#1c120d] block">
                2. Allocate Contribution To
              </label>
              <select
                value={allocation}
                onChange={(e) => setAllocation(e.target.value)}
                className="w-full px-4 py-3 rounded-2xl border border-neutral-300 text-sm focus:outline-none focus:border-brand bg-white"
              >
                <option>Where Needed Most (General Society Fund)</option>
                <option>Child Education, Books & Free Coaching</option>
                <option>Winter Blanket Relief Drive</option>
                <option>Emergency Medical & Patient Surgery Aid</option>
              </select>
            </div>

            {/* Donor Information */}
            <div className="space-y-4">
              <label className="text-sm font-bold text-[#1c120d] block border-b pb-2">
                3. Donor Information (for Official Donation Receipt)
              </label>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-semibold text-neutral-700 block mb-1">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Ramesh Kumar Patel"
                    value={donorName}
                    onChange={(e) => setDonorName(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl border border-neutral-300 text-sm focus:outline-none focus:border-brand"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-neutral-700 block mb-1">
                    Mobile Number *
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="e.g. 9876543210"
                    value={donorPhone}
                    onChange={(e) => setDonorPhone(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl border border-neutral-300 text-sm focus:outline-none focus:border-brand"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-neutral-700 block mb-1">
                    Email Address (for PDF Receipt)
                  </label>
                  <input
                    type="email"
                    placeholder="e.g. ramesh@example.com"
                    value={donorEmail}
                    onChange={(e) => setDonorEmail(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl border border-neutral-300 text-sm focus:outline-none focus:border-brand"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-neutral-700 block mb-1">
                    PAN / Identity Number (Optional)
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. ABCDE1234F"
                    value={donorPan}
                    onChange={(e) => setDonorPan(e.target.value.toUpperCase())}
                    className="w-full px-4 py-2.5 rounded-xl border border-neutral-300 text-sm focus:outline-none focus:border-brand font-mono"
                  />
                </div>
              </div>
            </div>

            {/* Payment Method Selector */}
            <div className="space-y-3">
              <label className="text-sm font-bold text-[#1c120d] block">
                4. Select Payment Method
              </label>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div
                  onClick={() => setPaymentMode('UPI_DIRECT')}
                  className={`p-5 rounded-2xl border-2 cursor-pointer transition flex items-start gap-4 ${
                    paymentMode === 'UPI_DIRECT'
                      ? 'border-brand bg-orange-50/50'
                      : 'border-neutral-200 hover:border-neutral-300'
                  }`}
                >
                  <QrCode className="w-6 h-6 text-brand shrink-0 mt-0.5" />
                  <div>
                    <div className="font-bold text-sm text-[#1c120d]">
                      Direct 0% Fee PNB Account & UPI (Recommended)
                    </div>
                    <div className="text-xs text-neutral-500 mt-0.5">
                      Pay directly to Light of Human Welfare Society Punjab National Bank VFJ account. 0% deductions.
                    </div>
                  </div>
                </div>

                <div
                  onClick={() => setPaymentMode('RAZORPAY')}
                  className={`p-5 rounded-2xl border-2 cursor-pointer transition flex items-start gap-4 ${
                    paymentMode === 'RAZORPAY'
                      ? 'border-brand bg-orange-50/50'
                      : 'border-neutral-200 hover:border-neutral-300'
                  }`}
                >
                  <Lock className="w-6 h-6 text-teal-accent shrink-0 mt-0.5" />
                  <div>
                    <div className="font-bold text-sm text-[#1c120d]">
                      Cards & NetBanking (Payment Gateway)
                    </div>
                    <div className="text-xs text-neutral-500 mt-0.5">
                      Credit cards, debit cards, corporate banking, international cards.
                    </div>
                  </div>
                </div>
              </div>

              {/* Official Society Bank Details Box when UPI_DIRECT */}
              {paymentMode === 'UPI_DIRECT' && (
                <div className="p-5 bg-gradient-to-r from-orange-50 to-amber-50 rounded-2xl border border-orange-200 space-y-3 mt-3 animate-fadeIn">
                  <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-2">
                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-wider text-green-700 bg-green-100 px-2 py-0.5 rounded">
                        OFFICIAL VERIFIED NGO ACCOUNT
                      </span>
                      <h4 className="font-bold text-sm text-neutral-900 mt-1">
                        Punjab National Bank (VFJ Branch, Jabalpur)
                      </h4>
                      <div className="text-xs text-neutral-600">
                        Beneficiary: <b>LIGHT OF HUMAN WELFARE SOCIETY</b>
                      </div>
                    </div>
                    <div className="text-right text-[11px] text-neutral-500">
                      <span>Regd. No: <b>04/14/01/19962</b></span>
                      <br />
                      <span>PAN: <b>AABAL8461L</b></span>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs pt-1">
                    <div className="bg-white p-2.5 rounded-xl border border-orange-200">
                      <span className="text-[10px] text-neutral-400 block font-bold">ACCOUNT NUMBER</span>
                      <b className="font-mono text-neutral-900 select-all">3243000100142903</b>
                    </div>
                    <div className="bg-white p-2.5 rounded-xl border border-orange-200">
                      <span className="text-[10px] text-neutral-400 block font-bold">IFSC CODE</span>
                      <b className="font-mono text-neutral-900 select-all">PUNB0324300</b>
                    </div>
                    <div className="bg-white p-2.5 rounded-xl border border-orange-200">
                      <span className="text-[10px] text-neutral-400 block font-bold">PRIMARY UPI ID</span>
                      <b className="font-mono text-orange-600 select-all">7999854880m@pnb</b>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Total Box & Submit */}
            <div className="p-5 sm:p-6 bg-[#fff4ee] rounded-2xl border border-[#f1dfd4] flex flex-col sm:flex-row justify-between items-stretch sm:items-center gap-4">
              <div>
                <span className="text-xs text-neutral-600 font-semibold block">Total Giving Amount:</span>
                <span className="text-2xl sm:text-3xl font-bold text-brand">{formatINR(finalAmount)}</span>
              </div>
              <button
                type="submit"
                disabled={finalAmount <= 0 || isSubmitting}
                className="btn-accent px-6 sm:px-8 py-3.5 rounded-2xl font-bold text-sm shadow-md disabled:opacity-50 flex items-center justify-center gap-2 w-full sm:w-auto"
              >
                <Heart className="w-4 h-4 fill-white" />
                {isSubmitting ? 'Processing...' : `Confirm & Give ${formatINR(finalAmount)}`}
              </button>
            </div>
          </form>
        </div>
      </main>

      <Footer />
    </div>
  );
}
