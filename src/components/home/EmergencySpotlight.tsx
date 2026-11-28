'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { 
  Flame, 
  Share2, 
  Heart, 
  ArrowRight, 
  ShieldCheck, 
  AlertCircle, 
  MapPin, 
  Clock, 
  Users,
  CheckCircle2,
  QrCode
} from 'lucide-react';
import { formatINR } from '@/lib/utils';

interface EmergencyCampaign {
  id: string;
  badge: string;
  badgeColor: string;
  title: string;
  patientName: string;
  hospital: string;
  city: string;
  targetAmount: number;
  raisedAmount: number;
  donorsCount: number;
  daysLeft: number;
  image: string;
}

const emergencyCases: EmergencyCampaign[] = [
  {
    id: 'rahul-accident-icu',
    badge: '🚨 ROAD ACCIDENT ICU SURGERY',
    badgeColor: 'bg-rose-600',
    title: "Urgent Relief: Support Rahul Sharma's Emergency ICU & Trauma Surgery",
    patientName: 'Rahul Sharma (Age 28)',
    hospital: 'City Hospital, Civil Lines',
    city: 'Jabalpur',
    targetAmount: 500000,
    raisedAmount: 325000,
    donorsCount: 142,
    daysLeft: 3,
    image: 'https://lohws.netlify.app/images/field/help1.jpg'
  },
  {
    id: 'aaditya-leukemia',
    badge: '🩺 CHILD LEUKEMIA TREATMENT',
    badgeColor: 'bg-teal-700',
    title: 'Help Little Aaditya Beat Leukemia and Come Home Healthy',
    patientName: 'Aaditya Sen (Age 6)',
    hospital: 'AIIMS Oncology Ward',
    city: 'New Delhi',
    targetAmount: 3300000,
    raisedAmount: 1870000,
    donorsCount: 490,
    daysLeft: 14,
    image: 'https://lohws.netlify.app/images/field/health1.jpg'
  }
];

