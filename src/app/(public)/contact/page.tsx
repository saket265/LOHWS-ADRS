'use client';

import { useState } from 'react';
import Topbar from '@/components/layout/Topbar';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import { Phone, Mail, MapPin, QrCode, CheckCircle2, Send } from 'lucide-react';

export default function ContactPage() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#fbf7ee] text-[#1f2937]">
      <Topbar />
      <Header />

      <main className="container-custom py-14 max-w-5xl flex-1 space-y-10">
        <div className="text-center space-y-2">
          <span className="text-xs font-bold uppercase tracking-wider text-brand">
            GET IN TOUCH
          </span>
          <h1 className="text-3xl md:text-4xl font-bold text-[#1c120d] font-heading">
            Contact Light of Human Welfare Society
          </h1>
          <p className="text-xs text-neutral-500 max-w-md mx-auto">
            Have questions about donating, volunteering, or need urgent emergency assistance in Jabalpur? We are here to help.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          {/* Left Info Column */}
          <div className="md:col-span-5 bg-[#1c120d] text-white p-8 rounded-3xl shadow-card space-y-6">
            <h3 className="font-bold text-lg text-white font-heading">
              Society Headquarters
            </h3>

            <div className="space-y-4 text-xs">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-orange-500 shrink-0 mt-0.5" />
                <div>
                  <b className="text-white block">Main Office:</b>
                  <span className="text-neutral-400">Jabalpur, Madhya Pradesh, India</span>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="w-4 h-4 text-orange-500 shrink-0 mt-0.5" />
                <div>
                  <b className="text-white block">Founder Helpline:</b>
                  <a href="tel:+917999854880" className="text-accent-amber hover:underline">
                    +91 79998 54880
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Mail className="w-4 h-4 text-orange-500 shrink-0 mt-0.5" />
                <div>
                  <b className="text-white block">Email:</b>
                  <span className="text-neutral-400">contact@lohws.org</span>
                </div>
              </div>
            </div>

            <div className="p-4 bg-white/5 rounded-2xl border border-white/10 space-y-2 text-xs">
              <div className="flex items-center gap-2 text-accent-amber font-semibold">
                <QrCode className="w-4 h-4" /> Direct PNB UPI Donations
              </div>
              <code className="text-white block select-all font-mono text-[11px] bg-black/40 px-2 py-1 rounded">
                7999854880m@pnb
              </code>
            </div>
          </div>

          {/* Right Form Column */}
          <div className="md:col-span-7 bg-white p-8 rounded-3xl border border-[#f1dfd4] shadow-card">
            {sent ? (
              <div className="py-12 text-center space-y-3">
                <div className="w-14 h-14 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-7 h-7" />
                </div>
                <h4 className="font-bold text-lg text-[#1c120d]">Message Received!</h4>
                <p className="text-xs text-neutral-600 max-w-sm mx-auto">
                  Thank you, {name}. A member of the LOHWS executive team in Jabalpur will respond promptly.
                </p>
                <button
                  onClick={() => setSent(false)}
                  className="text-xs text-brand underline font-semibold mt-2"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <h3 className="font-bold text-base text-[#1c120d] border-b pb-2">
                  Send Us an Inquiry
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-semibold text-neutral-700 block mb-1">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Ramesh Patel"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 text-xs focus:outline-none focus:border-brand"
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
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 text-xs focus:outline-none focus:border-brand"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs font-semibold text-neutral-700 block mb-1">
                    Subject / Topic *
                  </label>
                  <select
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 text-xs focus:outline-none focus:border-brand bg-white"
                  >
                    <option value="">Select a topic...</option>
                    <option>Donation & Receipt Inquiry</option>
                    <option>Volunteering in Jabalpur</option>
                    <option>Urgent Medical / Blanket Need</option>
                    <option>Corporate CSR Partnership</option>
                    <option>General Question</option>
                  </select>
                </div>

                <div>
                  <label className="text-xs font-semibold text-neutral-700 block mb-1">
                    Your Message *
                  </label>
                  <textarea
                    rows={4}
                    required
                    placeholder="Type your message here..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 text-xs focus:outline-none focus:border-brand"
                  />
                </div>

                <button
                  type="submit"
                  className="btn-accent w-full py-3 rounded-xl font-bold text-xs shadow-md flex items-center justify-center gap-2"
                >
                  <Send className="w-3.5 h-3.5" />
                  Send Message
                </button>
              </form>
            )}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
