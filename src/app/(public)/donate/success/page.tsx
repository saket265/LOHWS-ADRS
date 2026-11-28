'use client';

import { Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import Topbar from '@/components/layout/Topbar';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import { CheckCircle2, FileDown, Heart } from 'lucide-react';
import { formatINR } from '@/lib/utils';

function DonationSuccessContent() {
  const searchParams = useSearchParams();
  const receiptId = searchParams.get('id') || 'LOHWS-REC-2026-0001';
  const amount = parseFloat(searchParams.get('amt') || '1000');
  const donorName = searchParams.get('name') || 'Kind Supporter';

  return (
    <div className="min-h-screen flex flex-col bg-[#fbf7ee] text-[#1f2937]">
      <Topbar />
      <Header />

      <main className="container-custom py-16 max-w-2xl flex-1">
        <div className="bg-white rounded-3xl border border-[#f1dfd4] shadow-card p-8 md:p-12 text-center space-y-6">
          <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto shadow-sm">
            <CheckCircle2 className="w-10 h-10" />
          </div>

          <div className="space-y-2">
            <span className="text-xs font-bold uppercase tracking-wider text-green-700 bg-green-50 px-3 py-1 rounded-full border border-green-200">
              CONTRIBUTION RECORDED
            </span>
            <h1 className="text-2xl md:text-3xl font-bold text-[#1c120d] font-heading">
              Thank You for Your Generosity, {donorName}!
            </h1>
            <p className="text-xs md:text-sm text-neutral-600 max-w-md mx-auto leading-relaxed">
              Your noble support of <b>{formatINR(amount)}</b> empowers children and families in Jabalpur with dignity, warmth, and education.
            </p>
          </div>

          {/* Receipt Info Box */}
          <div className="p-6 bg-[#fff4ee] rounded-2xl border border-[#f1dfd4] space-y-3 text-left">
            <div className="flex justify-between items-center text-xs">
              <span className="text-neutral-500 font-semibold">Official Receipt Serial:</span>
              <span className="font-mono font-bold text-brand text-sm">{receiptId}</span>
            </div>
            <div className="flex justify-between items-center text-xs">
              <span className="text-neutral-500 font-semibold">Beneficiary Society:</span>
              <span className="font-semibold text-neutral-800">Light of Human Welfare Society, Jabalpur</span>
            </div>
            <div className="flex justify-between items-center text-xs">
              <span className="text-neutral-500 font-semibold">Registration & PAN:</span>
              <span className="text-neutral-700 font-mono text-[11px]">Reg: 04/14/01/19962 • PAN: AABAL8461L</span>
            </div>
            <div className="flex justify-between items-center text-xs">
              <span className="text-neutral-500 font-semibold">Official Society Bank:</span>
              <span className="text-neutral-800 font-medium">PNB VFJ Branch (A/C: 3243000100142903)</span>
            </div>
            <div className="flex justify-between items-center text-xs pt-1 border-t border-orange-100">
              <span className="text-neutral-500 font-semibold">Direct UPI ID:</span>
              <span className="font-mono text-neutral-800 font-bold select-all">7999854880m@pnb</span>
            </div>
          </div>

          {/* Download Receipt Button & WhatsApp Share */}
          <div className="pt-2 flex flex-col sm:flex-row justify-center items-center gap-3">
            <a
              href={`/api/donations/receipt/${receiptId}?name=${encodeURIComponent(
                donorName
              )}&amt=${amount}`}
              target="_blank"
              rel="noreferrer"
              className="btn-accent px-6 py-3 rounded-full text-xs font-semibold flex items-center justify-center gap-2 shadow-md w-full sm:w-auto"
            >
              <FileDown className="w-4 h-4" />
              Download Official Donation PDF Receipt
            </a>
            <button
              onClick={() => {
                const text = `I just contributed ${formatINR(
                  amount
                )} to Light of Human Welfare Society (Regd: 04/14/01/19962) in Jabalpur for child welfare & education! You can also support: https://lohws.org`;
                window.open(`https://api.whatsapp.com/send?text=${encodeURIComponent(text)}`, '_blank');
              }}
              className="px-6 py-3 rounded-full border border-green-600 text-green-700 hover:bg-green-50 text-xs font-semibold transition w-full sm:w-auto"
            >
              Share on WhatsApp
            </button>
            <Link
              href="/"
              className="px-6 py-3 rounded-full border border-neutral-300 hover:bg-neutral-50 text-neutral-700 text-xs font-semibold transition w-full sm:w-auto"
            >
              Return to Website
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}

export default function DonationSuccessPage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center text-neutral-500 text-sm">Loading receipt details...</div>}>
      <DonationSuccessContent />
    </Suspense>
  );
}