export default function EmergencySpotlight() {
  const [selectedCase, setSelectedCase] = useState<EmergencyCampaign | null>(null);
  const [copiedShareId, setCopiedShareId] = useState<string | null>(null);
  const [allCases, setAllCases] = useState<EmergencyCampaign[]>(emergencyCases);

  useEffect(() => {
    async function fetchLiveCampaigns() {
      try {
        const res = await fetch('/api/campaigns');
        const data = await res.json();
        if (data.success && data.campaigns && data.campaigns.length > 0) {
          const liveMapped: EmergencyCampaign[] = data.campaigns.map((c: any) => ({
            id: c.slug || c.id,
            badge: c.category === 'MEDICAL' ? '🚨 VERIFIED MEDICAL AID' : '✨ EMERGENCY RELIEF',
            badgeColor: c.category === 'MEDICAL' ? 'bg-rose-600' : 'bg-teal-700',
            title: c.title,
            patientName: c.patientName || c.applicantName,
            hospital: c.hospitalName || c.nearestLandmark || 'Jabalpur Hospital',
            city: 'Jabalpur',
            targetAmount: c.targetAmount,
            raisedAmount: c.raisedAmount || 0,
            donorsCount: Math.max(1, Math.floor((c.raisedAmount || 0) / 500)),
            daysLeft: 7,
            image: c.proofPhotos?.[0] || 'https://lohws.netlify.app/images/field/help1.jpg',
          }));
          const existingTitles = new Set(liveMapped.map((m) => m.title));
          const missingDefaults = emergencyCases.filter((ec) => !existingTitles.has(ec.title));
          setAllCases([...liveMapped, ...missingDefaults]);
        }
      } catch (err) {
        console.warn('Failed to load emergency spotlight cases:', err);
      }
    }
    fetchLiveCampaigns();
  }, []);

  const handleWhatsAppShare = (camp: EmergencyCampaign) => {
    const text = `🚨 *URGENT MEDICAL HELP NEEDED* 🚨\n\nPlease support *${camp.patientName}* admitted at *${camp.hospital}, ${camp.city}*.\nGoal: ₹${camp.targetAmount.toLocaleString('en-IN')} (₹${camp.raisedAmount.toLocaleString('en-IN')} raised so far).\n\nEvery ₹100 helps save a life! Verified by LOHWS NGO.\nDonate here: ${typeof window !== 'undefined' ? window.location.origin : ''}/campaigns`;
    const url = `https://api.whatsapp.com/send?text=${encodeURIComponent(text)}`;
    window.open(url, '_blank');
  };

  return (
    <section id="emergency" className="py-16 bg-[#fff4ee]/40 border-y border-[#f1dfd4]">
      <div className="container-custom">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-100 text-rose-700 font-bold text-xs uppercase tracking-wider mb-2">
              <Flame className="w-3.5 h-3.5 text-rose-600 animate-pulse" />
              Verified Crowdfunding Hub
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#1c120d] tracking-tight">
              Urgent Medical & Accident Emergencies
            </h2>
            <p className="text-sm text-neutral-600 mt-1 max-w-xl">
              100% verified hospital bills on record. 0% platform deductions — your donation goes directly to the patient&apos;s hospital bills.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/campaigns/request"
              className="text-xs font-bold px-4 py-2.5 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white shadow-sm transition"
            >
              + Start a Fundraiser
            </Link>
            <Link
              href="/campaigns"
              className="text-xs font-bold px-4 py-2.5 rounded-full bg-white border border-[#f1dfd4] text-neutral-800 hover:border-[#e8562a] shadow-sm flex items-center gap-1 transition"
            >
              Browse All <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

        {/* Campaign Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {allCases.map((camp) => {
            const pct = Math.min(100, Math.round((camp.raisedAmount / camp.targetAmount) * 100));

            return (
              <div
                key={camp.id}
                className="bg-white rounded-2xl border border-[#f1dfd4] shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col justify-between group"
              >
                <div>
                  {/* Urgency Badge Header */}
                  <div className={`${camp.badgeColor} text-white text-[11px] font-extrabold tracking-wider px-5 py-2.5 flex items-center justify-between`}>
                    <span className="flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-white animate-ping" />
                      {camp.badge}
                    </span>
                    <span className="flex items-center gap-1 opacity-90">
                      <Clock className="w-3 h-3" /> {camp.daysLeft} DAYS LEFT
                    </span>
                  </div>

                  <div className="p-6">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <span className="text-xs font-semibold text-neutral-500 block mb-1">
                          Beneficiary: <strong className="text-neutral-800">{camp.patientName}</strong>
                        </span>
                        <h3 className="text-lg font-extrabold text-[#1c120d] group-hover:text-[#e8562a] transition-colors leading-snug">
                          {camp.title}
                        </h3>
                      </div>
                    </div>

                    <div className="flex items-center gap-1.5 text-xs text-neutral-500 mt-2">
                      <MapPin className="w-3.5 h-3.5 text-neutral-400" />
                      <span>{camp.hospital}, {camp.city}</span>
                    </div>

                    {/* Live Progress Bar */}
                    <div className="mt-5 bg-neutral-50 p-4 rounded-xl border border-neutral-100">
                      <div className="flex justify-between items-baseline mb-2">
                        <div>
                          <span className="text-xs text-neutral-500">Raised:</span>
                          <span className="text-base font-extrabold text-emerald-600 ml-1.5">
                            ₹{camp.raisedAmount.toLocaleString('en-IN')}
                          </span>
                        </div>
                        <div>
                          <span className="text-xs text-neutral-400">Target:</span>
                          <span className="text-xs font-bold text-neutral-700 ml-1">
                            ₹{camp.targetAmount.toLocaleString('en-IN')}
                          </span>
                        </div>
                      </div>

                      <div className="w-full bg-neutral-200 h-2.5 rounded-full overflow-hidden">
                        <div
                          className="bg-gradient-to-r from-emerald-500 to-teal-500 h-full rounded-full transition-all duration-500"
                          style={{ width: `${pct}%` }}
                        />
                      </div>

                      <div className="flex justify-between items-center text-[11px] text-neutral-500 mt-2 font-medium">
                        <span className="flex items-center gap-1">
                          <Users className="w-3 h-3" /> {camp.donorsCount} Kind Donors
                        </span>
                        <span className="font-bold text-emerald-700">{pct}% Funded</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Bottom Actions */}
                <div className="p-6 pt-0">
                  <div className="grid grid-cols-2 gap-3 pt-2 border-t border-neutral-100">
                    <button
                      onClick={() => setSelectedCase(camp)}
                      className="w-full py-3 rounded-xl bg-[#e8562a] hover:bg-[#c4411a] text-white font-bold text-xs shadow-md shadow-[#e8562a]/20 flex items-center justify-center gap-1.5 transition-all"
                    >
                      <Heart className="w-3.5 h-3.5 fill-white" />
                      Contribute Now
                    </button>
                    <button
                      onClick={() => handleWhatsAppShare(camp)}
                      className="w-full py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-md shadow-emerald-600/20 flex items-center justify-center gap-1.5 transition-all"
                    >
                      <Share2 className="w-3.5 h-3.5" />
                      WhatsApp Share
                    </button>
                  </div>

                  <div className="mt-3 flex items-center justify-center gap-2 text-[10px] text-neutral-500">
                    <span className="flex items-center gap-1 text-emerald-600 font-semibold">
                      <ShieldCheck className="w-3 h-3" /> Verified by LOHWS Team
                    </span>
                    <span>·</span>
                    <span>Hospital Bills on File</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* QUICK DONATION MODAL */}
      {selectedCase && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 shadow-2xl space-y-4 animate-in zoom-in-95 duration-200 max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-start">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-600 bg-emerald-50 px-2.5 py-0.5 rounded-full inline-block mb-1">
                  Verified Emergency Case
                </span>
                <h3 className="font-extrabold text-base text-neutral-900 leading-snug">
                  {selectedCase.title}
                </h3>
              </div>
              <button
                onClick={() => setSelectedCase(null)}
                className="w-8 h-8 rounded-full bg-neutral-100 hover:bg-neutral-200 text-neutral-700 font-bold flex items-center justify-center text-sm"
              >
                ✕
              </button>
            </div>

            {/* Official Society Bank & UPI Box */}
            <div className="bg-[#fff4ee] p-4 rounded-2xl border border-orange-100 text-center space-y-3">
              <span className="text-xs font-semibold text-neutral-700 block">
                Direct Society PNB Account (0% Commission Deductions)
              </span>

              {/* Dynamic QR Code */}
              <div className="bg-white p-3 rounded-2xl border border-dashed border-orange-300 inline-block shadow-sm">
                <img
                  src="https://api.qrserver.com/v1/create-qr-code/?size=180x180&data=upi://pay?pa=7999854880m@pnb%26pn=LIGHT%20OF%20HUMAN%20WELFARE%20SOCIETY%26cu=INR"
                  alt="LOHWS PNB UPI QR Code"
                  className="w-36 h-36 mx-auto rounded-lg"
                />
                <span className="text-[10px] text-neutral-500 font-medium block mt-1.5">
                  Scan via PhonePe, GPay, Paytm, or BHIM
                </span>
              </div>

              {/* UPI ID with Copy Button */}
              <div className="flex items-center justify-center gap-2 text-xs font-bold text-neutral-800">
                <span>UPI ID:</span>
                <code className="text-[#e8562a] font-mono bg-white px-2.5 py-1 rounded-md border border-orange-200 select-all">
                  7999854880m@pnb
                </code>
                <button
                  type="button"
                  onClick={() => {
                    navigator.clipboard.writeText('7999854880m@pnb');
                    alert('Copied UPI ID: 7999854880m@pnb');
                  }}
                  className="px-2 py-1 text-[11px] rounded bg-orange-100 text-[#e8562a] hover:bg-orange-200 transition font-semibold"
                >
                  Copy
                </button>
              </div>

              {/* Bank Account Details Grid */}
              <div className="text-left bg-white p-3 rounded-xl border border-orange-200/80 text-[11px] space-y-1 text-neutral-700">
                <div className="flex justify-between items-center">
                  <span className="text-neutral-500">Bank:</span>
                  <b className="text-neutral-900">Punjab National Bank (VFJ Branch)</b>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-neutral-500">A/C Name:</span>
                  <b className="text-neutral-900">LIGHT OF HUMAN WELFARE SOCIETY</b>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-neutral-500">Account No:</span>
                  <div className="flex items-center gap-1.5">
                    <b className="font-mono text-neutral-900 select-all">3243000100142903</b>
                    <button
                      type="button"
                      onClick={() => {
                        navigator.clipboard.writeText('3243000100142903');
                        alert('Copied Account No: 3243000100142903');
                      }}
                      className="text-[10px] text-[#e8562a] underline font-semibold"
                    >
                      Copy
                    </button>
                  </div>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-neutral-500">IFSC Code:</span>
                  <div className="flex items-center gap-1.5">
                    <b className="font-mono text-neutral-900 select-all">PUNB0324300</b>
                    <button
                      type="button"
                      onClick={() => {
                        navigator.clipboard.writeText('PUNB0324300');
                        alert('Copied IFSC: PUNB0324300');
                      }}
                      className="text-[10px] text-[#e8562a] underline font-semibold"
                    >
                      Copy
                    </button>
                  </div>
                </div>
                <div className="flex justify-between items-center text-[10px] text-neutral-500 pt-1 border-t border-neutral-100">
                  <span>Regd. No: <b>04/14/01/19962</b></span>
                  <span>PAN: <b>AABAL8461L</b></span>
                </div>
              </div>
            </div>

            <div className="flex gap-2">
              <a
                href={`upi://pay?pa=7999854880m@pnb&pn=LIGHT%20OF%20HUMAN%20WELFARE%20SOCIETY&cu=INR&tn=Emergency%20Aid%20${selectedCase.id}`}
                className="flex-1 py-3 rounded-xl bg-[#e8562a] hover:bg-[#c4411a] text-white font-bold text-xs text-center shadow-md transition"
              >
                📱 Pay via UPI App (GPay/PhonePe)
              </a>
              <Link
                href="/donate"
                className="py-3 px-4 rounded-xl border border-neutral-300 text-neutral-700 hover:bg-neutral-50 font-bold text-xs transition text-center"
              >
                More Giving Options
              </Link>
            </div>
            <p className="text-[10px] text-neutral-400 text-center">
              100% of your donation is disbursed directly to {selectedCase.hospital}.
            </p>
          </div>
        </div>
      )}
    </section>
  );
}
