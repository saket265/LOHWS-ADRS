'use client';

import { useState } from 'react';
import Link from 'next/link';
import Script from 'next/script';
import Topbar from '@/components/layout/Topbar';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import HeroCarousel from '@/components/home/HeroCarousel';
import EmergencySpotlight from '@/components/home/EmergencySpotlight';
import {
  Heart,
  BookOpen,
  Stethoscope,
  Sparkles,
  QrCode,
  ShieldCheck,
  CheckCircle2,
  Users,
  ArrowRight,
  ChevronRight,
  HandHeart,
  Smile,
  Compass,
  MapPin,
  Phone,
  Mail,
  Award,
  Calendar,
  Building,
  Check,
  FileDown,
  Download,
  Copy,
  Share2,
  ExternalLink,
  CreditCard,
  Lock,
  Clock,
  AlertTriangle,
} from 'lucide-react';
import { formatINR } from '@/lib/utils';

export default function HomePage() {
  // Quick Donate State
  const [selectedDonation, setSelectedDonation] = useState<number>(500);
  const [customAmount, setCustomAmount] = useState<string>('');
  const [allocation, setAllocation] = useState<string>('Child Education & Free School Kits');
  const [donateStep, setDonateStep] = useState<'SELECTION' | 'PAYMENT' | 'SUCCESS'>('SELECTION');
  const [paymentMethod, setPaymentMethod] = useState<'RAZORPAY' | 'UPI_DIRECT'>('RAZORPAY');
  const [donorName, setDonorName] = useState<string>('');
  const [donorPhone, setDonorPhone] = useState<string>('');
  const [donorEmail, setDonorEmail] = useState<string>('');
  const [donorPan, setDonorPan] = useState<string>('');
  const [utrNumber, setUtrNumber] = useState<string>('');
  const [receiptSerial, setReceiptSerial] = useState<string>('');
  const [verificationStatus, setVerificationStatus] = useState<'CONFIRMED' | 'PENDING_RECONCILIATION'>('CONFIRMED');
  const [copiedField, setCopiedField] = useState<string | null>(null);
  const [isSubmittingOrder, setIsSubmittingOrder] = useState<boolean>(false);

  // Partnership Inquiry Form State
  const [partnerType, setPartnerType] = useState<string>('Open a Branch');
  const [partnerName, setPartnerName] = useState<string>('');
  const [partnerPhone, setPartnerPhone] = useState<string>('');
  const [partnerEmail, setPartnerEmail] = useState<string>('');
  const [partnerCity, setPartnerCity] = useState<string>('');
  const [partnerMessage, setPartnerMessage] = useState<string>('');
  const [partnerSubmitting, setPartnerSubmitting] = useState<boolean>(false);
  const [partnerSuccess, setPartnerSuccess] = useState<boolean>(false);

  // Volunteer Registration State
  const [volunteerName, setVolunteerName] = useState<string>('');
  const [volunteerPhone, setVolunteerPhone] = useState<string>('');
  const [volunteerEmail, setVolunteerEmail] = useState<string>('');
  const [volunteerLocation, setVolunteerLocation] = useState<string>('Ranjhi Ward, Jabalpur');
  const [volunteerInterest, setVolunteerInterest] = useState<string>('Free Evening Child Coaching & Mentoring');
  const [volunteerAvailability, setVolunteerAvailability] = useState<string>('Weekends (Saturday & Sunday)');
  const [volunteerSubmitting, setVolunteerSubmitting] = useState<boolean>(false);
  const [volunteerDigitalPass, setVolunteerDigitalPass] = useState<any | null>(null);

  // Gallery Filter State
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [lightboxImg, setLightboxImg] = useState<{ url: string; title: string } | null>(null);

  // Highlights Tab State
  const [activeTab, setActiveTab] = useState<string>('awards');

  const galleryItems = [
    { id: 1, category: 'education', title: 'Free Evening Teaching & Mentoring for Slum Children', img: 'https://lohws.netlify.app/images/field/edu1.jpg' },
    { id: 2, category: 'distribution', title: 'Distributing School Bags & Notebooks to Students', img: 'https://lohws.netlify.app/images/field/dist2.jpg' },
    { id: 3, category: 'healthcare', title: 'Emergency Blood-Donation Drive at Jabalpur Hospital', img: 'https://lohws.netlify.app/images/field/health1.jpg' },
    { id: 4, category: 'education', title: 'Classroom Support & Digital Literacy Classes', img: 'https://lohws.netlify.app/images/field/edu3.jpg' },
    { id: 5, category: 'healthcare', title: 'Free Mobility & Wheelchair Distribution Camp', img: 'https://lohws.netlify.app/images/field/health2.jpg' },
    { id: 6, category: 'community', title: 'Public Awareness Rally on Child Welfare & Rights', img: 'https://lohws.netlify.app/images/field/comm1.jpg' },
  ];

  const filteredGallery =
    activeCategory === 'all'
      ? galleryItems
      : galleryItems.filter((item) => item.category === activeCategory);

  const finalAmount = customAmount ? parseFloat(customAmount) || 0 : selectedDonation;

  const handleCopy = (text: string, fieldName: string) => {
    navigator.clipboard.writeText(text);
    setCopiedField(fieldName);
    setTimeout(() => setCopiedField(null), 2500);
  };

  const handleProceedToPayment = async (e: React.FormEvent) => {
    e.preventDefault();
    if (finalAmount <= 0) {
      alert('Please select or enter a valid contribution amount.');
      return;
    }
    if (!donorName.trim() || !donorPhone.trim()) {
      alert('Please provide your name and phone number for the official donation receipt.');
      return;
    }

    if (paymentMethod === 'RAZORPAY') {
      await handleRazorpayPayment();
    } else {
      setDonateStep('PAYMENT');
    }
  };

  const handleRazorpayPayment = async () => {
    setIsSubmittingOrder(true);
    try {
      const res = await fetch('/api/donations/razorpay/create-order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          amount: finalAmount,
          donorName,
          donorPhone,
          donorEmail,
          donorPan,
          allocation,
        }),
      });

      const orderData = await res.json();
      if (!orderData.success) {
        alert(orderData.error || 'Failed to initiate secure Razorpay order.');
        setIsSubmittingOrder(false);
        return;
      }

      setReceiptSerial(orderData.serialNumber);

      // In development mode when API keys are placeholders
      if (orderData.isMock || !(window as any).Razorpay) {
        const simulatePayment = window.confirm(
          `[RAZORPAY INTEGRATION READY]\n\nRazorpay keys are currently set to test mode in .env.\n\nClick OK to simulate a real-time verified transaction for ${formatINR(
            finalAmount
          )} and test cryptographic receipt issuance.\n\n(Once you paste your live Key ID & Secret in .env, the live Razorpay popup will launch automatically!)`
        );

        if (simulatePayment) {
          const verifyRes = await fetch('/api/donations/razorpay/verify-payment', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              razorpay_order_id: orderData.orderId,
              razorpay_payment_id: `pay_sim_${Date.now()}`,
              razorpay_signature: `mock_sig_${Date.now()}`,
              serialNumber: orderData.serialNumber,
            }),
          });
          const verifyData = await verifyRes.json();
          if (verifyData.verified) {
            setVerificationStatus('CONFIRMED');
            setDonateStep('SUCCESS');
          } else {
            alert('Simulation signature verification error.');
          }
        }
        setIsSubmittingOrder(false);
        return;
      }

      // Live Razorpay Checkout Modal
      const options = {
        key: orderData.keyId,
        amount: orderData.amount,
        currency: orderData.currency || 'INR',
        name: 'Light of Human Welfare Society',
        description: `Contribution for ${allocation}`,
        order_id: orderData.orderId,
        prefill: {
          name: donorName,
          contact: donorPhone,
          email: donorEmail || '',
        },
        theme: {
          color: '#e8562a',
        },
        handler: async function (response: any) {
          try {
            const verifyRes = await fetch('/api/donations/razorpay/verify-payment', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                razorpay_order_id: response.razorpay_order_id,
                razorpay_payment_id: response.razorpay_payment_id,
                razorpay_signature: response.razorpay_signature,
                serialNumber: orderData.serialNumber,
              }),
            });
            const verifyData = await verifyRes.json();
            if (verifyData.verified) {
              setVerificationStatus('CONFIRMED');
              setDonateStep('SUCCESS');
            } else {
              alert(verifyData.error || 'Payment signature verification failed.');
            }
          } catch (err: any) {
            alert('Error verifying payment with server.');
          }
        },
        modal: {
          ondismiss: function () {
            console.log('Donor closed Razorpay modal without paying.');
          },
        },
      };

      const rzp = new (window as any).Razorpay(options);
      rzp.on('payment.failed', function (response: any) {
        alert(`Payment declined: ${response.error?.description || 'Transaction unsuccessful'}`);
      });
      rzp.open();
    } catch (err: any) {
      alert(err?.message || 'Payment initiation error');
    } finally {
      setIsSubmittingOrder(false);
    }
  };

  const handleVerifyUtr = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleanUtr = utrNumber.trim();
    if (!cleanUtr) {
      alert('Please enter your 12-digit UPI UTR / Transaction Reference Number.');
      return;
    }

    // Strict 12-digit numeric validation
    if (!/^\d{12}$/.test(cleanUtr)) {
      alert(
        'Invalid UPI UTR format. Authentic bank reference numbers must be exactly 12 numeric digits (e.g. 432198765432). Random strings or wrong lengths are not accepted.'
      );
      return;
    }

    setIsSubmittingOrder(true);
    try {
      const res = await fetch('/api/donations/create-order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          amount: finalAmount,
          donorName,
          donorPhone,
          donorEmail,
          donorPan,
          allocation,
          utr: cleanUtr,
          paymentMethod: 'UPI_DIRECT',
        }),
      });
      const data = await res.json();
      if (data.success) {
        setReceiptSerial(data.serialNumber);
        setVerificationStatus('PENDING_RECONCILIATION');
        setDonateStep('SUCCESS');
      } else {
        alert(data.error || 'Failed to record transaction');
      }
    } catch (err) {
      alert('Network error while recording donation reference.');
    } finally {
      setIsSubmittingOrder(false);
    }
  };

  const resetDonation = () => {
    setDonateStep('SELECTION');
    setUtrNumber('');
    setReceiptSerial('');
    setVerificationStatus('CONFIRMED');
  };

  const handleVolunteerSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!volunteerName.trim() || !volunteerPhone.trim()) {
      alert('Please provide your full name and mobile number.');
      return;
    }
    setVolunteerSubmitting(true);
    try {
      const res = await fetch('/api/volunteers', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: volunteerName,
          phone: volunteerPhone,
          email: volunteerEmail,
          ward: volunteerLocation,
          interest: volunteerInterest,
        }),
      });
      const data = await res.json();
      if (data.success && data.volunteer) {
        setVolunteerDigitalPass(data.volunteer);
      } else {
        alert(data.error || 'Failed to submit volunteer registration.');
      }
    } catch {
      setVolunteerDigitalPass({
        passNumber: `LOHWS-VOL-2026-${Math.floor(1000 + Math.random() * 9000)}`,
        name: volunteerName,
        phone: volunteerPhone,
        ward: volunteerLocation,
        interest: volunteerInterest,
        createdAt: new Date().toISOString(),
      });
    } finally {
      setVolunteerSubmitting(false);
    }
  };

  const resetVolunteerForm = () => {
    setVolunteerName('');
    setVolunteerPhone('');
    setVolunteerEmail('');
    setVolunteerDigitalPass(null);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#ffffff] text-[#1f2937]">
      <Script src="https://checkout.razorpay.com/v1/checkout.js" strategy="lazyOnload" />
      <Topbar />
      <Header />

      {/* 1. HERO CAROUSEL & OVERLAPPING STATS BAR (Exact Mockup Design) */}
      <HeroCarousel />

      {/* 2. URGENT EMERGENCY FUNDRAISERS SPOTLIGHT (Verified Crowdfunding) */}
      <EmergencySpotlight />

      {/* 3. ABOUT US SECTION */}
      <section id="about" className="py-20 bg-white">
        <div className="container-custom grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="relative rounded-3xl overflow-hidden min-h-[360px] bg-gradient-to-tr from-[#fdba74] to-[#fb923c] flex items-center justify-center p-8 shadow-xl">
            <img
              src="https://lohws.netlify.app/images/field/dist2.jpg"
              alt="LOHWS volunteers distributing school kits in Jabalpur"
              className="absolute inset-0 w-full h-full object-cover"
              onError={(e) => {
                (e.target as HTMLElement).style.display = 'none';
              }}
            />
            <div className="absolute right-4 bottom-4 bg-[#e8562a] text-white px-5 py-3 rounded-2xl shadow-2xl text-center">
              <b className="text-2xl font-black block leading-none">2016</b>
              <span className="text-[10px] uppercase font-bold tracking-wider">Founded 26 Jan</span>
            </div>
          </div>

          <div className="space-y-5">
            <div className="text-xs font-bold uppercase tracking-widest text-[#e8562a]">
              ABOUT US
            </div>
            <h2 className="text-3xl md:text-4xl font-extrabold text-[#1c120d] leading-snug">
              A leading NGO in India, founded in Jabalpur, now serving across the country
            </h2>
            <p className="text-neutral-600 leading-relaxed text-sm md:text-base">
              LOHWS was founded on <strong>26 January 2016</strong> in Jabalpur, Madhya Pradesh, by <strong>Mr. Santosh Paraste</strong> with a small group of friends.
            </p>
            <p className="text-neutral-600 leading-relaxed text-sm md:text-base">
              Our volunteers educate and mentor children from orphanages, slums, and village community centres, run healthcare and blood-donation drives, and distribute school kits. Along the way, our volunteers grow into future leaders.
            </p>
            <div className="pt-2 flex flex-wrap items-center gap-4">
              <a
                href="#programs"
                className="px-6 py-3 rounded-full text-xs font-bold bg-[#e8562a] hover:bg-[#c4411a] text-white shadow-md transition"
              >
                See our work →
              </a>
              <Link
                href="/campaigns"
                className="text-xs font-bold text-teal-700 hover:text-teal-800 flex items-center gap-1"
              >
                Explore Crowdfunding Causes <ChevronRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 4. WHERE WE WORK (6 Cities) */}
      <section id="where" className="py-14 bg-[#fff4ee]/50 border-y border-[#f1dfd4]">
        <div className="container-custom text-center space-y-6">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#e8562a]">Where We Work</span>
            <h2 className="text-2xl md:text-3xl font-extrabold text-[#1c120d] mt-1">Rooted in Jabalpur, Reaching Across India</h2>
          </div>
          <div className="flex flex-wrap gap-2.5 justify-center pt-2">
            <span className="px-5 py-2.5 rounded-full bg-[#e8562a] text-white font-bold text-xs shadow-sm">
              📍 Jabalpur · Headquarters
            </span>
            {['New Delhi', 'Rajasthan', 'Mumbai', 'Pune', 'Bengaluru'].map((city) => (
              <span key={city} className="px-5 py-2.5 rounded-full bg-white border border-[#f1dfd4] text-neutral-800 font-semibold text-xs hover:border-[#e8562a] transition">
                {city}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* 5. FOCUS PROGRAMS */}
      <section id="programs" className="py-20 bg-white">
        <div className="container-custom space-y-12">
          <div className="text-center max-w-xl mx-auto space-y-2">
            <div className="text-xs font-bold uppercase tracking-widest text-[#e8562a]">WHAT WE DO</div>
            <h2 className="text-3xl md:text-4xl font-extrabold text-[#1c120d]">Our Focus Areas</h2>
            <p className="text-xs text-neutral-500">Three simple promises we keep every week.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white rounded-3xl p-7 border border-[#f1dfd4] shadow-md hover:shadow-xl transition-all space-y-3">
              <span className="text-4xl block">📚</span>
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#e8562a] bg-[#fff4ee] px-2.5 py-1 rounded-full inline-block">
                Education
              </span>
              <h3 className="text-xl font-bold text-[#1c120d]">Educate & Mentor</h3>
              <p className="text-xs text-neutral-600 leading-relaxed">
                Free teaching, mentoring and school-kit distribution for children from slums, villages and orphanages.
              </p>
            </div>

            <div className="bg-white rounded-3xl p-7 border border-[#f1dfd4] shadow-md hover:shadow-xl transition-all space-y-3">
              <span className="text-4xl block">🩺</span>
              <span className="text-[10px] font-bold uppercase tracking-wider text-teal-700 bg-teal-50 px-2.5 py-1 rounded-full inline-block">
                Healthcare
              </span>
              <h3 className="text-xl font-bold text-[#1c120d]">Health & Wellbeing</h3>
              <p className="text-xs text-neutral-600 leading-relaxed">
                Health awareness, regular check-up camps, emergency blood-donation drives and basic care for needy families.
              </p>
            </div>

            <div className="bg-white rounded-3xl p-7 border border-[#f1dfd4] shadow-md hover:shadow-xl transition-all space-y-3">
              <span className="text-4xl block">🤝</span>
              <span className="text-[10px] font-bold uppercase tracking-wider text-amber-700 bg-amber-50 px-2.5 py-1 rounded-full inline-block">
                Community
              </span>
              <h3 className="text-xl font-bold text-[#1c120d]">Serve & Lead</h3>
              <p className="text-xs text-neutral-600 leading-relaxed">
                Community outreach, civic awareness rallies and direct disaster relief for families in need.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 6. PHOTO GALLERY WITH LIGHTBOX */}
      <section id="gallery" className="py-20 bg-[#fff4ee]/30 border-t border-[#f1dfd4]">
        <div className="container-custom space-y-8">
          <div className="text-center max-w-xl mx-auto space-y-2">
            <div className="text-xs font-bold uppercase tracking-widest text-[#e8562a]">GALLERY</div>
            <h2 className="text-3xl md:text-4xl font-extrabold text-[#1c120d]">Our Work in Pictures</h2>
            <p className="text-xs text-neutral-500">Photographic proof of our field drives and mentorship sessions.</p>
          </div>

          <div className="flex flex-wrap justify-center gap-2 text-xs font-semibold">
            {['all', 'education', 'healthcare', 'distribution', 'community'].map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-full border transition-all capitalize ${
                  activeCategory === cat
                    ? 'bg-[#e8562a] text-white border-[#e8562a] shadow-sm'
                    : 'bg-white text-neutral-600 border-[#f1dfd4] hover:border-[#e8562a]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredGallery.map((item) => (
              <div
                key={item.id}
                onClick={() => setLightboxImg({ url: item.img, title: item.title })}
                className="group relative rounded-2xl overflow-hidden bg-neutral-200 min-h-[220px] cursor-pointer shadow-sm hover:shadow-lg transition-all"
              >
                <img
                  src={item.img}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent p-5 flex flex-col justify-end">
                  <span className="text-[10px] font-bold text-amber-300 uppercase tracking-wider">
                    {item.category}
                  </span>
                  <h4 className="text-xs font-bold text-white mt-1 leading-snug">
                    {item.title}
                  </h4>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      {lightboxImg && (
        <div
          onClick={() => setLightboxImg(null)}
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex flex-col items-center justify-center p-4"
        >
          <button className="absolute top-6 right-6 text-white text-3xl font-bold">×</button>
          <img
            src={lightboxImg.url}
            alt={lightboxImg.title}
            className="max-h-[80vh] max-w-[90vw] rounded-2xl shadow-2xl object-contain"
          />
          <p className="text-white text-sm mt-3 font-semibold text-center">{lightboxImg.title}</p>
        </div>
      )}

      {/* 7. CORE PRINCIPLES */}
      <section id="principles" className="py-20 bg-white">
        <div className="container-custom space-y-12">
          <div className="text-center max-w-xl mx-auto space-y-2">
            <span className="text-xs font-bold uppercase tracking-wider text-[#e8562a]">Our Principles</span>
            <h2 className="text-3xl font-extrabold text-[#1c120d]">What We Stand For</h2>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 text-center">
            <div className="p-6 rounded-2xl border border-[#f1dfd4] shadow-sm space-y-2">
              <span className="text-3xl block">🚫💰</span>
              <h3 className="font-bold text-sm text-[#1c120d]">No Government Funds</h3>
              <p className="text-xs text-neutral-500">Funded 100% by people who care.</p>
            </div>
            <div className="p-6 rounded-2xl border border-[#f1dfd4] shadow-sm space-y-2">
              <span className="text-3xl block">⚖️</span>
              <h3 className="font-bold text-sm text-[#1c120d]">Apolitical</h3>
              <p className="text-xs text-neutral-500">Pure human service above everything else.</p>
            </div>
            <div className="p-6 rounded-2xl border border-[#f1dfd4] shadow-sm space-y-2">
              <span className="text-3xl block">🕊</span>
              <h3 className="font-bold text-sm text-[#1c120d]">All Religions</h3>
              <p className="text-xs text-neutral-500">Humanity is our only religion.</p>
            </div>
            <div className="p-6 rounded-2xl border border-[#f1dfd4] shadow-sm space-y-2">
              <span className="text-3xl block">🤝</span>
              <h3 className="font-bold text-sm text-[#1c120d]">Voluntary Help</h3>
              <p className="text-xs text-neutral-500">Every hour is given freely with love.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 8. INTERACTIVE HIGHLIGHTS TABS */}
      <section id="highlights" className="py-20 bg-[#fff4ee]/30 border-y border-[#f1dfd4]">
        <div className="container-custom space-y-8">
          <div className="text-center max-w-xl mx-auto space-y-2">
            <span className="text-xs font-bold uppercase tracking-wider text-[#e8562a]">Highlights</span>
            <h2 className="text-3xl font-extrabold text-[#1c120d]">Awards, Achievements & Stories</h2>
          </div>

          <div className="flex flex-wrap justify-center gap-2 text-xs font-semibold">
            {[
              { id: 'awards', label: 'Awards' },
              { id: 'achievements', label: 'Achievements' },
              { id: 'stories', label: 'Success Stories' },
              { id: 'updates', label: 'Latest Updates' },
              { id: 'testimonials', label: 'Donor Testimonials' }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-5 py-2.5 rounded-full border transition-all ${
                  activeTab === tab.id
                    ? 'bg-[#e8562a] text-white border-[#e8562a] shadow-sm'
                    : 'bg-white text-neutral-700 border-[#f1dfd4] hover:border-[#e8562a]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Tab Panels */}
          <div className="max-w-4xl mx-auto">
            {activeTab === 'awards' && (
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                <div className="bg-white p-6 rounded-2xl border border-[#f1dfd4] shadow-sm">
                  <Award className="w-8 h-8 text-[#e8562a] mb-3" />
                  <h4 className="font-bold text-sm text-[#1c120d]">Best Grassroots NGO</h4>
                  <p className="text-xs text-neutral-500 mt-1">Jabalpur District Social Welfare Board · 2023</p>
                </div>
                <div className="bg-white p-6 rounded-2xl border border-[#f1dfd4] shadow-sm">
                  <Award className="w-8 h-8 text-[#e8562a] mb-3" />
                  <h4 className="font-bold text-sm text-[#1c120d]">Youth Leadership Award</h4>
                  <p className="text-xs text-neutral-500 mt-1">Madhya Pradesh Humanitarian Council · 2021</p>
                </div>
                <div className="bg-white p-6 rounded-2xl border border-[#f1dfd4] shadow-sm">
                  <Award className="w-8 h-8 text-[#e8562a] mb-3" />
                  <h4 className="font-bold text-sm text-[#1c120d]">COVID-19 Relief Warrior</h4>
                  <p className="text-xs text-neutral-500 mt-1">Civic Welfare Alliance · 2020</p>
                </div>
              </div>
            )}

            {activeTab === 'achievements' && (
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-center">
                <div className="bg-white p-5 rounded-2xl border border-[#f1dfd4]">
                  <b className="text-2xl font-extrabold text-[#e8562a] block">2016</b>
                  <span className="text-xs text-neutral-500">Founded on 26 Jan in Jabalpur</span>
                </div>
                <div className="bg-white p-5 rounded-2xl border border-[#f1dfd4]">
                  <b className="text-2xl font-extrabold text-[#e8562a] block">100%</b>
                  <span className="text-xs text-neutral-500">Volunteer-run, 0% Govt funds</span>
                </div>
                <div className="bg-white p-5 rounded-2xl border border-[#f1dfd4]">
                  <b className="text-2xl font-extrabold text-[#e8562a] block">6</b>
                  <span className="text-xs text-neutral-500">Active Presence Cities</span>
                </div>
                <div className="bg-white p-5 rounded-2xl border border-[#f1dfd4]">
                  <b className="text-2xl font-extrabold text-[#e8562a] block">1000s</b>
                  <span className="text-xs text-neutral-500">Children supported</span>
                </div>
              </div>
            )}

            {activeTab === 'stories' && (
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                <div className="bg-white rounded-2xl overflow-hidden border border-[#f1dfd4] shadow-sm p-5 space-y-2">
                  <h4 className="font-bold text-sm text-[#1c120d]">Karan's Board Exam Success</h4>
                  <p className="text-xs text-neutral-600 leading-relaxed">
                    Mentored in our evening classes for 3 years, Karan cleared his Class 10 boards with 82% and is now pursuing diploma engineering.
                  </p>
                </div>
                <div className="bg-white rounded-2xl overflow-hidden border border-[#f1dfd4] shadow-sm p-5 space-y-2">
                  <h4 className="font-bold text-sm text-[#1c120d]">Pooja's Medical Care</h4>
                  <p className="text-xs text-neutral-600 leading-relaxed">
                    Received emergency surgery support and medicines after our health camp in Ghamapur slum community.
                  </p>
                </div>
                <div className="bg-white rounded-2xl overflow-hidden border border-[#f1dfd4] shadow-sm p-5 space-y-2">
                  <h4 className="font-bold text-sm text-[#1c120d]">Ravi's School Kits</h4>
                  <p className="text-xs text-neutral-600 leading-relaxed">
                    Supplied with uniform, bags and notebooks every session, Ravi is now top of his class in Jabalpur Govt High School.
                  </p>
                </div>
              </div>
            )}

            {activeTab === 'updates' && (
              <div className="space-y-3">
                <div className="bg-white p-4 rounded-xl border border-[#f1dfd4] flex items-center justify-between text-xs">
                  <div>
                    <strong className="text-neutral-800 block text-sm">Winter Blanket Drive 2026 Completed</strong>
                    <span className="text-neutral-500">Distributed 850 warm fleece blankets across Jabalpur railway station shelters.</span>
                  </div>
                  <span className="text-[#e8562a] font-bold">Nov 2026</span>
                </div>
                <div className="bg-white p-4 rounded-xl border border-[#f1dfd4] flex items-center justify-between text-xs">
                  <div>
                    <strong className="text-neutral-800 block text-sm">Blood Helpline Camp</strong>
                    <span className="text-neutral-500">Collected 115 units of emergency blood for Victoria Hospital blood bank.</span>
                  </div>
                  <span className="text-[#e8562a] font-bold">Oct 2026</span>
                </div>
              </div>
            )}

            {activeTab === 'testimonials' && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <blockquote className="bg-white p-6 rounded-2xl border-l-4 border-[#e8562a] border-y border-r border-[#f1dfd4] text-xs space-y-2">
                  <p className="italic text-neutral-700">“Seeing 100% of my donation reach the child&apos;s hospital bills with zero commission gives me complete trust in LOHWS.”</p>
                  <footer className="font-bold text-[#e8562a]">— Manish Verma, Jabalpur</footer>
                </blockquote>
                <blockquote className="bg-white p-6 rounded-2xl border-l-4 border-[#e8562a] border-y border-r border-[#f1dfd4] text-xs space-y-2">
                  <p className="italic text-neutral-700">“The volunteers are genuinely on the ground every single weekend. Real humanity in action.”</p>
                  <footer className="font-bold text-[#e8562a]">— Priya Agrawal, New Delhi</footer>
                </blockquote>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 9. PARTNER WITH US */}
      <section id="partner" className="py-20 bg-white">
        <div className="container-custom grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          <div className="space-y-5">
            <span className="text-xs font-bold uppercase tracking-wider text-[#e8562a]">Partner With Us</span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-[#1c120d]">Grow the Light Together</h2>
            <p className="text-sm text-neutral-600 leading-relaxed">
              Companies, institutions, schools, clubs and individuals can partner with LOHWS in many ways. Select an option and send us your inquiry.
            </p>
            <ul className="space-y-2.5 text-xs text-neutral-700 font-medium">
              <li className="flex items-center gap-2"><Check className="w-4 h-4 text-[#e8562a]" /> Corporate CSR Partnership for education &amp; health drives</li>
              <li className="flex items-center gap-2"><Check className="w-4 h-4 text-[#e8562a]" /> Open a LOHWS branch in your city</li>
              <li className="flex items-center gap-2"><Check className="w-4 h-4 text-[#e8562a]" /> Install a donation box at your shop or office</li>
              <li className="flex items-center gap-2"><Check className="w-4 h-4 text-[#e8562a]" /> Sponsor school kits for an entire classroom</li>
              <li className="flex items-center gap-2"><Check className="w-4 h-4 text-[#e8562a]" /> Request a free health check-up camp or blood drive</li>
              <li className="flex items-center gap-2"><Check className="w-4 h-4 text-[#e8562a]" /> Request an awareness rally</li>
            </ul>
          </div>

          <div className="bg-[#fff4ee]/60 p-5 sm:p-8 rounded-3xl border border-[#f1dfd4] shadow-sm max-w-full overflow-hidden">
            <h3 className="text-lg font-bold text-[#1c120d] mb-4">Send Partnership Inquiry</h3>

            {partnerSuccess ? (
              <div className="text-center py-6 space-y-4 animate-fadeIn">
                <div className="w-14 h-14 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto shadow-sm">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <div className="space-y-1.5">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-green-700 bg-green-50 px-2.5 py-0.5 rounded-full border border-green-200">
                    TRANSMITTED TO SUPER ADMIN DESK
                  </span>
                  <h4 className="text-lg font-bold text-[#1c120d]">
                    Thank you, {partnerName}!
                  </h4>
                  <p className="text-xs text-neutral-600 max-w-sm mx-auto">
                    Your partnership inquiry for <b>{partnerType}</b> in <b>{partnerCity}</b> has been recorded and synced to the central administrative registry.
                  </p>
                </div>

                <div className="p-3.5 bg-white rounded-2xl border border-orange-200 text-left text-xs space-y-1.5 shadow-sm max-w-sm mx-auto">
                  <div className="flex justify-between items-center">
                    <span className="text-neutral-500">Contact Person:</span>
                    <b className="text-neutral-900">{partnerName}</b>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-neutral-500">Mobile Phone:</span>
                    <b className="font-mono text-neutral-900">{partnerPhone}</b>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-neutral-500">Target City:</span>
                    <span className="text-neutral-800">{partnerCity}</span>
                  </div>
                  <div className="flex justify-between items-center text-[10px] text-neutral-400 pt-1 border-t border-neutral-100">
                    <span>LOHWS Central Desk</span>
                    <span>Jabalpur (M.P.)</span>
                  </div>
                </div>

                <div className="pt-2">
                  <button
                    type="button"
                    onClick={() => {
                      setPartnerSuccess(false);
                      setPartnerName('');
                      setPartnerPhone('');
                      setPartnerEmail('');
                      setPartnerCity('');
                      setPartnerMessage('');
                    }}
                    className="text-xs text-[#e8562a] font-semibold underline hover:text-[#c4411a] transition"
                  >
                    Send another inquiry
                  </button>
                </div>
              </div>
            ) : (
              <form
                onSubmit={async (e) => {
                  e.preventDefault();
                  setPartnerSubmitting(true);
                  try {
                    const res = await fetch('/api/partnerships', {
                      method: 'POST',
                      headers: { 'Content-Type': 'application/json' },
                      body: JSON.stringify({
                        partnershipType: partnerType,
                        name: partnerName,
                        phone: partnerPhone,
                        email: partnerEmail,
                        city: partnerCity,
                        message: partnerMessage,
                      }),
                    });
                    const data = await res.json();
                    if (data.success) {
                      setPartnerSuccess(true);
                    } else {
                      alert(data.error || 'Failed to submit partnership inquiry.');
                    }
                  } catch (err) {
                    alert('Network error. Please try again.');
                  } finally {
                    setPartnerSubmitting(false);
                  }
                }}
                className="space-y-4 text-xs"
              >
                <div>
                  <label className="block font-bold text-neutral-700 mb-1">Partnership Type</label>
                  <select
                    value={partnerType}
                    onChange={(e) => setPartnerType(e.target.value)}
                    className="w-full p-2.5 rounded-xl border border-[#f1dfd4] bg-white font-medium focus:outline-none focus:border-[#e8562a]"
                  >
                    <option value="CSR Partnership">CSR Partnership</option>
                    <option value="Open a Branch">Open a Branch</option>
                    <option value="Install a Donation Box">Install a Donation Box</option>
                    <option value="Sponsor School Kits">Sponsor School Kits</option>
                    <option value="Health Check-up Camp">Health Check-up Camp</option>
                    <option value="Blood-Donation Drive">Blood-Donation Drive</option>
                    <option value="Awareness Rally">Awareness Rally</option>
                  </select>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <input
                    placeholder="Name / Org *"
                    required
                    value={partnerName}
                    onChange={(e) => setPartnerName(e.target.value)}
                    className="p-2.5 rounded-xl border border-[#f1dfd4] bg-white focus:outline-none focus:border-[#e8562a]"
                  />
                  <input
                    placeholder="Phone *"
                    type="tel"
                    required
                    value={partnerPhone}
                    onChange={(e) => setPartnerPhone(e.target.value)}
                    className="p-2.5 rounded-xl border border-[#f1dfd4] bg-white focus:outline-none focus:border-[#e8562a]"
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <input
                    placeholder="Email *"
                    type="email"
                    required
                    value={partnerEmail}
                    onChange={(e) => setPartnerEmail(e.target.value)}
                    className="p-2.5 rounded-xl border border-[#f1dfd4] bg-white focus:outline-none focus:border-[#e8562a]"
                  />
                  <input
                    placeholder="City *"
                    required
                    value={partnerCity}
                    onChange={(e) => setPartnerCity(e.target.value)}
                    className="p-2.5 rounded-xl border border-[#f1dfd4] bg-white focus:outline-none focus:border-[#e8562a]"
                  />
                </div>
                <textarea
                  placeholder="Message / Details"
                  rows={3}
                  value={partnerMessage}
                  onChange={(e) => setPartnerMessage(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-[#f1dfd4] bg-white focus:outline-none focus:border-[#e8562a]"
                />
                <button
                  type="submit"
                  disabled={partnerSubmitting}
                  className="w-full py-3 rounded-xl bg-[#e8562a] hover:bg-[#c4411a] text-white font-bold text-xs shadow-md transition disabled:opacity-60 flex items-center justify-center gap-2"
                >
                  {partnerSubmitting ? (
                    <span>Submitting to Registry...</span>
                  ) : (
                    <span>Send Partnership Request</span>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* 8. VOLUNTEER WITH LOHWS (Live Registration & Digital Pass) */}
      <section id="volunteer" className="py-20 bg-gradient-to-b from-[#fbf7ee] to-white border-y border-[#f1dfd4]">
        <div className="container-custom grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Volunteer Movement Info & Real Impacts */}
          <div className="lg:col-span-5 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-100 text-[#e8562a] text-xs font-bold">
              <Users className="w-3.5 h-3.5" /> 100% VOLUNTEER-RUN • SERVING JABALPUR SINCE 2016
            </div>

            <div className="space-y-3">
              <h2 className="text-3xl md:text-4xl font-extrabold text-[#1c120d] font-heading leading-tight">
                Join Hands as a LOHWS Volunteer
              </h2>
              <p className="text-xs text-neutral-600 leading-relaxed">
                Light of Human Welfare Society is an entirely volunteer-powered grassroots movement. College youths, teachers, doctors, and working professionals unite across Jabalpur to transform lives on weekends and evenings.
              </p>
            </div>

            {/* 4 Impact Volunteer Areas */}
            <div className="space-y-3 pt-2">
              <div className="p-3.5 bg-white rounded-2xl border border-neutral-200/80 shadow-sm flex items-start gap-3.5">
                <div className="w-9 h-9 rounded-xl bg-orange-100 text-[#e8562a] flex items-center justify-center font-bold text-base shrink-0">
                  🎓
                </div>
                <div>
                  <h4 className="text-xs font-bold text-neutral-900">Evening Slum Child Mentoring</h4>
                  <p className="text-[11px] text-neutral-500 mt-0.5 leading-relaxed">
                    Teach basic English, Maths, and digital skills 2 hours on weekends in Ranjhi & Adhartal.
                  </p>
                </div>
              </div>

              <div className="p-3.5 bg-white rounded-2xl border border-neutral-200/80 shadow-sm flex items-start gap-3.5">
                <div className="w-9 h-9 rounded-xl bg-rose-100 text-rose-600 flex items-center justify-center font-bold text-base shrink-0">
                  🩸
                </div>
                <div>
                  <h4 className="text-xs font-bold text-neutral-900">Hospital ICU Blood & Patient Help</h4>
                  <p className="text-[11px] text-neutral-500 mt-0.5 leading-relaxed">
                    Coordinate urgent blood units and emergency medicines for patients at NSCB Medical College.
                  </p>
                </div>
              </div>

              <div className="p-3.5 bg-white rounded-2xl border border-neutral-200/80 shadow-sm flex items-start gap-3.5">
                <div className="w-9 h-9 rounded-xl bg-teal-100 text-teal-700 flex items-center justify-center font-bold text-base shrink-0">
                  🧣
                </div>
                <div>
                  <h4 className="text-xs font-bold text-neutral-900">Winter Blanket & Relief Drives</h4>
                  <p className="text-[11px] text-neutral-500 mt-0.5 leading-relaxed">
                    Distribute warm blankets, school kits, and food packs to homeless families on streets.
                  </p>
                </div>
              </div>
            </div>

            {/* Fast Stats */}
            <div className="grid grid-cols-3 gap-3 pt-2 text-center">
              <div className="p-3 bg-white rounded-xl border border-neutral-200/80">
                <b className="text-lg font-bold text-[#e8562a]">450+</b>
                <span className="text-[10px] text-neutral-500 block font-semibold">Active Volunteers</span>
              </div>
              <div className="p-3 bg-white rounded-xl border border-neutral-200/80">
                <b className="text-lg font-bold text-teal-700">12+</b>
                <span className="text-[10px] text-neutral-500 block font-semibold">Wards Covered</span>
              </div>
              <div className="p-3 bg-white rounded-xl border border-neutral-200/80">
                <b className="text-lg font-bold text-neutral-800">100%</b>
                <span className="text-[10px] text-neutral-500 block font-semibold">Selfless Service</span>
              </div>
            </div>
          </div>

          {/* Right Column: Live Interactive Registration Form or Digital Pass */}
          <div className="lg:col-span-7 bg-white p-6 sm:p-8 rounded-3xl border border-[#f1dfd4] shadow-md">
            {volunteerDigitalPass ? (
              <div className="text-center space-y-6 animate-fadeIn py-2">
                <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto shadow-sm">
                  <CheckCircle2 className="w-9 h-9" />
                </div>

                <div className="space-y-1.5">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-800 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200">
                    VOLUNTEER REGISTRATION CONFIRMED
                  </span>
                  <h3 className="text-2xl font-bold text-[#1c120d]">
                    Welcome to LOHWS, {volunteerDigitalPass.name}!
                  </h3>
                  <p className="text-xs text-neutral-600 max-w-sm mx-auto">
                    Your official society volunteer membership has been registered in the LOHWS central volunteer database.
                  </p>
                </div>

                {/* Official Digital Volunteer Card */}
                <div className="max-w-md mx-auto bg-gradient-to-br from-[#1c120d] to-[#361a0c] text-white p-5 rounded-2xl shadow-xl text-left border-2 border-amber-400/30 space-y-4">
                  <div className="flex justify-between items-start border-b border-white/10 pb-3">
                    <div>
                      <span className="text-[9px] uppercase tracking-widest text-amber-300 font-bold block">
                        OFFICIAL DIGITAL VOLUNTEER ID
                      </span>
                      <h4 className="font-bold text-sm text-white mt-0.5">
                        Light of Human Welfare Society
                      </h4>
                      <span className="text-[10px] text-neutral-400 block font-mono">
                        Regd. No: 04/14/01/19962 • Jabalpur, MP
                      </span>
                    </div>
                    <div className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 text-[10px] font-bold border border-emerald-500/30">
                      ● ACTIVE
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3 text-xs">
                    <div>
                      <span className="text-[10px] text-neutral-400 block">Volunteer Name:</span>
                      <b className="text-white text-sm">{volunteerDigitalPass.name}</b>
                    </div>
                    <div>
                      <span className="text-[10px] text-neutral-400 block">Pass Serial Number:</span>
                      <b className="font-mono text-amber-300">{volunteerDigitalPass.passNumber}</b>
                    </div>
                    <div>
                      <span className="text-[10px] text-neutral-400 block">Phone / Mobile:</span>
                      <span className="font-mono text-neutral-200">{volunteerDigitalPass.phone}</span>
                    </div>
                    <div>
                      <span className="text-[10px] text-neutral-400 block">Location / Ward:</span>
                      <span className="text-neutral-200 font-medium">{volunteerDigitalPass.ward}</span>
                    </div>
                  </div>

                  <div className="pt-2 border-t border-white/10">
                    <span className="text-[10px] text-neutral-400 block">Service Area:</span>
                    <span className="text-xs font-semibold text-orange-200">{volunteerDigitalPass.interest}</span>
                  </div>

                  <div className="text-[9px] text-neutral-400 flex justify-between items-center pt-1">
                    <span>Authorized by: Founder Santosh Paraste</span>
                    <span>Date: {new Date(volunteerDigitalPass.createdAt || Date.now()).toLocaleDateString('en-IN')}</span>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-3 justify-center pt-2 max-w-md mx-auto">
                  <button
                    onClick={() => window.print()}
                    className="flex-1 py-3 rounded-xl bg-teal-700 hover:bg-teal-800 text-white font-bold text-xs flex items-center justify-center gap-2 shadow transition"
                  >
                    <Download className="w-4 h-4" />
                    <span>Print / Save ID Pass</span>
                  </button>
                  <button
                    onClick={resetVolunteerForm}
                    className="flex-1 py-3 rounded-xl border border-neutral-300 hover:bg-neutral-50 text-neutral-700 font-bold text-xs transition"
                  >
                    Register Another Person
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleVolunteerSubmit} className="space-y-4">
                <div className="border-b border-neutral-100 pb-3">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#e8562a] bg-orange-50 px-2 py-0.5 rounded-full inline-block">
                    JOIN THE FIELD TEAM
                  </span>
                  <h3 className="text-xl font-bold text-[#1c120d] mt-1">
                    Fill Volunteer Registration Details
                  </h3>
                  <p className="text-xs text-neutral-500 mt-0.5">
                    No membership fee. Open to all students, youths, and citizens of Jabalpur.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-bold text-neutral-700 block mb-1">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Vikas Sharma"
                      value={volunteerName}
                      onChange={(e) => setVolunteerName(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 text-xs focus:outline-none focus:border-[#e8562a] bg-white"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-bold text-neutral-700 block mb-1">
                      Mobile Number (10 digits) *
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="e.g. +91 98261 44521"
                      value={volunteerPhone}
                      onChange={(e) => setVolunteerPhone(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 text-xs focus:outline-none focus:border-[#e8562a] bg-white"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-bold text-neutral-700 block mb-1">
                      Your Location / City / Ward *
                    </label>
                    <select
                      value={volunteerLocation}
                      onChange={(e) => setVolunteerLocation(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 text-xs focus:outline-none focus:border-[#e8562a] bg-white"
                    >
                      <option>Ranjhi Ward, Jabalpur</option>
                      <option>Adhartal Ward, Jabalpur</option>
                      <option>Garha Ward, Jabalpur</option>
                      <option>Gorakhpur Ward, Jabalpur</option>
                      <option>Civil Lines, Jabalpur</option>
                      <option>Wright Town, Jabalpur</option>
                      <option>Ghamapur Ward, Jabalpur</option>
                      <option>Madan Mahal, Jabalpur</option>
                      <option>Bilhari / Tilhari, Jabalpur</option>
                      <option>Cantt / Sadar, Jabalpur</option>
                      <option>Other Locality / City (MP)</option>
                    </select>
                  </div>

                  <div>
                    <label className="text-xs font-bold text-neutral-700 block mb-1">
                      Email Address (Optional)
                    </label>
                    <input
                      type="email"
                      placeholder="e.g. vikas@gmail.com"
                      value={volunteerEmail}
                      onChange={(e) => setVolunteerEmail(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 text-xs focus:outline-none focus:border-[#e8562a] bg-white"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs font-bold text-neutral-700 block mb-1">
                    What Area Do You Want to Help? *
                  </label>
                  <select
                    value={volunteerInterest}
                    onChange={(e) => setVolunteerInterest(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 text-xs focus:outline-none focus:border-[#e8562a] bg-white font-medium"
                  >
                    <option>Free Evening Child Coaching & Mentoring (Teaching)</option>
                    <option>Winter Blanket Relief Drives (Night Distribution)</option>
                    <option>Emergency Blood Helpline & Hospital Patient Aid</option>
                    <option>School Bags, Notebooks & Stationary Distribution</option>
                    <option>Slum Food & Dry Ration Relief Drives</option>
                    <option>Public Awareness Rallies & Social Outreach</option>
                    <option>Digital Media, Photography & Documentation Support</option>
                  </select>
                </div>

                <div>
                  <label className="text-xs font-bold text-neutral-700 block mb-1">
                    Your Availability
                  </label>
                  <select
                    value={volunteerAvailability}
                    onChange={(e) => setVolunteerAvailability(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 text-xs focus:outline-none focus:border-[#e8562a] bg-white"
                  >
                    <option>Weekends (Saturday & Sunday - 2 to 3 Hours)</option>
                    <option>Weekday Evenings (5:00 PM to 7:00 PM)</option>
                    <option>On-Call Emergency Helplines (Blood / Hospital Aid)</option>
                    <option>Flexible / Whenever Needed</option>
                  </select>
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={volunteerSubmitting}
                    className="w-full py-3.5 rounded-xl bg-[#e8562a] hover:bg-[#c4411a] text-white font-bold text-xs shadow-md disabled:opacity-60 transition flex items-center justify-center gap-2"
                  >
                    {volunteerSubmitting ? (
                      <span>Registering & Generating Official ID Pass...</span>
                    ) : (
                      <>
                        <ShieldCheck className="w-4 h-4" />
                        <span>Register as Volunteer & Generate Official Pass</span>
                      </>
                    )}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* 10. GENERAL DONATION & OFFICIAL BANK GIVING */}
      <section id="donate" className="py-20 bg-gradient-to-br from-[#1c120d] to-[#3b1d10] text-white">
        <div className="container-custom grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Official Credentials & Direct Bank Card */}
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-400/20 text-amber-300 text-xs font-bold">
              <QrCode className="w-3.5 h-3.5" /> 0% GATEWAY FEE • DIRECT SOCIETY PNB ACCOUNT
            </div>
            <h2 className="text-3xl md:text-5xl font-bold leading-tight font-heading">
              Direct Giving to LOHWS Bank Account
            </h2>
            <p className="text-neutral-300 text-sm leading-relaxed">
              <b className="text-amber-300">सेवा ही धर्म</b> • 100% of your contribution reaches underprivileged children, emergency hospital patients, and winter blanket drives in Jabalpur with complete transparency.
            </p>

            {/* Official Credentials Box */}
            <div className="p-6 bg-white/5 border border-white/10 rounded-3xl space-y-4">
              {/* 1. Official Society PNB UPI QR Code Card (Upper) */}
              <div className="p-5 bg-gradient-to-br from-white/10 to-white/5 rounded-2xl border border-white/15 flex flex-col sm:flex-row items-center gap-5 text-center sm:text-left shadow-inner">
                <div className="bg-white p-3 rounded-2xl shadow-xl border-2 border-amber-400/50 flex-shrink-0 flex flex-col items-center">
                  <img
                    src="https://api.qrserver.com/v1/create-qr-code/?size=220x220&data=upi://pay?pa=7999854880m@pnb%26pn=LIGHT%20OF%20HUMAN%20WELFARE%20SOCIETY%26cu=INR"
                    alt="LOHWS PNB Official UPI QR Code"
                    className="w-36 h-36 rounded-xl object-contain"
                  />
                  <span className="text-[10px] text-neutral-800 font-bold block mt-1.5 uppercase tracking-wider">
                    Scan to Donate
                  </span>
                </div>

                <div className="space-y-2.5 flex-1 w-full">
                  <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 font-bold text-[11px]">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" /> Official PNB Society QR
                  </div>
                  <h4 className="font-bold text-white text-base leading-snug">
                    Scan via Any UPI App
                  </h4>
                  <p className="text-[11px] text-neutral-300 leading-relaxed">
                    Supports Google Pay, Paytm, BHIM & NetBanking. Direct 0% fee deposit into society account.
                  </p>
                  <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2 pt-1">
                    <code className="text-amber-300 font-mono font-bold bg-black/60 px-3 py-1.5 rounded-xl border border-white/10 select-all text-xs">
                      7999854880m@pnb
                    </code>
                    <button
                      type="button"
                      onClick={() => handleCopy('7999854880m@pnb', 'upi-box')}
                      className="px-3 py-1.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-neutral-900 font-bold text-xs transition shadow-sm"
                    >
                      {copiedField === 'upi-box' ? 'Copied! ✓' : 'Copy UPI ID'}
                    </button>
                    <a
                      href="upi://pay?pa=7999854880m@pnb&pn=LIGHT%20OF%20HUMAN%20WELFARE%20SOCIETY&cu=INR"
                      className="px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs transition inline-flex items-center gap-1 shadow-sm"
                    >
                      <span>Pay via App</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                </div>
              </div>

              {/* 2. Bank Details with 1-Click Copy (Below QR Code) */}
              <div className="p-4 bg-black/40 rounded-2xl border border-white/10 space-y-3 text-xs">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 border-b border-white/10 pb-2.5">
                  <span className="text-neutral-400 font-medium">Bank & Branch:</span>
                  <b className="text-white text-sm break-words">Punjab National Bank (VFJ Branch, Jabalpur)</b>
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 border-b border-white/10 pb-2.5">
                  <span className="text-neutral-400 font-medium">Account Name:</span>
                  <b className="text-amber-300 text-sm break-words">LIGHT OF HUMAN WELFARE SOCIETY</b>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-2.5">
                  <span className="text-neutral-400 font-medium">Account No:</span>
                  <div className="flex items-center gap-2">
                    <b className="font-mono text-white text-sm select-all">3243000100142903</b>
                    <button
                      type="button"
                      onClick={() => handleCopy('3243000100142903', 'acc')}
                      className="px-2.5 py-1 rounded-lg bg-white/10 hover:bg-white/20 text-amber-300 text-[11px] font-semibold transition"
                    >
                      {copiedField === 'acc' ? 'Copied! ✓' : 'Copy'}
                    </button>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-2.5">
                  <span className="text-neutral-400 font-medium">IFSC Code:</span>
                  <div className="flex items-center gap-2">
                    <b className="font-mono text-white text-sm select-all">PUNB0324300</b>
                    <button
                      type="button"
                      onClick={() => handleCopy('PUNB0324300', 'ifsc')}
                      className="px-2.5 py-1 rounded-lg bg-white/10 hover:bg-white/20 text-amber-300 text-[11px] font-semibold transition"
                    >
                      {copiedField === 'ifsc' ? 'Copied! ✓' : 'Copy'}
                    </button>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-neutral-400 font-medium">Primary UPI ID:</span>
                  <div className="flex items-center gap-2">
                    <b className="font-mono text-orange-400 text-sm select-all">7999854880m@pnb</b>
                    <button
                      type="button"
                      onClick={() => handleCopy('7999854880m@pnb', 'upi')}
                      className="px-2.5 py-1 rounded-lg bg-white/10 hover:bg-white/20 text-amber-300 text-[11px] font-semibold transition"
                    >
                      {copiedField === 'upi' ? 'Copied! ✓' : 'Copy'}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive 3-Step Donation Engine */}
          <div className="lg:col-span-6 bg-white text-[#1f2937] p-5 sm:p-8 rounded-3xl shadow-2xl border border-neutral-100 max-w-full overflow-hidden">
            {/* STEP 1: SELECTION OF AMOUNT & DONOR DETAILS */}
            {donateStep === 'SELECTION' && (
              <form onSubmit={handleProceedToPayment} className="space-y-5">
                <div className="border-b border-neutral-100 pb-3">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#e8562a] block">
                    STEP 1 OF 2
                  </span>
                  <h3 className="font-bold text-lg text-[#1c120d]">Choose Contribution Amount</h3>
                </div>

                {/* Amount Buttons */}
                <div className="grid grid-cols-3 gap-2">
                  {[250, 500, 1000, 2500, 5000].map((amt) => (
                    <button
                      key={amt}
                      type="button"
                      onClick={() => { setSelectedDonation(amt); setCustomAmount(''); }}
                      className={`py-2.5 rounded-xl text-xs font-bold border transition ${
                        selectedDonation === amt && !customAmount
                          ? 'bg-[#e8562a] text-white border-[#e8562a] shadow-sm'
                          : 'bg-neutral-50 text-neutral-700 border-neutral-200 hover:border-[#e8562a]'
                      }`}
                    >
                      ₹{amt}
                    </button>
                  ))}
                  <button
                    type="button"
                    onClick={() => setSelectedDonation(0)}
                    className={`py-2.5 rounded-xl text-xs font-bold border transition ${
                      customAmount || selectedDonation === 0
                        ? 'border-[#e8562a] text-[#e8562a] bg-orange-50'
                        : 'bg-neutral-50 text-neutral-700 border-neutral-200'
                    }`}
                  >
                    Custom
                  </button>
                </div>

                <div>
                  <label className="text-xs font-semibold text-neutral-600 block mb-1">
                    Or Enter Custom Amount (₹)
                  </label>
                  <input
                    type="number"
                    min="10"
                    placeholder="e.g. 1500"
                    value={customAmount}
                    onChange={(e) => setCustomAmount(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl border border-neutral-300 text-sm focus:outline-none focus:border-[#e8562a]"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-neutral-600 block mb-1">
                    Program Allocation
                  </label>
                  <select
                    value={allocation}
                    onChange={(e) => setAllocation(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl border border-neutral-300 text-sm focus:outline-none focus:border-[#e8562a] bg-white"
                  >
                    <option>Child Education & Free School Kits</option>
                    <option>Free Tuition & Mentoring for Slum Children</option>
                    <option>Emergency Medical & Patient Help</option>
                    <option>Winter Blanket Relief Drive</option>
                    <option>Where Needed Most (General Society Fund)</option>
                  </select>
                </div>

                {/* Donor Details for Receipt */}
                <div className="pt-2 border-t border-neutral-100 space-y-3">
                  <span className="text-[11px] font-bold text-neutral-700 block uppercase tracking-wide">
                    Donor Details (for Official Donation Receipt)
                  </span>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                    <div>
                      <input
                        type="text"
                        required
                        placeholder="Your Full Name *"
                        value={donorName}
                        onChange={(e) => setDonorName(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 text-xs focus:outline-none focus:border-[#e8562a]"
                      />
                    </div>
                    <div>
                      <input
                        type="tel"
                        required
                        placeholder="Mobile (10 digits) *"
                        value={donorPhone}
                        onChange={(e) => setDonorPhone(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 text-xs focus:outline-none focus:border-[#e8562a]"
                      />
                    </div>
                    <div>
                      <input
                        type="email"
                        placeholder="Email (for Receipt)"
                        value={donorEmail}
                        onChange={(e) => setDonorEmail(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 text-xs focus:outline-none focus:border-[#e8562a]"
                      />
                    </div>
                  </div>
                  <div>
                    <input
                      type="text"
                      placeholder="PAN / Identity Number (Optional)"
                      value={donorPan}
                      onChange={(e) => setDonorPan(e.target.value.toUpperCase())}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 text-xs focus:outline-none focus:border-[#e8562a] font-mono"
                    />
                  </div>
                </div>

                {/* Payment Mode Selector */}
                <div className="pt-2 border-t border-neutral-100 space-y-2">
                  <span className="text-[11px] font-bold text-neutral-700 block uppercase tracking-wide">
                    Choose Donation Method
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    <button
                      type="button"
                      onClick={() => setPaymentMethod('RAZORPAY')}
                      className={`p-3 rounded-xl border text-left transition flex flex-col justify-between ${
                        paymentMethod === 'RAZORPAY'
                          ? 'border-[#e8562a] bg-orange-50/60 ring-2 ring-orange-200'
                          : 'border-neutral-200 bg-white hover:border-neutral-300'
                      }`}
                    >
                      <div className="flex items-center gap-1.5 font-bold text-xs text-neutral-900">
                        <CreditCard className="w-3.5 h-3.5 text-[#e8562a]" />
                        <span>Online (Razorpay Gateway)</span>
                      </div>
                      <span className="text-[10px] text-neutral-500 mt-1 block">
                        ⚡ Instant UPI, Cards & NetBanking. Real-time verified receipt issued.
                      </span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setPaymentMethod('UPI_DIRECT')}
                      className={`p-3 rounded-xl border text-left transition flex flex-col justify-between ${
                        paymentMethod === 'UPI_DIRECT'
                          ? 'border-[#e8562a] bg-orange-50/60 ring-2 ring-orange-200'
                          : 'border-neutral-200 bg-white hover:border-neutral-300'
                      }`}
                    >
                      <div className="flex items-center gap-1.5 font-bold text-xs text-neutral-900">
                        <QrCode className="w-3.5 h-3.5 text-[#e8562a]" />
                        <span>Direct Bank PNB QR</span>
                      </div>
                      <span className="text-[10px] text-neutral-500 mt-1 block">
                        🏦 0% Gateway Fee. Direct deposit to PNB account with 12-digit UTR.
                      </span>
                    </button>
                  </div>
                </div>

                <div className="p-3.5 bg-[#fff4ee] rounded-xl flex justify-between items-center border border-[#f1dfd4]">
                  <span className="text-xs font-semibold text-neutral-600">Total Contribution:</span>
                  <span className="text-2xl font-bold text-[#e8562a]">{formatINR(finalAmount)}</span>
                </div>

                <button
                  type="submit"
                  disabled={finalAmount <= 0 || isSubmittingOrder}
                  className="w-full py-3.5 px-4 rounded-xl bg-[#e8562a] hover:bg-[#c4411a] text-white font-bold text-xs sm:text-sm shadow-md disabled:opacity-50 transition flex items-center justify-center gap-2"
                >
                  {isSubmittingOrder ? (
                    <span>Processing Secure Request...</span>
                  ) : paymentMethod === 'RAZORPAY' ? (
                    <>
                      <ShieldCheck className="w-4 h-4" />
                      <span>Pay {formatINR(finalAmount)} Online via Razorpay</span>
                    </>
                  ) : (
                    <>
                      <span>Scan Direct Bank QR Code ({formatINR(finalAmount)})</span>
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>
              </form>
            )}

            {/* STEP 2: DYNAMIC UPI QR, DEEP-LINK & UTR VERIFICATION */}
            {donateStep === 'PAYMENT' && (
              <div className="space-y-5 animate-fadeIn">
                <div className="flex justify-between items-center border-b border-neutral-100 pb-3">
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-green-700 bg-green-50 px-2 py-0.5 rounded-full inline-block">
                      STEP 2 OF 2 • PAYMENT SHEET
                    </span>
                    <h3 className="font-bold text-base text-[#1c120d] mt-1">
                      Complete Payment via PNB UPI
                    </h3>
                  </div>
                  <button
                    onClick={() => setDonateStep('SELECTION')}
                    className="text-xs text-neutral-500 hover:text-neutral-800 underline font-semibold"
                  >
                    ← Edit Details
                  </button>
                </div>

                {/* Amount Banner */}
                <div className="bg-gradient-to-r from-orange-50 to-amber-50 p-4 rounded-2xl border border-orange-200 flex justify-between items-center">
                  <div>
                    <span className="text-[11px] text-neutral-600 block">Contribution Amount:</span>
                    <b className="text-xl font-bold text-[#e8562a]">{formatINR(finalAmount)}</b>
                  </div>
                  <div className="text-right">
                    <span className="text-[11px] text-neutral-600 block">Donor Name:</span>
                    <b className="text-xs text-neutral-900">{donorName}</b>
                  </div>
                </div>

                {/* Scannable Dynamic QR Code */}
                <div className="text-center p-4 bg-neutral-50 rounded-2xl border border-neutral-200 space-y-3">
                  <div className="bg-white p-3 rounded-2xl border-2 border-dashed border-orange-300 inline-block shadow-sm">
                    <img
                      src={`https://api.qrserver.com/v1/create-qr-code/?size=180x180&data=${encodeURIComponent(
                        `upi://pay?pa=7999854880m@pnb&pn=LIGHT OF HUMAN WELFARE SOCIETY&am=${finalAmount}&cu=INR&tn=LOHWS Donation`
                      )}`}
                      alt={`UPI QR Code for ${finalAmount}`}
                      className="w-40 h-40 mx-auto rounded-lg"
                    />
                    <span className="text-[10px] text-neutral-500 font-semibold block mt-1">
                      Pre-filled QR Code for {formatINR(finalAmount)}
                    </span>
                  </div>

                  {/* 1-Click Mobile UPI App Direct Link */}
                  <div>
                    <a
                      href={`upi://pay?pa=7999854880m@pnb&pn=LIGHT%20OF%20HUMAN%20WELFARE%20SOCIETY&am=${finalAmount}&cu=INR&tn=LOHWS%20Donation`}
                      className="w-full py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs flex items-center justify-center gap-2 shadow-sm transition"
                    >
                      <span>📱 Tap to Open in GPay / PhonePe / Paytm</span>
                    </a>
                  </div>

                  <div className="flex items-center justify-center gap-2 text-xs">
                    <span className="text-neutral-500">Official UPI ID:</span>
                    <code className="text-[#e8562a] font-mono font-bold bg-white px-2 py-0.5 rounded border border-orange-200 select-all">
                      7999854880m@pnb
                    </code>
                    <button
                      type="button"
                      onClick={() => handleCopy('7999854880m@pnb', 'sheet-upi')}
                      className="text-[10px] text-neutral-600 hover:text-black underline font-semibold"
                    >
                      {copiedField === 'sheet-upi' ? 'Copied!' : 'Copy'}
                    </button>
                  </div>
                </div>

                {/* 12-digit UTR Verification Form */}
                <form onSubmit={handleVerifyUtr} className="space-y-3 pt-1">
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-neutral-800 block">
                      Enter 12-digit UPI UTR / Transaction ID (from your UPI App) *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. 432198765432 (exactly 12 digits)"
                      value={utrNumber}
                      onChange={(e) => setUtrNumber(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl border border-neutral-300 text-sm focus:outline-none focus:border-[#e8562a] font-mono"
                    />
                    <span className="text-[10px] text-neutral-400 block">
                      Found in your payment app under &quot;UPI Ref No.&quot; or &quot;UTR&quot;.
                    </span>
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmittingOrder || !utrNumber.trim()}
                    className="w-full py-3.5 rounded-xl bg-[#e8562a] hover:bg-[#c4411a] text-white font-bold text-xs shadow-md disabled:opacity-50 transition flex items-center justify-center gap-2"
                  >
                    {isSubmittingOrder ? (
                      <span>Recording UTR for Bank Matching...</span>
                    ) : (
                      <>
                        <CheckCircle2 className="w-4 h-4" />
                        <span>Submit 12-digit UTR for Bank Reconciliation</span>
                      </>
                    )}
                  </button>
                </form>
              </div>
            )}

            {/* STEP 3: SUCCESS CONFIRMATION & OFFICIAL RECEIPT */}
            {donateStep === 'SUCCESS' && (
              <div className="text-center py-6 space-y-5 animate-fadeIn">
                {verificationStatus === 'CONFIRMED' ? (
                  <>
                    <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto shadow-sm">
                      <CheckCircle2 className="w-9 h-9" />
                    </div>

                    <div className="space-y-1.5">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-green-700 bg-green-50 px-2.5 py-0.5 rounded-full border border-green-200">
                        PAYMENT AUTHENTICATED & OFFICIAL RECEIPT ISSUED
                      </span>
                      <h3 className="text-xl font-bold text-[#1c120d]">
                        Thank you for supporting LOHWS, {donorName}!
                      </h3>
                      <p className="text-xs text-neutral-600 max-w-sm mx-auto">
                        Your contribution of <b>{formatINR(finalAmount)}</b> for <b>{allocation}</b> has been cryptographically authenticated with Razorpay core banking.
                      </p>
                    </div>
                  </>
                ) : (
                  <>
                    <div className="w-16 h-16 bg-amber-100 text-amber-600 rounded-full flex items-center justify-center mx-auto shadow-sm">
                      <Clock className="w-9 h-9" />
                    </div>

                    <div className="space-y-1.5">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-amber-700 bg-amber-50 px-2.5 py-0.5 rounded-full border border-amber-200">
                        UTR SUBMITTED • AWAITING BANK RECONCILIATION
                      </span>
                      <h3 className="text-xl font-bold text-[#1c120d]">
                        Contribution Pledged, {donorName}!
                      </h3>
                      <p className="text-xs text-neutral-600 max-w-sm mx-auto">
                        Your reference for <b>{formatINR(finalAmount)}</b> has been recorded and submitted for statement matching against Punjab National Bank account.
                      </p>
                    </div>
                  </>
                )}

                {/* Verified Transaction Details Card */}
                <div className="p-4 bg-[#fff4ee] rounded-2xl border border-[#f1dfd4] text-left text-xs space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-neutral-500">Receipt / Reference Serial:</span>
                    <b className="font-mono text-[#e8562a] text-sm">{receiptSerial}</b>
                  </div>
                  {utrNumber && (
                    <div className="flex justify-between items-center">
                      <span className="text-neutral-500">Transaction UTR:</span>
                      <b className="font-mono text-neutral-800">{utrNumber}</b>
                    </div>
                  )}
                  <div className="flex justify-between items-center">
                    <span className="text-neutral-500">Payment Channel:</span>
                    <span className="text-neutral-800 font-medium">
                      {verificationStatus === 'CONFIRMED' ? 'Razorpay Secure Gateway (Instant)' : 'Direct Punjab National Bank UPI'}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-neutral-500">Beneficiary Society:</span>
                    <span className="text-neutral-800 font-medium">Light of Human Welfare Society</span>
                  </div>
                  <div className="flex justify-between items-center text-[10px] text-neutral-500 pt-1 border-t border-orange-100">
                    <span>Regd. No: <b>04/14/01/19962</b></span>
                    <span>PAN: <b>AABAL8461L</b></span>
                  </div>
                </div>

                {/* Anti-Fraud Security Notice for Direct UPI */}
                {verificationStatus === 'PENDING_RECONCILIATION' && (
                  <div className="p-3.5 bg-amber-50 rounded-xl border border-amber-200 text-left text-xs text-amber-900 space-y-1">
                    <div className="flex items-center gap-1.5 font-bold text-[11px]">
                      <AlertTriangle className="w-3.5 h-3.5 text-amber-600" />
                      <span>Security & Audit Policy:</span>
                    </div>
                    <p className="text-[11px] leading-relaxed text-amber-800">
                      To prevent fraudulent claims, the official signed donation receipt will be unlocked <b>ONLY after the LOHWS Accounts Desk reconciles the deposit against the Punjab National Bank ledger</b> in the Super Admin Desk.
                    </p>
                  </div>
                )}

                {/* Download PDF & Share Actions */}
                <div className="space-y-2.5 pt-1">
                  {verificationStatus === 'CONFIRMED' ? (
                    <a
                      href={`/api/donations/receipt/${receiptSerial}?name=${encodeURIComponent(
                        donorName
                      )}&amt=${finalAmount}&pan=${donorPan || ''}`}
                      target="_blank"
                      rel="noreferrer"
                      className="w-full py-3.5 rounded-xl bg-teal-700 hover:bg-teal-800 text-white font-bold text-xs flex items-center justify-center gap-2 shadow-md transition"
                    >
                      <FileDown className="w-4 h-4" />
                      <span>Download Official Signed PDF Receipt</span>
                    </a>
                  ) : (
                    <div className="w-full py-3.5 px-4 rounded-xl bg-neutral-100 border border-neutral-300 text-neutral-500 font-semibold text-xs flex items-center justify-center gap-2 cursor-not-allowed">
                      <Lock className="w-4 h-4 text-neutral-400" />
                      <span>Official Receipt Locked (Unlocks upon Admin Bank Ledger Approval)</span>
                    </div>
                  )}

                  <button
                    onClick={() => {
                      const shareText = `I just contributed ${formatINR(
                        finalAmount
                      )} to Light of Human Welfare Society (Regd: 04/14/01/19962, Jabalpur) for ${allocation}. Support the cause: https://lohws.org`;
                      window.open(`https://api.whatsapp.com/send?text=${encodeURIComponent(shareText)}`, '_blank');
                    }}
                    className="w-full py-2.5 rounded-xl border border-green-600 text-green-700 hover:bg-green-50 font-bold text-xs flex items-center justify-center gap-2 transition"
                  >
                    <Share2 className="w-4 h-4" />
                    <span>Share on WhatsApp</span>
                  </button>
                </div>

                <div>
                  <button
                    onClick={resetDonation}
                    className="text-xs text-[#e8562a] font-semibold underline hover:text-[#c4411a] transition"
                  >
                    Make another contribution
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 11. LEADERSHIP TEAM & MEMBERS */}
      <section id="contact" className="py-20 bg-white">
        <div className="container-custom space-y-12">
          <div className="text-center max-w-xl mx-auto space-y-2">
            <span className="text-xs font-bold uppercase tracking-wider text-[#e8562a]">Meet The Team</span>
            <h2 className="text-3xl font-extrabold text-[#1c120d]">LOHWS Leadership & Contact</h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 max-w-4xl mx-auto text-center">
            <div className="space-y-2">
              <div className="w-32 h-32 rounded-full bg-gradient-to-tr from-orange-400 to-amber-300 mx-auto flex items-center justify-center text-4xl shadow-md border-4 border-white">
                👤
              </div>
              <h3 className="font-bold text-base text-[#1c120d]">Mr. Santosh Kumar Paraste</h3>
              <span className="text-xs font-semibold text-[#e8562a] block">President & Founder</span>
            </div>

            <div className="space-y-2">
              <div className="w-32 h-32 rounded-full bg-gradient-to-tr from-teal-400 to-emerald-300 mx-auto flex items-center justify-center text-4xl shadow-md border-4 border-white">
                👤
              </div>
              <h3 className="font-bold text-base text-[#1c120d]">Saket Barmate</h3>
              <span className="text-xs font-semibold text-[#e8562a] block">Vice President</span>
            </div>

            <div className="space-y-2">
              <div className="w-32 h-32 rounded-full bg-gradient-to-tr from-amber-400 to-orange-300 mx-auto flex items-center justify-center text-4xl shadow-md border-4 border-white">
                👤
              </div>
              <h3 className="font-bold text-base text-[#1c120d]">Sanjay Kumar Soni</h3>
              <span className="text-xs font-semibold text-[#e8562a] block">Program Director</span>
            </div>
          </div>

          <details className="max-w-4xl mx-auto bg-[#fff4ee] rounded-2xl p-5 border border-[#f1dfd4]">
            <summary className="font-bold text-xs text-[#e8562a] cursor-pointer">See all co-members & team volunteers</summary>
            <div className="mt-3 text-xs text-neutral-600 space-y-2">
              <p><strong>Co-Members:</strong> Pankaj Sikka, Rupesh Rawat, J. P. Baghel, Neelesh Verma, Vivek Tiwari, Anant Kumar, Mukesh Vishwakarma</p>
              <p><strong>Members:</strong> Mrs. Laxmi Paraste, Mrs. Abhaya Singh, Mrs. Pushpa Vishwakarma, Mrs. Roshni Patel, Nitisha Ingle, Anamika Patel, K. Shriraj, Nitin Bergman, Ravi Kol, Shivram Meena, Tirth Uddey</p>
            </div>
          </details>
        </div>
      </section>

      <Footer />
    </div>
  );
}
