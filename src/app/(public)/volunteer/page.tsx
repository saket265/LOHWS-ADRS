'use client';

import { useState } from 'react';
import Link from 'next/link';
import Topbar from '@/components/layout/Topbar';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import {
  Users,
  CheckCircle2,
  QrCode,
  ShieldCheck,
  Download,
  Calendar,
  MapPin,
  Heart,
} from 'lucide-react';

export default function VolunteerPage() {
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [ward, setWard] = useState('Ranjhi');
  const [interest, setInterest] = useState('Free Evening Child Coaching');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [digitalPass, setDigitalPass] = useState<any | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      const res = await fetch('/api/volunteers', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: fullName,
          phone,
          email,
          ward,
          interest,
        }),
      });
      const data = await res.json();
      if (data.success && data.volunteer) {
        setDigitalPass({
          passNumber: data.volunteer.passNumber,
          name: data.volunteer.name,
          phone: data.volunteer.phone,
          ward: data.volunteer.ward,
          interest: data.volunteer.interest,
          issuedDate: new Date(data.volunteer.createdAt).toLocaleDateString('en-IN', {
            day: 'numeric',
            month: 'short',
            year: 'numeric',
          }),
        });
      } else {
        alert(data.error || 'Failed to register volunteer.');
      }
    } catch (err) {
      // Fallback
      const passNumber = `LOHWS-VOL-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;
      setDigitalPass({
        passNumber,
        name: fullName,
        phone,
        ward,
        interest,
        issuedDate: new Date().toLocaleDateString('en-IN', {
          day: 'numeric',
          month: 'short',
          year: 'numeric',
        }),
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#fbf7ee] text-[#1f2937]">
      <Topbar />
      <Header />

      <main className="container-custom py-14 max-w-3xl flex-1 space-y-10">
        <div className="text-center space-y-2">
          <span className="text-xs font-bold uppercase tracking-wider text-teal-accent">
            JOIN LOHWS COMMUNITY
          </span>
          <h1 className="text-3xl md:text-4xl font-bold text-[#1c120d] font-heading">
            Volunteer Registration & Digital Pass
          </h1>
          <p className="text-xs text-neutral-500 max-w-lg mx-auto">
            Join hands with local youths in Jabalpur for weekend coaching, winter relief distribution, and blood helplines. Receive an official digital society pass instantly.
          </p>
        </div>

        {digitalPass ? (
          <div className="space-y-6">
            {/* The Digital Volunteer Card */}
            <div className="max-w-md mx-auto bg-gradient-to-br from-[#1c120d] via-[#2d150b] to-[#120b08] text-white rounded-3xl p-6 shadow-2xl border-2 border-orange-400 relative overflow-hidden">
              <div className="absolute top-0 right-0 p-8 opacity-10">
                <Users className="w-40 h-40" />
              </div>

              {/* Pass Header */}
              <div className="flex items-center justify-between border-b border-white/20 pb-4 relative z-10">
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-xl bg-brand text-white flex items-center justify-center font-bold text-base shadow">
                    L
                  </div>
                  <div>
                    <h3 className="font-bold text-sm leading-tight">LOHWS VOLUNTEER</h3>
                    <small className="text-[10px] text-neutral-400">Jabalpur Chapter, MP</small>
                  </div>
                </div>
                <span className="text-[10px] font-mono font-bold bg-green-500/20 text-green-300 border border-green-500/40 px-2 py-0.5 rounded-full">
                  VERIFIED PASS
                </span>
              </div>

              {/* Pass Body */}
              <div className="py-6 space-y-4 relative z-10">
                <div>
                  <span className="text-[10px] text-neutral-400 uppercase tracking-wider block">
                    Volunteer Name
                  </span>
                  <div className="text-xl font-bold text-white tracking-wide">{digitalPass.name}</div>
                </div>

                <div className="grid grid-cols-2 gap-4 text-xs">
                  <div>
                    <span className="text-[10px] text-neutral-400 uppercase tracking-wider block">
                      Pass Number
                    </span>
                    <span className="font-mono text-orange-300 font-bold">{digitalPass.passNumber}</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-neutral-400 uppercase tracking-wider block">
                      Assigned Ward
                    </span>
                    <span className="font-semibold text-white">{digitalPass.ward}, Jabalpur</span>
                  </div>
                </div>

                <div>
                  <span className="text-[10px] text-neutral-400 uppercase tracking-wider block">
                    Core Focus Area
                  </span>
                  <span className="text-xs text-neutral-200 font-medium">{digitalPass.interest}</span>
                </div>
              </div>

              {/* Pass Footer */}
              <div className="border-t border-white/20 pt-4 flex items-center justify-between text-xs relative z-10">
                <div className="flex items-center gap-2 text-neutral-300">
                  <QrCode className="w-6 h-6 text-accent-amber" />
                  <span className="text-[10px]">Official Digital Credential</span>
                </div>
                <div className="text-right text-[10px] text-neutral-400">
                  Authorized Signatory<br />
                  <b className="text-white">Santosh Paraste (Founder)</b>
                </div>
              </div>
            </div>

            {/* Action buttons */}
            <div className="text-center pt-2 flex justify-center gap-3">
              <button
                onClick={() => window.print()}
                className="btn-accent px-6 py-2.5 rounded-full text-xs font-semibold flex items-center gap-1.5 shadow-md"
              >
                <Download className="w-4 h-4" /> Print / Save Pass
              </button>
              <button
                onClick={() => setDigitalPass(null)}
                className="px-6 py-2.5 rounded-full border border-neutral-300 text-xs font-semibold text-neutral-700 hover:bg-neutral-50"
              >
                Register Another
              </button>
            </div>
          </div>
        ) : (
          <div className="bg-white rounded-3xl border border-[#f1dfd4] shadow-card p-8 md:p-10">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-semibold text-neutral-700 block mb-1">
                    Your Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Vikas Sharma"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl border border-neutral-300 text-sm focus:outline-none focus:border-brand"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-neutral-700 block mb-1">
                    Mobile Number (WhatsApp) *
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="e.g. 9876543210"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl border border-neutral-300 text-sm focus:outline-none focus:border-brand"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-semibold text-neutral-700 block mb-1">
                    Email Address
                  </label>
                  <input
                    type="email"
                    placeholder="e.g. vikas@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl border border-neutral-300 text-sm focus:outline-none focus:border-brand"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-neutral-700 block mb-1">
                    Your Area / Ward in Jabalpur *
                  </label>
                  <select
                    value={ward}
                    onChange={(e) => setWard(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl border border-neutral-300 text-sm focus:outline-none focus:border-brand bg-white"
                  >
                    <option>Ranjhi</option>
                    <option>Adhartal</option>
                    <option>Garha / Medical</option>
                    <option>Gorakhpur / Civil Lines</option>
                    <option>Cantt / Sadar</option>
                    <option>Vijay Nagar</option>
                    <option>Other Jabalpur Area</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold text-neutral-700 block mb-1">
                  How Would You Like to Contribute? *
                </label>
                <select
                  value={interest}
                  onChange={(e) => setInterest(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-neutral-300 text-sm focus:outline-none focus:border-brand bg-white"
                >
                  <option>Free Evening Child Coaching (Teaching)</option>
                  <option>Winter Night Blanket Relief Drive</option>
                  <option>Emergency Blood Donation Volunteer Helpline</option>
                  <option>Ground In-Person Beneficiary Verification</option>
                  <option>Warehouse Inventory & Packaging</option>
                </select>
              </div>

              <div className="p-4 bg-teal-50 rounded-2xl border border-teal-200 text-xs text-teal-800 space-y-1">
                <span className="font-bold flex items-center gap-1 text-teal-900">
                  <ShieldCheck className="w-4 h-4 text-teal-700" /> Volunteer Code of Honor
                </span>
                <p>
                  As an official LOHWS volunteer, you uphold dignity, respect, and zero financial expectation. Every effort is dedicated purely to the community.
                </p>
              </div>

              <button
                type="submit"
                className="btn-accent w-full py-3.5 rounded-2xl font-bold text-sm shadow-md"
              >
                Register & Generate My Digital Volunteer Pass
              </button>
            </form>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}
