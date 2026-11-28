import Link from 'next/link';
import { Heart, Phone, Mail, MapPin, QrCode, ShieldCheck, Building } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-[#120b08] text-neutral-300 pt-16 pb-8 border-t border-neutral-800">
      <div className="container-custom grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-neutral-800">
        {/* Col 1: Brand & Identity */}
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#e8562a] to-[#f5a623] text-white flex items-center justify-center font-bold text-lg shadow-sm">
              L
            </div>
            <div>
              <span className="font-bold text-lg text-white block leading-tight">LOHWS</span>
              <small className="text-[11px] text-amber-300 font-semibold">सेवा ही धर्म • Regd. 2016</small>
            </div>
          </div>
          <p className="text-xs text-neutral-400 leading-relaxed">
            Light of Human Welfare Society is an authentic, volunteer-run NGO in Jabalpur dedicated to free child education, healthcare assistance, and winter humanitarian relief since 2016.
          </p>
          <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-neutral-900/80 border border-neutral-800 text-emerald-400 font-semibold text-xs">
            100% Volunteer-Run • ₹0 Govt Funds
          </div>
        </div>

        {/* Col 2: Quick Links */}
        <div>
          <h4 className="text-white font-semibold text-sm mb-4 uppercase tracking-wider">
            Quick Navigation
          </h4>
          <ul className="space-y-2 text-xs">
            <li><Link href="/#about" className="hover:text-white transition">About the Society</Link></li>
            <li><Link href="/#programs" className="hover:text-white transition">Education & Health Programs</Link></li>
            <li><Link href="/campaigns" className="hover:text-white transition">Live Verified Fundraisers</Link></li>
            <li><Link href="/#gallery" className="hover:text-white transition">Field Photo Gallery</Link></li>
            <li><Link href="/#donate" className="text-orange-400 hover:text-white transition font-semibold">Direct UPI / Bank Giving</Link></li>
            <li><Link href="/#volunteer" className="hover:text-white transition">Volunteer Pass Generator</Link></li>
          </ul>
        </div>

        {/* Col 3: Focus Initiatives */}
        <div>
          <h4 className="text-white font-semibold text-sm mb-4 uppercase tracking-wider">
            Focus Initiatives
          </h4>
          <ul className="space-y-2 text-xs text-neutral-400">
            <li><Link href="/#programs" className="hover:text-white transition">📚 Free Evening Classes & Slum Centers</Link></li>
            <li><Link href="/#emergency" className="hover:text-white transition">🏥 Emergency Hospital Surgery Aid</Link></li>
            <li><Link href="/campaigns" className="hover:text-white transition">💖 Verified Patient Crowdfunding</Link></li>
            <li><Link href="/#programs" className="hover:text-white transition">❄️ Night Blanket Distribution Drives</Link></li>
            <li><Link href="/#volunteer" className="hover:text-white transition">🤝 Youth Volunteer Fellowship</Link></li>
          </ul>
        </div>

        {/* Col 4: Official Bank & Direct UPI */}
        <div className="space-y-3">
          <h4 className="text-white font-semibold text-sm mb-4 uppercase tracking-wider">
            Official Bank Account
          </h4>
          <div className="p-3.5 bg-neutral-900 rounded-2xl border border-neutral-800 text-xs space-y-1.5">
            <div className="flex items-center gap-1.5 text-amber-300 font-bold text-xs">
              <Building className="w-3.5 h-3.5" /> Punjab National Bank (VFJ Branch)
            </div>
            <div className="text-[11px] text-neutral-300">
              <span className="text-neutral-500">A/C Name:</span> LIGHT OF HUMAN WELFARE SOCIETY
            </div>
            <div className="text-[11px] font-mono text-white">
              <span className="text-neutral-500 font-sans">A/C No:</span> <b className="select-all">3243000100142903</b>
            </div>
            <div className="text-[11px] font-mono text-white">
              <span className="text-neutral-500 font-sans">IFSC:</span> <b className="select-all">PUNB0324300</b>
            </div>
            <div className="pt-1.5 border-t border-neutral-800 flex items-center justify-between text-[11px]">
              <span className="text-amber-300 font-semibold flex items-center gap-1">
                <QrCode className="w-3 h-3" /> UPI ID:
              </span>
              <code className="text-orange-400 font-mono select-all">7999854880m@pnb</code>
            </div>
          </div>

          <div className="text-xs text-neutral-300 space-y-1">
            <div className="flex items-center gap-1.5 text-neutral-400 text-[11px]">
              <Phone className="w-3 h-3 text-orange-500" />
              Helplines: 9039216040, 7999854880
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Legal Bar */}
      <div className="container-custom pt-6 flex flex-wrap justify-between items-center text-xs text-neutral-500 gap-4">
        <p>© {new Date().getFullYear()} Light of Human Welfare Society (Regd. No: 04/14/01/19962). All rights reserved.</p>
        <p className="flex items-center gap-1">
          Developed with <Heart className="w-3.5 h-3.5 text-red-500 fill-red-500" /> for community welfare
        </p>
      </div>
    </footer>
  );
}
