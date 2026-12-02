'use client';

import { useState } from 'react';
import Link from 'next/link';
import { 
  Heart, 
  Menu, 
  X, 
  Sparkles, 
  ChevronDown, 
  ChevronRight, 
  BookOpen, 
  Stethoscope, 
  Users, 
  ShieldCheck, 
  PlusCircle, 
  Search, 
  Flame,
  Award,
  Building2,
  CalendarCheck2
} from 'lucide-react';

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileSubmenu, setMobileSubmenu] = useState<string | null>(null);

  const toggleMobileSubmenu = (menu: string) => {
    setMobileSubmenu(mobileSubmenu === menu ? null : menu);
  };

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md shadow-sm border-b border-[#f1dfd4]">
      <div className="container-custom flex items-center justify-between min-h-[64px] sm:min-h-[72px] gap-2 lg:gap-3">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 sm:gap-2.5 flex-shrink-0 group">
          <div className="w-9 h-9 sm:w-10 sm:h-10 lg:w-11 lg:h-11 rounded-xl bg-gradient-to-br from-[#e8562a] to-[#f5a623] text-white flex items-center justify-center font-bold text-lg sm:text-xl shadow-md group-hover:scale-105 transition-transform flex-shrink-0">
            L
          </div>
          <div>
            <span className="font-extrabold text-base lg:text-lg text-[#1c120d] tracking-tight block leading-tight">
              LOHWS
            </span>
            <small className="text-[10px] font-semibold text-neutral-500 uppercase tracking-wider hidden xl:block">
              Light of Human Welfare Society
            </small>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-0.5 xl:gap-1 text-[11px] xl:text-xs font-semibold text-neutral-700">
          
          {/* Home */}
          <Link href="/" className="px-2 xl:px-3 py-2 text-[#e8562a] font-bold hover:text-[#c4411a] rounded-lg">
            Home
          </Link>

          {/* About Dropdown */}
          <div className="relative group">
            <button className="px-2 xl:px-3 py-2 hover:text-[#e8562a] flex items-center gap-1 rounded-lg transition-colors">
              About <ChevronDown className="w-3 h-3 opacity-70 group-hover:rotate-180 transition-transform" />
            </button>
            <div className="absolute top-full left-0 w-52 bg-white shadow-xl rounded-xl border border-neutral-100 p-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible translate-y-2 group-hover:translate-y-0 transition-all duration-200 z-50">
              <Link href="/#about" className="block px-3 py-2 text-xs font-medium text-neutral-700 hover:bg-[#fff4ee] hover:text-[#e8562a] rounded-lg transition-colors">
                Our Story (2016 Founded)
              </Link>
              <Link href="/#where" className="block px-3 py-2 text-xs font-medium text-neutral-700 hover:bg-[#fff4ee] hover:text-[#e8562a] rounded-lg transition-colors">
                Where We Work (6 Cities)
              </Link>
              <Link href="/#principles" className="block px-3 py-2 text-xs font-medium text-neutral-700 hover:bg-[#fff4ee] hover:text-[#e8562a] rounded-lg transition-colors">
                Our Principles (100% Volunteer)
              </Link>
              <Link href="/#contact" className="block px-3 py-2 text-xs font-medium text-neutral-700 hover:bg-[#fff4ee] hover:text-[#e8562a] rounded-lg transition-colors">
                Our Leadership & Team
              </Link>
            </div>
          </div>

          {/* Programs 3-Column Mega-Menu */}
          <div className="relative group">
            <button className="px-2 xl:px-3 py-2 hover:text-[#e8562a] flex items-center gap-1 rounded-lg transition-colors">
              Programs <ChevronDown className="w-3 h-3 opacity-70 group-hover:rotate-180 transition-transform" />
            </button>
            <div className="absolute top-full -left-20 w-[500px] xl:w-[540px] bg-white shadow-2xl rounded-2xl border border-neutral-100 p-4 opacity-0 invisible group-hover:opacity-100 group-hover:visible translate-y-2 group-hover:translate-y-0 transition-all duration-200 z-50 grid grid-cols-3 gap-3">
              <div className="bg-[#fff4ee]/70 p-3 rounded-xl border border-orange-100">
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#e8562a] flex items-center gap-1 mb-2">
                  <BookOpen className="w-3.5 h-3.5" /> Education
                </span>
                <Link href="/#programs" className="block text-xs font-medium text-neutral-800 hover:text-[#e8562a] py-1">
                  Educate & Mentor
                </Link>
                <Link href="/#donate" className="block text-xs font-medium text-neutral-800 hover:text-[#e8562a] py-1">
                  Free School Kits
                </Link>
              </div>

              <div className="bg-teal-50/70 p-3 rounded-xl border border-teal-100">
                <span className="text-[11px] font-bold uppercase tracking-wider text-teal-700 flex items-center gap-1 mb-2">
                  <Stethoscope className="w-3.5 h-3.5" /> Healthcare
                </span>
                <Link href="/#programs" className="block text-xs font-medium text-neutral-800 hover:text-teal-700 py-1">
                  Health & Wellbeing
                </Link>
                <Link href="/#programs" className="block text-xs font-medium text-neutral-800 hover:text-teal-700 py-1">
                  Blood-Donation Drives
                </Link>
              </div>

              <div className="bg-amber-50/70 p-3 rounded-xl border border-amber-100">
                <span className="text-[11px] font-bold uppercase tracking-wider text-amber-700 flex items-center gap-1 mb-2">
                  <Users className="w-3.5 h-3.5" /> Community
                </span>
                <Link href="/#programs" className="block text-xs font-medium text-neutral-800 hover:text-amber-700 py-1">
                  Serve & Lead
                </Link>
                <Link href="/#programs" className="block text-xs font-medium text-neutral-800 hover:text-amber-700 py-1">
                  Outreach & Relief
                </Link>
              </div>
            </div>
          </div>

          {/* FUNDRAISERS (NEW HIGH-PRIORITY HUB) */}
          <div className="relative group">
            <button className="px-2 xl:px-3 py-1.5 font-bold text-emerald-800 hover:text-emerald-900 flex items-center gap-1 rounded-lg bg-emerald-50 border border-emerald-200/80 transition-colors">
              <Sparkles className="w-3 h-3 xl:w-3.5 xl:h-3.5 text-emerald-600 flex-shrink-0" />
              <span>Fundraisers</span>
              <ChevronDown className="w-3 h-3 text-emerald-600 group-hover:rotate-180 transition-transform flex-shrink-0" />
            </button>
            <div className="absolute top-full -left-6 w-64 bg-white shadow-2xl rounded-xl border border-emerald-100 p-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible translate-y-2 group-hover:translate-y-0 transition-all duration-200 z-50">
              <div className="px-3 py-1.5 border-b border-neutral-100 mb-1">
                <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-600">
                  Verified Crowdfunding
                </span>
              </div>
              <Link 
                href="/campaigns/request" 
                className="flex items-center gap-2.5 px-3 py-2 text-xs font-semibold text-neutral-800 hover:bg-emerald-50 hover:text-emerald-700 rounded-lg transition-colors"
              >
                <PlusCircle className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                <div>
                  <div>Start a Fundraiser</div>
                  <span className="text-[10px] text-neutral-400 font-normal">Launch in 5 minutes</span>
                </div>
              </Link>
              <Link 
                href="/campaigns" 
                className="flex items-center gap-2.5 px-3 py-2 text-xs font-medium text-neutral-700 hover:bg-emerald-50 hover:text-emerald-700 rounded-lg transition-colors"
              >
                <Search className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                <span>Browse All Fundraisers</span>
              </Link>
              <Link 
                href="/#emergency" 
                className="flex items-center gap-2.5 px-3 py-2 text-xs font-medium text-rose-600 hover:bg-rose-50 rounded-lg transition-colors"
              >
                <Flame className="w-4 h-4 text-rose-600 flex-shrink-0" />
                <span>Emergency Medical Cases</span>
              </Link>
              <Link 
                href="/campaigns#verification" 
                className="flex items-center gap-2.5 px-3 py-2 text-xs font-medium text-neutral-700 hover:bg-emerald-50 hover:text-emerald-700 rounded-lg transition-colors"
              >
                <ShieldCheck className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                <span>How Verification Works</span>
              </Link>
            </div>
          </div>

          {/* Gallery Dropdown */}
          <div className="relative group">
            <button className="px-2 xl:px-3 py-2 hover:text-[#e8562a] flex items-center gap-1 rounded-lg transition-colors">
              Gallery <ChevronDown className="w-3 h-3 opacity-70 group-hover:rotate-180 transition-transform" />
            </button>
            <div className="absolute top-full left-0 w-48 bg-white shadow-xl rounded-xl border border-neutral-100 p-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible translate-y-2 group-hover:translate-y-0 transition-all duration-200 z-50">
              <Link href="/#gallery" className="block px-3 py-1.5 text-xs text-neutral-700 hover:bg-[#fff4ee] hover:text-[#e8562a] rounded-lg">Education</Link>
              <Link href="/#gallery" className="block px-3 py-1.5 text-xs text-neutral-700 hover:bg-[#fff4ee] hover:text-[#e8562a] rounded-lg">Healthcare</Link>
              <Link href="/#gallery" className="block px-3 py-1.5 text-xs text-neutral-700 hover:bg-[#fff4ee] hover:text-[#e8562a] rounded-lg">Distribution</Link>
              <Link href="/#gallery" className="block px-3 py-1.5 text-xs text-neutral-700 hover:bg-[#fff4ee] hover:text-[#e8562a] rounded-lg">Community</Link>
            </div>
          </div>

          {/* Highlights Dropdown */}
          <div className="relative group">
            <button className="px-2 xl:px-3 py-2 hover:text-[#e8562a] flex items-center gap-1 rounded-lg transition-colors">
              Highlights <ChevronDown className="w-3 h-3 opacity-70 group-hover:rotate-180 transition-transform" />
            </button>
            <div className="absolute top-full left-0 w-52 bg-white shadow-xl rounded-xl border border-neutral-100 p-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible translate-y-2 group-hover:translate-y-0 transition-all duration-200 z-50">
              <Link href="/#highlights" className="block px-3 py-1.5 text-xs text-neutral-700 hover:bg-[#fff4ee] hover:text-[#e8562a] rounded-lg">Awards & Honors</Link>
              <Link href="/#highlights" className="block px-3 py-1.5 text-xs text-neutral-700 hover:bg-[#fff4ee] hover:text-[#e8562a] rounded-lg">Key Achievements</Link>
              <Link href="/#highlights" className="block px-3 py-1.5 text-xs text-neutral-700 hover:bg-[#fff4ee] hover:text-[#e8562a] rounded-lg">Success Stories</Link>
              <Link href="/#highlights" className="block px-3 py-1.5 text-xs text-neutral-700 hover:bg-[#fff4ee] hover:text-[#e8562a] rounded-lg">Latest Updates</Link>
              <Link href="/#highlights" className="block px-3 py-1.5 text-xs text-neutral-700 hover:bg-[#fff4ee] hover:text-[#e8562a] rounded-lg">Donor Testimonials</Link>
            </div>
          </div>

          {/* Partner With Us */}
          <div className="relative group">
            <button className="px-2 xl:px-3 py-2 hover:text-[#e8562a] flex items-center gap-1 rounded-lg transition-colors">
              Partner <ChevronDown className="w-3 h-3 opacity-70 group-hover:rotate-180 transition-transform" />
            </button>
            <div className="absolute top-full -left-12 w-64 bg-white shadow-xl rounded-xl border border-neutral-100 p-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible translate-y-2 group-hover:translate-y-0 transition-all duration-200 z-50">
              <Link href="/#partner" className="block px-3 py-2 text-xs font-medium text-neutral-700 hover:bg-[#fff4ee] hover:text-[#e8562a] rounded-lg">
                CSR Partnership
              </Link>
              <Link href="/#partner" className="block px-3 py-2 text-xs font-medium text-neutral-700 hover:bg-[#fff4ee] hover:text-[#e8562a] rounded-lg">
                Open a LOHWS Branch
              </Link>
              <Link href="/#volunteer" className="block px-3 py-2 text-xs font-medium text-neutral-700 hover:bg-[#fff4ee] hover:text-[#e8562a] rounded-lg">
                Join as Volunteer
              </Link>
              <Link href="/#partner" className="block px-3 py-2 text-xs font-medium text-neutral-700 hover:bg-[#fff4ee] hover:text-[#e8562a] rounded-lg">
                Install a Donation Box
              </Link>
              <Link href="/#partner" className="block px-3 py-2 text-xs font-medium text-neutral-700 hover:bg-[#fff4ee] hover:text-[#e8562a] rounded-lg">
                Sponsor School Kits
              </Link>
              <div className="relative group/sub">
                <div className="flex items-center justify-between px-3 py-2 text-xs font-medium text-neutral-700 hover:bg-[#fff4ee] hover:text-[#e8562a] rounded-lg cursor-pointer">
                  <span>Request for Camp</span>
                  <ChevronRight className="w-3 h-3 opacity-70" />
                </div>
                <div className="absolute left-full top-0 w-52 bg-white shadow-xl rounded-xl border border-neutral-100 p-2 opacity-0 invisible group-hover/sub:opacity-100 group-hover/sub:visible translate-x-1 group-hover/sub:translate-x-0 transition-all duration-200 z-50">
                  <Link href="/#partner" className="block px-3 py-1.5 text-xs text-neutral-700 hover:bg-[#fff4ee] hover:text-[#e8562a] rounded-lg">
                    Health Check-up Camp
                  </Link>
                  <Link href="/#partner" className="block px-3 py-1.5 text-xs text-neutral-700 hover:bg-[#fff4ee] hover:text-[#e8562a] rounded-lg">
                    Blood-Donation Drive
                  </Link>
                </div>
              </div>
              <Link href="/#partner" className="block px-3 py-2 text-xs font-medium text-neutral-700 hover:bg-[#fff4ee] hover:text-[#e8562a] rounded-lg">
                Request an Awareness Rally
              </Link>
            </div>
          </div>

          {/* Contact */}
          <Link href="/#contact" className="px-2 xl:px-3 py-2 hover:text-[#e8562a] rounded-lg transition-colors">
            Contact
          </Link>
        </nav>

        {/* Action Buttons & Hamburger Toggle */}
        <div className="flex items-center gap-1.5 xl:gap-2 flex-shrink-0">
          <Link
            href="/campaigns/request"
            className="hidden sm:inline-flex text-[11px] xl:text-xs font-bold px-2.5 xl:px-3.5 py-1.5 xl:py-2 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white shadow-sm items-center gap-1 xl:gap-1.5 transition-all hover:shadow-emerald-600/20 whitespace-nowrap flex-shrink-0"
          >
            <PlusCircle className="w-3.5 h-3.5" />
            <span>Start Fundraiser</span>
          </Link>
          <Link
            href="/#donate"
            className="text-[11px] xl:text-xs font-bold px-3 xl:px-4 py-1.5 xl:py-2 rounded-full bg-[#e8562a] hover:bg-[#c4411a] text-white shadow-md shadow-[#e8562a]/25 flex items-center gap-1 xl:gap-1.5 transition-all whitespace-nowrap flex-shrink-0"
          >
            <Heart className="w-3.5 h-3.5 fill-white" />
            <span>Donate Now</span>
          </Link>

          {/* Mobile Hamburger Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-1.5 sm:p-2 rounded-lg text-neutral-700 hover:bg-neutral-100 flex-shrink-0 ml-0.5"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6 text-[#1c120d]" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-b border-neutral-200 px-4 sm:px-6 py-4 space-y-3 text-sm animate-in slide-in-from-top-2 duration-200 max-h-[calc(100vh-80px)] overflow-y-auto">
          <div className="grid grid-cols-2 gap-2 pb-3 border-b border-neutral-100">
            <Link
              href="/campaigns/request"
              onClick={() => setMobileMenuOpen(false)}
              className="py-2.5 px-3 rounded-xl bg-emerald-600 text-white text-xs font-bold text-center shadow-sm"
            >
              🚀 Start Fundraiser
            </Link>
            <Link
              href="/#donate"
              onClick={() => setMobileMenuOpen(false)}
              className="py-2.5 px-3 rounded-xl bg-[#e8562a] text-white text-xs font-bold text-center shadow-sm"
            >
              💝 Donate Now
            </Link>
          </div>

          <Link
            href="/"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2 font-bold text-[#e8562a]"
          >
            Home
          </Link>

          {/* Mobile Fundraisers Submenu */}
          <div>
            <button
              onClick={() => toggleMobileSubmenu('fundraisers')}
              className="w-full flex items-center justify-between py-2 text-emerald-800 font-bold"
            >
              <span className="flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-emerald-600" /> Fundraisers
              </span>
              <ChevronDown className={`w-4 h-4 transition-transform ${mobileSubmenu === 'fundraisers' ? 'rotate-180' : ''}`} />
            </button>
            {mobileSubmenu === 'fundraisers' && (
              <div className="pl-4 py-1 space-y-2 text-xs text-neutral-600">
                <Link href="/campaigns/request" onClick={() => setMobileMenuOpen(false)} className="block py-1 font-semibold text-emerald-700">
                  🚀 Start a Fundraiser (5-Min Form)
                </Link>
                <Link href="/campaigns" onClick={() => setMobileMenuOpen(false)} className="block py-1">
                  🔍 Browse All Fundraisers
                </Link>
                <Link href="/#emergency" onClick={() => setMobileMenuOpen(false)} className="block py-1 text-rose-600">
                  🚨 Emergency Medical Cases
                </Link>
                <Link href="/campaigns#verification" onClick={() => setMobileMenuOpen(false)} className="block py-1">
                  🛡️ How Verification Works
                </Link>
              </div>
            )}
          </div>

          {/* Mobile About Submenu */}
          <div>
            <button
              onClick={() => toggleMobileSubmenu('about')}
              className="w-full flex items-center justify-between py-2 text-neutral-700 font-medium"
            >
              <span>About Us</span>
              <ChevronDown className={`w-4 h-4 transition-transform ${mobileSubmenu === 'about' ? 'rotate-180' : ''}`} />
            </button>
            {mobileSubmenu === 'about' && (
              <div className="pl-4 py-1 space-y-2 text-xs text-neutral-600">
                <Link href="/#about" onClick={() => setMobileMenuOpen(false)} className="block py-1">Our Story</Link>
                <Link href="/#where" onClick={() => setMobileMenuOpen(false)} className="block py-1">Where We Work</Link>
                <Link href="/#principles" onClick={() => setMobileMenuOpen(false)} className="block py-1">Our Principles</Link>
                <Link href="/#contact" onClick={() => setMobileMenuOpen(false)} className="block py-1">Our Team</Link>
              </div>
            )}
          </div>

          {/* Mobile Programs Submenu */}
          <div>
            <button
              onClick={() => toggleMobileSubmenu('programs')}
              className="w-full flex items-center justify-between py-2 text-neutral-700 font-medium"
            >
              <span>Our Programs</span>
              <ChevronDown className={`w-4 h-4 transition-transform ${mobileSubmenu === 'programs' ? 'rotate-180' : ''}`} />
            </button>
            {mobileSubmenu === 'programs' && (
              <div className="pl-4 py-1 space-y-2 text-xs text-neutral-600">
                <Link href="/#programs" onClick={() => setMobileMenuOpen(false)} className="block py-1">📚 Education & Free Kits</Link>
                <Link href="/#programs" onClick={() => setMobileMenuOpen(false)} className="block py-1">🩺 Health & Blood Drives</Link>
                <Link href="/#programs" onClick={() => setMobileMenuOpen(false)} className="block py-1">🤝 Community Relief</Link>
              </div>
            )}
          </div>

          <Link href="/#gallery" onClick={() => setMobileMenuOpen(false)} className="block py-2 text-neutral-700">
            Photo Gallery
          </Link>
          <Link href="/#highlights" onClick={() => setMobileMenuOpen(false)} className="block py-2 text-neutral-700">
            Highlights & Awards
          </Link>
          {/* Mobile Partner With Us Submenu */}
          <div>
            <button
              onClick={() => toggleMobileSubmenu('partner')}
              className="w-full flex items-center justify-between py-2 text-neutral-700 font-medium"
            >
              <span>Partner With Us</span>
              <ChevronDown className={`w-4 h-4 transition-transform ${mobileSubmenu === 'partner' ? 'rotate-180' : ''}`} />
            </button>
            {mobileSubmenu === 'partner' && (
              <div className="pl-4 py-1 space-y-2 text-xs text-neutral-600">
                <Link href="/#partner" onClick={() => setMobileMenuOpen(false)} className="block py-1 font-medium">CSR Partnership</Link>
                <Link href="/#partner" onClick={() => setMobileMenuOpen(false)} className="block py-1">Open a LOHWS Branch</Link>
                <Link href="/#volunteer" onClick={() => setMobileMenuOpen(false)} className="block py-1">Join as Volunteer</Link>
                <Link href="/#partner" onClick={() => setMobileMenuOpen(false)} className="block py-1">Install a Donation Box</Link>
                <Link href="/#partner" onClick={() => setMobileMenuOpen(false)} className="block py-1">Sponsor School Kits</Link>
                <Link href="/#partner" onClick={() => setMobileMenuOpen(false)} className="block py-1">Request for Camp / Rally</Link>
              </div>
            )}
          </div>
          <Link href="/#contact" onClick={() => setMobileMenuOpen(false)} className="block py-2 text-neutral-700">
            Contact
          </Link>
        </div>
      )}
    </header>
  );
}
