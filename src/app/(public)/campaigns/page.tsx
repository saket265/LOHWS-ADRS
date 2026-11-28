'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Topbar from '@/components/layout/Topbar';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import { ShieldCheck, Heart, Sparkles, PlusCircle } from 'lucide-react';
import { formatINR } from '@/lib/utils';

export default function CampaignsPage() {
  const [filter, setFilter] = useState('ALL');
  const [campaignsList, setCampaignsList] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function loadCampaigns() {
      try {
        const res = await fetch('/api/campaigns');
        const data = await res.json();
        if (data.success && data.campaigns) {
          setCampaignsList(data.campaigns);
        }
      } catch (err) {
        console.warn('Failed to load campaigns:', err);
      } finally {
        setIsLoading(false);
      }
    }
    loadCampaigns();
  }, []);

  const filtered =
    filter === 'ALL'
      ? campaignsList
      : campaignsList.filter((c) => c.category === filter);

  return (
    <div className="min-h-screen flex flex-col bg-[#ffffff] text-[#1f2937]">
      <Topbar />
      <Header />

      {/* Header Banner */}
      <section className="bg-gradient-to-r from-[#1c120d] via-[#2d150b] to-[#120b08] text-white py-16 px-4">
        <div className="container-custom max-w-4xl mx-auto text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-500/20 text-orange-300 text-xs font-semibold">
            <Sparkles className="w-3.5 h-3.5" /> 100% DIRECT CHARITABLE IMPACT
          </div>
          <h1 className="text-3xl md:text-5xl font-bold font-heading">
            Live Fundraiser Campaigns
          </h1>
          <p className="text-sm md:text-base text-neutral-300 max-w-2xl mx-auto">
            Browse active campaigns verified in-person by LOHWS field officers in Jabalpur. Every rupee is tracked and disbursed against authentic bills.
          </p>
          <div className="pt-2">
            <Link
              href="/campaigns/request"
              className="inline-flex items-center gap-2 text-xs font-bold px-6 py-3 rounded-full bg-teal-600 hover:bg-teal-500 text-white transition shadow-md"
            >
              <PlusCircle className="w-4 h-4" /> Request a Fundraiser for Someone in Need
            </Link>
          </div>
        </div>
      </section>

      {/* Main Catalog */}
      <main className="container-custom py-14 space-y-8 flex-1">
        {/* Filters */}
        <div className="flex flex-wrap gap-2 text-xs font-semibold">
          {['ALL', 'MEDICAL', 'EDUCATION', 'WINTER_AID'].map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-4 py-2 rounded-full border transition ${
                filter === cat
                  ? 'bg-brand text-white border-brand shadow-sm'
                  : 'bg-white text-neutral-600 border-neutral-200 hover:border-brand'
              }`}
            >
              {cat === 'ALL' ? 'All Campaigns' : cat.replace('_', ' ')}
            </button>
          ))}
        </div>

        {/* Campaign Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filtered.map((item) => {
            const percent = Math.min(Math.round((item.raisedAmount / item.targetAmount) * 100), 100);
            return (
              <div
                key={item.id}
                className="bg-white rounded-2xl border border-[#f1dfd4] shadow-card hover:shadow-hover transition overflow-hidden flex flex-col justify-between"
              >
                <div className="p-6 space-y-4">
                  <div className="flex items-center justify-between text-xs">
                    <span className="px-2.5 py-1 rounded-full bg-orange-50 text-brand font-bold border border-orange-200">
                      {item.category.replace('_', ' ')}
                    </span>
                    <span className="flex items-center gap-1 text-green-700 font-semibold text-[11px]">
                      <ShieldCheck className="w-3.5 h-3.5" /> LOHWS Verified
                    </span>
                  </div>

                  <h3 className="font-bold text-lg text-[#1c120d] leading-snug">
                    {item.title}
                  </h3>

                  <div className="text-xs text-neutral-500 space-y-0.5">
                    <div><b>Applicant:</b> {item.applicantName}</div>
                    <div><b>Location:</b> {item.landmark || item.nearestLandmark}</div>
                  </div>

                  <p className="text-xs text-neutral-600 line-clamp-3 leading-relaxed">
                    {item.story}
                  </p>

                  {/* Progress Bar */}
                  <div className="space-y-1.5 pt-2">
                    <div className="flex justify-between text-xs font-bold">
                      <span className="text-brand">{formatINR(item.raisedAmount)} raised</span>
                      <span className="text-neutral-500">Goal: {formatINR(item.targetAmount)}</span>
                    </div>
                    <div className="w-full bg-neutral-200 h-2.5 rounded-full overflow-hidden">
                      <div
                        className="bg-brand h-full rounded-full transition-all duration-500"
                        style={{ width: `${percent}%` }}
                      />
                    </div>
                    <div className="text-[11px] text-right text-neutral-400 font-semibold">
                      {percent}% funded
                    </div>
                  </div>
                </div>

                <div className="p-4 bg-neutral-50 border-t border-neutral-100">
                  <Link
                    href="/#donate"
                    className="btn-accent w-full py-2.5 rounded-xl text-xs font-semibold flex items-center justify-center gap-2"
                  >
                    <Heart className="w-3.5 h-3.5 fill-white" />
                    Donate to This Cause
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </main>

      <Footer />
    </div>
  );
}
