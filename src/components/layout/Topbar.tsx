import Link from 'next/link';
import { Phone, MapPin, Award, Heart, Users } from 'lucide-react';

export default function Topbar() {
  return (
    <div className="bg-[#1c120d] text-[#e5e7eb] text-xs py-2 border-b border-neutral-800">
      <div className="container-custom flex flex-wrap justify-between items-center gap-2 sm:gap-3">
        {/* Left: Location & Verified Legal Registration */}
        <div className="flex items-center gap-2 sm:gap-4 flex-wrap text-[11px] sm:text-xs">
          <span className="flex items-center gap-1.5 text-neutral-300">
            <MapPin className="w-3.5 h-3.5 text-accent-amber" />
            Jabalpur, Madhya Pradesh
          </span>
          <span className="text-neutral-700 hidden sm:inline">|</span>
          <span className="flex items-center gap-1.5 text-amber-300 font-semibold text-[10px] sm:text-[11px]">
            <Award className="w-3.5 h-3.5 text-amber-400" />
            Regd. No: 04/14/01/19962 • Society PAN: AABAL8461L
          </span>
        </div>

        {/* Right: Citizen Helplines & Volunteer Links (No Internal/Admin Links) */}
        <div className="flex items-center gap-2 sm:gap-4 flex-wrap text-neutral-300 text-[11px] sm:text-xs">
          <a
            href="tel:+919039216040"
            className="flex items-center gap-1.5 hover:text-accent-amber transition text-neutral-300"
          >
            <Phone className="w-3.5 h-3.5 text-accent-amber" />
            <span>Helpline: +91 90392 16040</span>
          </a>
          <span className="text-neutral-700 hidden sm:inline">|</span>
          <Link
            href="/#volunteer"
            className="flex items-center gap-1 text-teal-300 hover:text-white font-medium transition"
          >
            <Users className="w-3.5 h-3.5" />
            <span>Volunteer</span>
          </Link>
          <span className="text-neutral-700 hidden sm:inline">|</span>
          <Link
            href="/#donate"
            className="flex items-center gap-1 text-orange-400 hover:text-orange-300 font-medium transition"
          >
            <Heart className="w-3 h-3 fill-orange-400" />
            <span>0% Fee Direct Giving</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
