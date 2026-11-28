'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  ArrowLeft,
  CheckCircle2,
  Upload,
  Video,
  MapPin,
  Package,
  GraduationCap,
  HeartHandshake,
  ShieldAlert,
} from 'lucide-react';

export default function BeneficiaryApplyPage() {
  const [step, setStep] = useState(1);
  const [assistanceType, setAssistanceType] = useState<'PHYSICAL_GOODS' | 'SERVICES_AND_FUNDS'>('PHYSICAL_GOODS');
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [mohalla, setMohalla] = useState('');
  const [landmark, setLandmark] = useState('');
  const [items, setItems] = useState<string[]>(['Winter Blankets']);
  const [story, setStory] = useState('');
  const [routing, setRouting] = useState<'DIRECT_SUPER_ADMIN' | 'LOCAL_PARTNER_NGO'>('DIRECT_SUPER_ADMIN');
  const [submittedCode, setSubmittedCode] = useState<string | null>(null);

  const availableItems = [
    'Winter Fleece Blankets',
    'Warm Clothes (Children)',
    'School Bags & Stationery',
    'Dry Food Rations Kit',
    'Emergency Medicine Support',
    'School / Tuition Fee Bill',
  ];

  const toggleItem = (item: string) => {
    if (items.includes(item)) {
      setItems(items.filter((i) => i !== item));
    } else {
      setItems([...items, item]);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch('/api/requests', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          applicantName: fullName,
          applicantPhone: phone,
          address: `${address}, Mohalla: ${mohalla}`,
          nearestLandmark: landmark,
          assistanceType,
          hardshipStory: story,
          specificItems: items,
          routing,
        }),
      });

      const data = await res.json();
      if (data.success) {
        setSubmittedCode(data.trackingCode);
      } else {
        alert(data.error || 'Failed to submit request');
      }
    } catch (err) {
      alert('Error submitting request');
    }
  };

  return (
    <div className="min-h-screen bg-[#fbf7ee] flex flex-col font-sans">
      <header className="bg-white border-b border-[#f1dfd4] px-4 py-3.5 flex items-center justify-between sticky top-0 z-30">
        <Link href="/beneficiary" className="text-xs text-neutral-500 hover:text-brand flex items-center gap-1">
          <ArrowLeft className="w-4 h-4" /> Back to Tracking
        </Link>
        <span className="font-bold text-sm text-[#1c120d]">Beneficiary Intake Wizard</span>
        <div className="w-6" />
      </header>

      <main className="max-w-xl mx-auto w-full p-4 py-8 flex-1">
        <div className="bg-white rounded-3xl border border-[#f1dfd4] shadow-card p-6 md:p-8 space-y-6">
          {submittedCode ? (
            <div className="text-center py-8 space-y-4">
              <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h2 className="text-2xl font-bold text-[#1c120d]">Application Submitted!</h2>
              <p className="text-xs text-neutral-600">
                Your need application has been registered. An LOHWS field officer in Jabalpur will contact you to verify details.
              </p>
              <div className="p-4 bg-teal-50 border border-teal-200 rounded-2xl inline-block">
                <span className="text-[11px] text-neutral-500 block uppercase font-bold">Your Tracking Reference</span>
                <span className="text-xl font-mono font-bold text-teal-800">{submittedCode}</span>
              </div>
              <div className="pt-4">
                <Link href="/beneficiary" className="btn-accent px-6 py-2.5 rounded-full text-xs font-semibold inline-block">
                  Go to Live Tracking
                </Link>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Type Selection */}
              <div className="space-y-2">
                <label className="text-xs font-bold text-neutral-800 block">
                  1. Type of Assistance Needed *
                </label>
                <div className="grid grid-cols-2 gap-3">
                  <div
                    onClick={() => setAssistanceType('PHYSICAL_GOODS')}
                    className={`p-4 rounded-2xl border-2 cursor-pointer transition text-center space-y-1 ${
                      assistanceType === 'PHYSICAL_GOODS'
                        ? 'border-brand bg-orange-50/50'
                        : 'border-neutral-200 hover:border-neutral-300'
                    }`}
                  >
                    <Package className="w-5 h-5 text-brand mx-auto" />
                    <span className="font-bold text-xs block text-[#1c120d]">Physical Goods</span>
                    <span className="text-[10px] text-neutral-500 block">Blankets, food, stationery</span>
                  </div>

                  <div
                    onClick={() => setAssistanceType('SERVICES_AND_FUNDS')}
                    className={`p-4 rounded-2xl border-2 cursor-pointer transition text-center space-y-1 ${
                      assistanceType === 'SERVICES_AND_FUNDS'
                        ? 'border-brand bg-orange-50/50'
                        : 'border-neutral-200 hover:border-neutral-300'
                    }`}
                  >
                    <GraduationCap className="w-5 h-5 text-teal-accent mx-auto" />
                    <span className="font-bold text-xs block text-[#1c120d]">Services & Funds</span>
                    <span className="text-[10px] text-neutral-500 block">Tuition, medicine bills</span>
                  </div>
                </div>
              </div>

              {/* Specific Items Checklist */}
              <div className="space-y-2">
                <label className="text-xs font-bold text-neutral-800 block">
                  2. Select Specific Items Required
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {availableItems.map((item) => {
                    const checked = items.includes(item);
                    return (
                      <button
                        key={item}
                        type="button"
                        onClick={() => toggleItem(item)}
                        className={`p-2.5 rounded-xl text-xs font-medium border text-left flex items-center justify-between transition ${
                          checked
                            ? 'bg-orange-50 border-brand text-brand font-semibold'
                            : 'bg-neutral-50 border-neutral-200 text-neutral-700'
                        }`}
                      >
                        <span>{item}</span>
                        {checked && <CheckCircle2 className="w-3.5 h-3.5 text-brand shrink-0 ml-1" />}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Applicant & Ground Landmark */}
              <div className="space-y-3 border-t pt-4">
                <label className="text-xs font-bold text-neutral-800 block">
                  3. Your Details & Ground Landmark
                </label>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="text-[11px] font-semibold text-neutral-600 block mb-1">Full Name *</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Sunita Bai"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 text-xs focus:outline-none focus:border-brand"
                    />
                  </div>
                  <div>
                    <label className="text-[11px] font-semibold text-neutral-600 block mb-1">Mobile Number *</label>
                    <input
                      type="tel"
                      required
                      placeholder="e.g. 9876543210"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 text-xs focus:outline-none focus:border-brand"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-[11px] font-semibold text-neutral-600 block mb-1">House / Mohalla Address *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Basti ward 14, Ranjhi"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 text-xs focus:outline-none focus:border-brand"
                  />
                </div>

                <div>
                  <label className="text-[11px] font-semibold text-neutral-600 block mb-1">
                    Nearest Landmark * (Crucial for volunteer home visit)
                  </label>
                  <div className="relative">
                    <MapPin className="w-4 h-4 text-brand absolute left-3 top-2.5" />
                    <input
                      type="text"
                      required
                      placeholder="e.g. Near Ranjhi Bus Stand, opposite Government School"
                      value={landmark}
                      onChange={(e) => setLandmark(e.target.value)}
                      className="w-full pl-9 pr-3.5 py-2.5 rounded-xl border border-neutral-300 text-xs focus:outline-none focus:border-brand"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-[11px] font-semibold text-neutral-600 block mb-1">Explain Hardship Briefly *</label>
                  <textarea
                    rows={3}
                    required
                    placeholder="Briefly describe family situation and why help is urgently needed..."
                    value={story}
                    onChange={(e) => setStory(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 text-xs focus:outline-none focus:border-brand"
                  />
                </div>
              </div>

              {/* Dual Routing Choice */}
              <div className="space-y-2 border-t pt-4">
                <label className="text-xs font-bold text-neutral-800 block">
                  4. Routing Choice
                </label>
                <div className="space-y-2 text-xs">
                  <label className="flex items-center gap-2 p-3 rounded-xl border border-neutral-200 cursor-pointer hover:bg-neutral-50">
                    <input
                      type="radio"
                      name="routing"
                      checked={routing === 'DIRECT_SUPER_ADMIN'}
                      onChange={() => setRouting('DIRECT_SUPER_ADMIN')}
                      className="accent-brand"
                    />
                    <span><b>Send Directly to LOHWS Super Admin</b> (for students & patients)</span>
                  </label>
                  <label className="flex items-center gap-2 p-3 rounded-xl border border-neutral-200 cursor-pointer hover:bg-neutral-50">
                    <input
                      type="radio"
                      name="routing"
                      checked={routing === 'LOCAL_PARTNER_NGO'}
                      onChange={() => setRouting('LOCAL_PARTNER_NGO')}
                      className="accent-brand"
                    />
                    <span><b>Route via Local Partner NGO</b> (for community distribution drives)</span>
                  </label>
                </div>
              </div>

              <button
                type="submit"
                className="btn-accent w-full py-3.5 rounded-2xl font-bold text-xs shadow-md"
              >
                Submit Application & Generate Tracking Code
              </button>
            </form>
          )}
        </div>
      </main>
    </div>
  );
}
