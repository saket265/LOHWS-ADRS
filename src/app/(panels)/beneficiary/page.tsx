'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  Smartphone,
  CheckCircle2,
  Clock,
  ArrowRight,
  ArrowLeft,
  PlusCircle,
  MapPin,
} from 'lucide-react';

export default function BeneficiaryPortalPage() {
  const [activeTracking] = useState({
    code: 'LOHWS-REQ-2026-0842',
    applicant: 'Sunita Bai',
    type: 'Winter Blankets & School Bags',
    landmark: 'Near Ranjhi Bus Stand',
    date: '25 Nov 2026',
    step: 2, // 1: Submitted, 2: Under Verification, 3: Approved, 4: Delivered
  });

  const steps = [
    { num: 1, label: 'Submitted' },
    { num: 2, label: 'Under Verification' },
    { num: 3, label: 'Approved' },
    { num: 4, label: 'Aid Delivered' },
  ];

  return (
    <div className="min-h-screen bg-[#fbf7ee] flex flex-col font-sans">
      {/* Mobile-first Header */}
      <header className="bg-white border-b border-[#f1dfd4] px-4 py-3.5 flex items-center justify-between sticky top-0 z-30">
        <Link href="/" className="text-xs text-neutral-500 hover:text-brand flex items-center gap-1">
          <ArrowLeft className="w-4 h-4" /> Home
        </Link>
        <span className="font-bold text-sm text-[#1c120d]">Beneficiary Assistance</span>
        <div className="w-6" />
      </header>

      {/* Main Container */}
      <main className="max-w-md mx-auto w-full p-4 space-y-5 flex-1">
        {/* Welcome Card */}
        <div className="bg-white p-5 rounded-2xl border border-[#f1dfd4] shadow-sm space-y-2">
          <span className="text-[10px] uppercase font-bold text-teal-accent tracking-wider block">
            NEED ASSISTANCE?
          </span>
          <h1 className="text-xl font-bold text-[#1c120d]">
            Requirement Tracking Portal
          </h1>
          <p className="text-xs text-neutral-500 leading-relaxed">
            Track your submitted requests or apply for free winter blankets, student fees, or healthcare aid.
          </p>
          <div className="pt-2">
            <Link
              href="/campaigns/request"
              className="btn-accent w-full py-2.5 rounded-xl text-xs font-semibold flex items-center justify-center gap-2 shadow-sm"
            >
              <PlusCircle className="w-4 h-4" /> Apply for Help / Funds
            </Link>
          </div>
        </div>

        {/* Live Tracking Card */}
        <div className="bg-white p-5 rounded-2xl border border-[#f1dfd4] shadow-sm space-y-4">
          <div className="flex justify-between items-center text-xs">
            <span className="font-mono font-bold text-teal-800">{activeTracking.code}</span>
            <span className="text-neutral-400">{activeTracking.date}</span>
          </div>

          <div>
            <h3 className="font-bold text-sm text-[#1c120d]">{activeTracking.type}</h3>
            <div className="text-xs text-neutral-500 flex items-center gap-1 mt-0.5">
              <MapPin className="w-3 h-3 text-brand" /> {activeTracking.landmark}
            </div>
          </div>

          {/* 4-Step Progress Bar */}
          <div className="pt-2 space-y-2">
            <div className="flex justify-between text-[11px] font-semibold text-neutral-600">
              {steps.map((s) => (
                <span
                  key={s.num}
                  className={s.num <= activeTracking.step ? 'text-teal-700 font-bold' : 'text-neutral-400'}
                >
                  {s.label}
                </span>
              ))}
            </div>

            <div className="w-full bg-neutral-100 h-2 rounded-full overflow-hidden flex">
              <div
                className="bg-teal-accent h-full transition-all duration-500 rounded-full"
                style={{ width: `${(activeTracking.step / 4) * 100}%` }}
              />
            </div>
          </div>

          <div className="p-3 bg-teal-50 rounded-xl border border-teal-100 text-xs text-teal-800 flex items-start gap-2">
            <Clock className="w-4 h-4 shrink-0 mt-0.5 text-teal-700" />
            <span>
              A Jabalpur field volunteer has been assigned to conduct your in-person home visit. Please keep your original documents ready.
            </span>
          </div>
        </div>
      </main>
    </div>
  );
}
