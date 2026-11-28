'use client';

import Link from 'next/link';
import {
  Heart,
  FileDown,
  ArrowLeft,
  Calendar,
  Gift,
  CheckCircle2,
} from 'lucide-react';
import { formatINR } from '@/lib/utils';

export default function DonorPortalPage() {
  const donations = [
    {
      id: 'LOHWS-REC-2026-0041',
      date: '24 Nov 2026',
      amount: 2500,
      cause: 'Winter Blanket Relief Drive',
      method: 'Direct UPI (PNB)',
      status: 'COMPLETED',
    },
    {
      id: 'LOHWS-REC-2026-0012',
      date: '10 Nov 2026',
      amount: 1000,
      cause: 'Child Evening Coaching Books',
      method: 'Razorpay NetBanking',
      status: 'COMPLETED',
    },
  ];

  return (
    <div className="min-h-screen bg-neutral-100 flex flex-col font-sans">
      <header className="bg-gradient-to-r from-[#1c120d] to-[#3b1d10] text-white px-6 py-4 flex items-center justify-between shadow-sm">
        <div className="flex items-center gap-4">
          <Link href="/" className="text-xs text-neutral-400 hover:text-white flex items-center gap-1 transition">
            <ArrowLeft className="w-4 h-4" /> Public Website
          </Link>
          <span className="text-neutral-700">|</span>
          <div className="flex items-center gap-2">
            <Heart className="w-5 h-5 text-orange-500 fill-orange-500" />
            <h1 className="font-bold text-base tracking-wide">
              LOHWS Donor Dashboard & Receipts
            </h1>
          </div>
        </div>
      </header>

      <div className="max-w-6xl mx-auto px-6 py-8 flex-1 space-y-6 w-full">
        {/* Donor Impact Banner */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-neutral-200 flex flex-wrap justify-between items-center gap-4">
          <div>
            <span className="text-xs font-semibold text-neutral-500">Welcome, Supporter</span>
            <h2 className="text-xl font-bold text-[#1c120d]">Your Noble Contributions</h2>
            <p className="text-xs text-neutral-500 mt-1">
              Official society signed receipts available for download below.
            </p>
          </div>
          <div className="text-right">
            <span className="text-xs text-neutral-500">Total Lifetime Giving</span>
            <b className="text-3xl font-bold text-brand block">{formatINR(3500)}</b>
          </div>
        </div>

        {/* History & Donation Receipts */}
        <div className="bg-white rounded-2xl shadow-sm border border-neutral-200 overflow-hidden">
          <div className="p-5 border-b border-neutral-100 flex items-center justify-between">
            <h3 className="font-bold text-sm text-[#1c120d]">Donation History & Official Receipts</h3>
            <span className="text-xs text-neutral-400">2 Contributions</span>
          </div>

          <div className="divide-y divide-neutral-100">
            {donations.map((d) => (
              <div key={d.id} className="p-5 flex flex-wrap justify-between items-center gap-4">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-mono font-bold text-brand">{d.id}</span>
                    <span className="text-xs text-neutral-400 flex items-center gap-1">
                      <Calendar className="w-3 h-3" /> {d.date}
                    </span>
                  </div>
                  <h4 className="font-bold text-sm text-[#1c120d]">{d.cause}</h4>
                  <div className="text-xs text-neutral-500">{d.method}</div>
                </div>

                <div className="flex items-center gap-4">
                  <b className="text-lg font-bold text-[#1c120d]">{formatINR(d.amount)}</b>
                  <button
                    onClick={() => alert(`Downloading official PDF receipt for ${d.id}`)}
                    className="px-4 py-2 rounded-xl bg-orange-50 hover:bg-orange-100 text-brand font-semibold text-xs flex items-center gap-1.5 border border-orange-200 transition"
                  >
                    <FileDown className="w-3.5 h-3.5" />
                    Download PDF Receipt
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
