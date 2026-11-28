'use client';

import Topbar from '@/components/layout/Topbar';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import { BookOpen, HandHeart, Stethoscope, Heart, ArrowRight } from 'lucide-react';
import Link from 'next/link';

export default function ProgramsPage() {
  const programs = [
    {
      title: 'Free Child Education & Evening Coaching',
      category: 'EDUCATION',
      desc: 'Free evening classes for slum and laborer children in Ranjhi and Adhartal. We supply notebooks, school uniforms, geometry kits, and cover elementary school fees so no child drops out.',
      impact: '450+ Children Enrolled',
      icon: BookOpen,
      color: 'text-brand bg-orange-50 border-orange-200',
    },
    {
      title: 'Winter Night Blanket & Warm Clothes Distribution',
      category: 'WINTER RELIEF',
      desc: 'Annual winter survival initiative across Jabalpur Railway Station, Cantt shelters, and roadside pavements. Volunteers distribute heavy double-layer fleece blankets and sweaters to elderly people and infants.',
      impact: '1,250+ Blankets Distributed Annually',
      icon: HandHeart,
      color: 'text-teal-700 bg-teal-50 border-teal-200',
    },
    {
      title: 'Emergency Patient Surgery & Blood Donor Network',
      category: 'HEALTHCARE',
      desc: 'Rapid 24/7 volunteer response network connecting emergency blood donors directly with Jabalpur Medical College, District Hospital, and Victoria Hospital. We also help impoverished families cover surgical equipment costs.',
      impact: '800+ Blood Units Arranged',
      icon: Stethoscope,
      color: 'text-red-700 bg-red-50 border-red-200',
    },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-[#ffffff] text-[#1f2937]">
      <Topbar />
      <Header />

      <section className="bg-gradient-to-r from-[#1c120d] to-[#3b1d10] text-white py-16 px-4">
        <div className="container-custom max-w-4xl text-center space-y-4">
          <span className="text-xs font-bold uppercase tracking-wider text-teal-accent">
            GROUND INITIATIVES
          </span>
          <h1 className="text-3xl md:text-5xl font-bold font-heading">
            Our Welfare Programs in Jabalpur
          </h1>
          <p className="text-neutral-300 text-sm md:text-base max-w-2xl mx-auto">
            Practical, direct, and zero-leakage programs focused on child education, emergency health, and winter relief.
          </p>
        </div>
      </section>

      <main className="container-custom py-16 max-w-5xl space-y-12 flex-1">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {programs.map((prog, idx) => {
            const Icon = prog.icon;
            return (
              <div
                key={idx}
                className="bg-white rounded-3xl border border-[#f1dfd4] shadow-card hover:shadow-hover transition p-6 flex flex-col justify-between space-y-6"
              >
                <div className="space-y-4">
                  <div className={`w-12 h-12 rounded-2xl flex items-center justify-center border ${prog.color}`}>
                    <Icon className="w-6 h-6" />
                  </div>
                  <span className="text-[10px] font-bold tracking-wider uppercase text-neutral-400 block">
                    {prog.category}
                  </span>
                  <h3 className="font-bold text-lg text-[#1c120d] leading-snug">
                    {prog.title}
                  </h3>
                  <p className="text-xs text-neutral-600 leading-relaxed">
                    {prog.desc}
                  </p>
                </div>

                <div className="pt-4 border-t border-neutral-100 flex items-center justify-between">
                  <span className="text-xs font-bold text-brand">{prog.impact}</span>
                  <Link
                    href="/#donate"
                    className="text-xs font-semibold text-teal-700 hover:text-teal-900 flex items-center gap-1"
                  >
                    Support <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>

        <div className="p-8 bg-[#fff4ee] rounded-3xl border border-[#f1dfd4] text-center space-y-4">
          <h3 className="text-xl font-bold text-[#1c120d] font-heading">
            Want to Sponsor a Specific Child or Distribution Drive?
          </h3>
          <p className="text-xs text-neutral-600 max-w-xl mx-auto">
            Donors can directly sponsor an entire batch of winter blankets or a child&apos;s annual school fees with personalized photos and utilization reports.
          </p>
          <div className="pt-2">
            <Link href="/donate" className="btn-accent px-8 py-3 rounded-full text-xs font-semibold inline-block">
              Make a Targeted Contribution
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
