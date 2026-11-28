'use client';

import Topbar from '@/components/layout/Topbar';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import { Heart, CheckCircle2, ShieldCheck, Users, Target, Sparkles } from 'lucide-react';
import Link from 'next/link';

export default function AboutPage() {
  const principles = [
    { title: 'Action Over Empty Promises', desc: 'We do not wait for bureaucratic grants; we act directly on the streets of Jabalpur.' },
    { title: 'Dignity Over Pity', desc: 'Every child, family, and patient is treated with respect and honor, never pity.' },
    { title: '100% Financial Transparency', desc: 'Direct UPI receipts and bank matching guarantee zero leakage of public contributions.' },
    { title: 'Ground-First Verification', desc: 'No fund or aid is released without in-person home visits and authentic hospital/school bills.' },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-[#ffffff] text-[#1f2937]">
      <Topbar />
      <Header />

      <section className="bg-gradient-to-r from-[#1c120d] to-[#3b1d10] text-white py-16 px-4">
        <div className="container-custom max-w-4xl text-center space-y-4">
          <span className="text-xs font-bold uppercase tracking-wider text-accent-amber">
            GRASSROOTS IDENTITY
          </span>
          <h1 className="text-3xl md:text-5xl font-bold font-heading">
            About Light of Human Welfare Society
          </h1>
          <p className="text-neutral-300 text-sm md:text-base max-w-2xl mx-auto">
            Founded in 2016 by Mr. Santosh Paraste and local youths, LOHWS is an authentic volunteer-driven NGO transforming lives across Jabalpur, Madhya Pradesh.
          </p>
        </div>
      </section>

      <main className="container-custom py-16 max-w-5xl space-y-16 flex-1">
        {/* Story */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
          <div className="space-y-4">
            <h2 className="text-2xl md:text-3xl font-bold text-[#1c120d] font-heading">
              How LOHWS Started in Jabalpur
            </h2>
            <p className="text-sm text-neutral-600 leading-relaxed">
              In the winter of 2016, a small group of friends in Jabalpur pooled their personal pocket money to buy 20 warm blankets for homeless people sleeping near the railway station.
            </p>
            <p className="text-sm text-neutral-600 leading-relaxed">
              That simple act of humanity sparked what is today the <b>Light of Human Welfare Society (LOHWS)</b>. Over the last decade, we have expanded to free evening tuition coaching for slum children, an active emergency blood donor network, and patient surgery aid across Jabalpur hospitals.
            </p>
            <div className="p-4 bg-orange-50 rounded-2xl border border-orange-200 text-xs font-semibold text-brand">
              100% Volunteer-Run • ₹0 Spent on Corporate Overhead or Advertising
            </div>
          </div>

          <div className="bg-[#fbf7ee] p-8 rounded-3xl border border-[#f1dfd4] space-y-4">
            <div className="text-sm font-bold text-[#1c120d] border-b pb-2">Society Highlights</div>
            <div className="space-y-3 text-xs text-neutral-700">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-green-600 shrink-0" />
                <span><b>Founder:</b> Mr. Santosh Paraste</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-green-600 shrink-0" />
                <span><b>Registered Headquarters:</b> Jabalpur, MP, India</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-green-600 shrink-0" />
                <span><b>Official UPI:</b> 7999854880m@pnb</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-green-600 shrink-0" />
                <span><b>Primary Helpline:</b> +91 79998 54880</span>
              </div>
            </div>
          </div>
        </div>

        {/* 4 Pillars / Principles */}
        <div className="space-y-6">
          <div className="text-center space-y-1">
            <h3 className="text-2xl font-bold text-[#1c120d] font-heading">Our Core Operating Principles</h3>
            <p className="text-xs text-neutral-500">The values that guide every volunteer and verified case.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {principles.map((p, idx) => (
              <div key={idx} className="p-6 rounded-2xl border border-neutral-200 bg-white shadow-sm space-y-2">
                <h4 className="font-bold text-base text-[#1c120d]">{p.title}</h4>
                <p className="text-xs text-neutral-600 leading-relaxed">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
