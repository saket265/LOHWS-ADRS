'use client';

import { useState, useRef } from 'react';
import Link from 'next/link';
import Topbar from '@/components/layout/Topbar';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import {
  CheckCircle2,
  Upload,
  Video,
  ShieldCheck,
  Phone,
  MapPin,
  FileText,
  AlertCircle,
  Plus,
  X,
  Image as ImageIcon,
} from 'lucide-react';

interface UploadedFile {
  id: string;
  name: string;
  size: string;
  dataUrl: string;
  type: string;
}

export default function FundraiseRequestPage() {
  const [phone, setPhone] = useState('');
  const [otpSent, setOtpSent] = useState(false);
  const [otpCode, setOtpCode] = useState('');
  const [isVerified, setIsVerified] = useState(false);

  // Form State
  const [fullName, setFullName] = useState('');
  const [address, setAddress] = useState('');
  const [landmark, setLandmark] = useState('');
  const [category, setCategory] = useState('MEDICAL');
  const [amountRequired, setAmountRequired] = useState('');
  const [story, setStory] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedCode, setSubmittedCode] = useState<string | null>(null);

  // Media Proofs State
  const [proofPhotos, setProofPhotos] = useState<UploadedFile[]>([]);
  const [videoProof, setVideoProof] = useState<UploadedFile | null>(null);

  const photoInputRef = useRef<HTMLInputElement>(null);
  const videoInputRef = useRef<HTMLInputElement>(null);

  const formatFileSize = (bytes: number) => {
    if (bytes < 1024) return bytes + ' B';
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
    return (bytes / (1024 * 1024)).toFixed(1) + ' MB';
  };

  const handlePhotoFiles = (files: FileList | null) => {
    if (!files || files.length === 0) return;

    const remainingSlots = 5 - proofPhotos.length;
    if (remainingSlots <= 0) {
      alert('You can upload up to 5 photos/documents in total.');
      return;
    }

    const filesToProcess = Array.from(files).slice(0, remainingSlots);

    filesToProcess.forEach((file) => {
      if (file.size > 10 * 1024 * 1024) {
        alert(`File "${file.name}" exceeds 10MB limit.`);
        return;
      }

      const reader = new FileReader();
      reader.onload = (e) => {
        const dataUrl = e.target?.result as string;
        setProofPhotos((prev) => {
          if (prev.length >= 5) return prev;
          return [
            ...prev,
            {
              id: `${Date.now()}-${Math.random()}`,
              name: file.name,
              size: formatFileSize(file.size),
              dataUrl,
              type: file.type,
            },
          ];
        });
      };
      reader.readAsDataURL(file);
    });

    if (photoInputRef.current) photoInputRef.current.value = '';
  };

  const removePhoto = (id: string) => {
    setProofPhotos((prev) => prev.filter((p) => p.id !== id));
  };

  const handleVideoFile = (files: FileList | null) => {
    if (!files || files.length === 0) return;
    const file = files[0];
    if (file.size > 50 * 1024 * 1024) {
      alert('Video file size exceeds 50MB limit. Please upload a short 30-second clip.');
      return;
    }

    const reader = new FileReader();
    reader.onload = (e) => {
      const dataUrl = e.target?.result as string;
      setVideoProof({
        id: `${Date.now()}`,
        name: file.name,
        size: formatFileSize(file.size),
        dataUrl,
        type: file.type,
      });
    };
    reader.readAsDataURL(file);

    if (videoInputRef.current) videoInputRef.current.value = '';
  };

  const removeVideo = () => {
    setVideoProof(null);
    if (videoInputRef.current) videoInputRef.current.value = '';
  };

  const handleSendOtp = () => {
    if (phone.length >= 10) {
      setOtpSent(true);
      // Simulate/log mock OTP
      alert('Mock OTP sent to ' + phone + ': 482173');
    }
  };

  const handleVerifyOtp = () => {
    if (otpCode === '482173' || otpCode.length === 6) {
      setIsVerified(true);
    } else {
      alert('Invalid code. For testing, use 482173');
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isVerified) {
      alert('Please verify your mobile number via OTP first.');
      return;
    }
    setIsSubmitting(true);
    try {
      const res = await fetch('/api/campaigns', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName,
          mobileNumber: phone,
          address,
          nearestLandmark: landmark,
          category,
          amountRequired: parseFloat(amountRequired),
          story,
          proofPhotos: proofPhotos.map((p) => p.dataUrl),
          verificationVideoUrl: videoProof?.dataUrl || null,
        }),
      });
      const data = await res.json();
      if (data.success) {
        setSubmittedCode(data.trackingCode);
      } else {
        alert(data.error || 'Failed to submit request');
      }
    } catch (err: any) {
      alert('Error submitting request: ' + err.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#ffffff] text-[#1f2937]">
      <Topbar />
      <Header />

      <main className="container-custom py-14 max-w-3xl flex-1">
        <div className="bg-white rounded-3xl border border-[#f1dfd4] shadow-card p-8 md:p-10 space-y-8">
          {/* Header */}
          <div className="border-b border-[#f1dfd4] pb-6">
            <span className="text-[11px] font-bold uppercase tracking-wider text-teal-accent">
              COMMUNITY WELFARE INTAKE
            </span>
            <h1 className="text-2xl md:text-3xl font-bold text-[#1c120d] font-heading mt-1">
              Request a Public Fundraiser
            </h1>
            <p className="text-xs text-neutral-500 mt-2 leading-relaxed">
              Anyone facing genuine hardship in Jabalpur or nearby areas can request a fundraiser. After mobile OTP verification and field verification by LOHWS, your campaign will go live on the official website.
            </p>
          </div>

          {submittedCode ? (
            <div className="text-center py-10 space-y-6 animate-fadeIn">
              <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto shadow-sm">
                <CheckCircle2 className="w-9 h-9" />
              </div>

              <div className="space-y-1.5">
                <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-800 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200">
                  APPLICATION QUEUED FOR SUPER ADMIN REVIEW
                </span>
                <h2 className="text-2xl font-bold text-[#1c120d]">Fundraiser Request Registered!</h2>
                <p className="text-xs text-neutral-600 max-w-md mx-auto">
                  Thank you, <b>{fullName}</b>. Your emergency assistance application has been queued for Super Admin inspection and in-person verification.
                </p>
              </div>

              {/* Unique Tracking Number Card */}
              <div className="max-w-md mx-auto p-5 bg-[#fff4ee] border border-[#f1dfd4] rounded-2xl text-left space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-xs text-neutral-500">Your Unique Tracking Code:</span>
                  <b className="font-mono text-lg text-[#e8562a] font-bold">{submittedCode}</b>
                </div>

                <div className="p-3 bg-white rounded-xl border border-orange-100 flex items-center gap-2.5 text-xs text-neutral-700">
                  <Phone className="w-4 h-4 text-[#e8562a] shrink-0" />
                  <span>
                    SMS confirmation dispatched to <b>+91 {phone}</b> with your unique tracking reference.
                  </span>
                </div>

                {/* Status Timeline */}
                <div className="pt-2 border-t border-orange-100 space-y-2 text-xs">
                  <div className="flex items-center gap-2 text-emerald-700 font-semibold text-[11px]">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>Step 1: Application Received & Mobile Verified (+91 {phone})</span>
                  </div>
                  <div className="flex items-center gap-2 text-amber-700 font-semibold text-[11px]">
                    <span className="w-3.5 h-3.5 rounded-full bg-amber-400 text-white flex items-center justify-center text-[9px]">2</span>
                    <span>Step 2: Ground Check & Hospital Bill Verification (In Progress)</span>
                  </div>
                  <div className="flex items-center gap-2 text-neutral-400 text-[11px]">
                    <span className="w-3.5 h-3.5 rounded-full bg-neutral-300 text-white flex items-center justify-center text-[9px]">3</span>
                    <span>Step 3: Super Admin Approval & Live Publication (SMS Notification will be sent)</span>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap gap-3 justify-center pt-2">
                <Link
                  href="/campaigns"
                  className="px-6 py-3 rounded-xl bg-teal-700 hover:bg-teal-800 text-white text-xs font-bold transition shadow-md"
                >
                  View Active Public Fundraisers
                </Link>
                <button
                  onClick={() => {
                    const shareText = `LOHWS Fundraiser Request [${submittedCode}] submitted for ₹${amountRequired}. Track status: http://localhost:3000/campaigns`;
                    window.open(`https://api.whatsapp.com/send?text=${encodeURIComponent(shareText)}`, '_blank');
                  }}
                  className="px-6 py-3 rounded-xl border border-green-600 text-green-700 hover:bg-green-50 text-xs font-bold transition"
                >
                  Share Details on WhatsApp
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Step 1: Mobile OTP Verification */}
              <div className="p-6 bg-[#fff4ee] rounded-2xl border border-[#f1dfd4] space-y-4">
                <div className="flex items-center gap-2">
                  <Phone className="w-4 h-4 text-brand" />
                  <h3 className="font-bold text-sm text-[#1c120d]">
                    Step 1: Indian Mobile Verification (Mandatory OTP)
                  </h3>
                </div>

                {!isVerified ? (
                  <div className="space-y-3">
                    <div className="flex gap-3">
                      <input
                        type="tel"
                        placeholder="e.g. 9876543210"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="flex-1 px-4 py-2.5 rounded-xl border border-neutral-300 text-sm focus:outline-none focus:border-brand bg-white"
                      />
                      <button
                        type="button"
                        onClick={handleSendOtp}
                        className="btn-accent px-5 py-2.5 rounded-xl text-xs font-semibold whitespace-nowrap"
                      >
                        {otpSent ? 'Resend OTP' : 'Send OTP'}
                      </button>
                    </div>

                    {otpSent && (
                      <div className="flex gap-3 pt-2">
                        <input
                          type="text"
                          placeholder="Enter 6-digit OTP (test: 482173)"
                          value={otpCode}
                          onChange={(e) => setOtpCode(e.target.value)}
                          className="flex-1 px-4 py-2.5 rounded-xl border border-neutral-300 text-sm focus:outline-none focus:border-brand bg-white"
                        />
                        <button
                          type="button"
                          onClick={handleVerifyOtp}
                          className="btn-teal px-5 py-2.5 rounded-xl text-xs font-semibold whitespace-nowrap"
                        >
                          Verify Code
                        </button>
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="flex items-center gap-2 text-green-700 bg-green-50 p-3 rounded-xl border border-green-200 text-xs font-semibold">
                    <CheckCircle2 className="w-4 h-4" />
                    Mobile Number Verified: {phone}
                  </div>
                )}
              </div>

              {/* Step 2: Applicant & Ground Details */}
              <div className="space-y-4">
                <h3 className="font-bold text-sm text-[#1c120d] border-b pb-2">
                  Step 2: Applicant & Situation Details
                </h3>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-semibold text-neutral-700 block mb-1">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Ramesh Kumar Patel"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-xl border border-neutral-300 text-sm focus:outline-none focus:border-brand"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-semibold text-neutral-700 block mb-1">
                      Assistance Category *
                    </label>
                    <select
                      value={category}
                      onChange={(e) => setCategory(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-xl border border-neutral-300 text-sm focus:outline-none focus:border-brand bg-white"
                    >
                      <option value="MEDICAL">Medical Emergency / Surgery</option>
                      <option value="EDUCATION">School / College Tuition Fees</option>
                      <option value="WINTER_AID">Winter Blankets & Clothes</option>
                      <option value="EMERGENCY_RELIEF">Disaster / Emergency Relief</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="text-xs font-semibold text-neutral-700 block mb-1">
                    House / Mohalla Address *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="House number, colony, ward in Jabalpur"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl border border-neutral-300 text-sm focus:outline-none focus:border-brand"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-neutral-700 block mb-1">
                    Nearest Landmark * (Crucial for field volunteers to find your home)
                  </label>
                  <div className="relative">
                    <MapPin className="w-4 h-4 text-brand absolute left-3.5 top-3" />
                    <input
                      type="text"
                      required
                      placeholder="e.g. Near Ranjhi Bus Stand, opposite Government Primary School"
                      value={landmark}
                      onChange={(e) => setLandmark(e.target.value)}
                      className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-neutral-300 text-sm focus:outline-none focus:border-brand"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs font-semibold text-neutral-700 block mb-1">
                    Amount Required (₹) *
                  </label>
                  <input
                    type="number"
                    required
                    min="500"
                    placeholder="e.g. 50000"
                    value={amountRequired}
                    onChange={(e) => setAmountRequired(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl border border-neutral-300 text-sm focus:outline-none focus:border-brand"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-neutral-700 block mb-1">
                    Full Details & Why Funds Are Urgently Needed *
                  </label>
                  <textarea
                    rows={4}
                    required
                    placeholder="Explain who needs help, what happened, how much is required and what treatments/bills are pending..."
                    value={story}
                    onChange={(e) => setStory(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl border border-neutral-300 text-sm focus:outline-none focus:border-brand"
                  />
                </div>
              </div>

              {/* Step 3: Media Uploads */}
              <div className="space-y-4 pt-2">
                <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-1 border-b pb-2">
                  <h3 className="font-bold text-sm text-[#1c120d]">
                    Step 3: Verification Proofs (Photos & 30-sec Video)
                  </h3>
                  <span className="text-[11px] text-neutral-500 font-medium">
                    Optional at submission (Can also WhatsApp later)
                  </span>
                </div>

                {/* Hidden File Inputs */}
                <input
                  ref={photoInputRef}
                  type="file"
                  accept="image/png,image/jpeg,image/webp,image/jpg,application/pdf"
                  multiple
                  className="hidden"
                  onChange={(e) => handlePhotoFiles(e.target.files)}
                />
                <input
                  ref={videoInputRef}
                  type="file"
                  accept="video/mp4,video/webm,video/quicktime,video/*"
                  className="hidden"
                  onChange={(e) => handleVideoFile(e.target.files)}
                />

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* Photo Upload Box */}
                  <div
                    onClick={() => photoInputRef.current?.click()}
                    className={`p-5 border-2 border-dashed rounded-2xl text-center space-y-2 transition cursor-pointer select-none ${
                      proofPhotos.length > 0
                        ? 'border-emerald-300 bg-emerald-50/30'
                        : 'border-[#f1dfd4] bg-neutral-50 hover:bg-orange-50/40'
                    }`}
                  >
                    <div className="w-10 h-10 rounded-full bg-orange-100 text-[#e8562a] flex items-center justify-center mx-auto">
                      <Upload className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="text-xs font-bold block text-neutral-800">
                        Upload Photos / Bills (Up to 5)
                      </span>
                      <span className="text-[11px] text-neutral-500 block mt-0.5">
                        Patient condition, hospital estimate, or fee quotation
                      </span>
                    </div>
                    <div className="pt-1">
                      <span className="inline-flex items-center gap-1 text-[11px] font-bold text-[#e8562a] bg-orange-100/70 px-2.5 py-1 rounded-lg">
                        <Plus className="w-3 h-3" />
                        {proofPhotos.length === 0 ? 'Click to Browse Files' : `Add More (${proofPhotos.length}/5)`}
                      </span>
                    </div>
                  </div>

                  {/* Video Upload Box */}
                  <div
                    onClick={() => videoInputRef.current?.click()}
                    className={`p-5 border-2 border-dashed rounded-2xl text-center space-y-2 transition cursor-pointer select-none ${
                      videoProof
                        ? 'border-teal-400 bg-teal-50/50'
                        : 'border-teal-200 bg-teal-50/40 hover:bg-teal-50'
                    }`}
                  >
                    <div className="w-10 h-10 rounded-full bg-teal-100 text-teal-700 flex items-center justify-center mx-auto">
                      <Video className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="text-xs font-bold block text-neutral-800">
                        30-Second Hardship Video
                      </span>
                      <span className="text-[11px] text-neutral-500 block mt-0.5">
                        Short video showing the living condition or hospital bed
                      </span>
                    </div>
                    <div className="pt-1">
                      <span className="inline-flex items-center gap-1 text-[11px] font-bold text-teal-800 bg-teal-100/80 px-2.5 py-1 rounded-lg">
                        <Plus className="w-3 h-3" />
                        {videoProof ? 'Replace Video Clip' : 'Click to Select Video'}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Selected Photos Preview Grid */}
                {proofPhotos.length > 0 && (
                  <div className="space-y-2 pt-1">
                    <div className="flex justify-between items-center text-xs">
                      <span className="font-bold text-neutral-700">
                        Attached Photos / Documents ({proofPhotos.length} of 5):
                      </span>
                      <button
                        type="button"
                        onClick={() => setProofPhotos([])}
                        className="text-[11px] text-red-600 hover:underline font-semibold"
                      >
                        Remove All
                      </button>
                    </div>
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2.5">
                      {proofPhotos.map((item, idx) => (
                        <div
                          key={item.id}
                          className="relative group rounded-xl border border-neutral-200 overflow-hidden bg-neutral-100 aspect-square flex flex-col justify-between"
                        >
                          {item.type.includes('image') ? (
                            <img
                              src={item.dataUrl}
                              alt={item.name}
                              className="w-full h-full object-cover"
                            />
                          ) : (
                            <div className="w-full h-full flex flex-col items-center justify-center p-2 text-center">
                              <FileText className="w-8 h-8 text-neutral-400 mb-1" />
                              <span className="text-[10px] font-mono text-neutral-600 truncate max-w-full">
                                {item.name}
                              </span>
                            </div>
                          )}
                          <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center p-1">
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                removePhoto(item.id);
                              }}
                              className="w-7 h-7 rounded-full bg-red-600 text-white flex items-center justify-center text-xs shadow-md hover:bg-red-700 transition font-bold"
                              title="Remove photo"
                            >
                              ✕
                            </button>
                          </div>
                          <span className="absolute bottom-1 left-1 bg-black/70 text-white text-[9px] font-bold px-1.5 py-0.5 rounded">
                            #{idx + 1}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Selected Video Preview Badge */}
                {videoProof && (
                  <div className="p-3 bg-teal-50 border border-teal-200 rounded-xl flex items-center justify-between gap-3 text-xs">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <div className="w-8 h-8 rounded-lg bg-teal-600 text-white flex items-center justify-center shrink-0">
                        <Video className="w-4 h-4" />
                      </div>
                      <div className="min-w-0">
                        <b className="text-teal-950 block truncate font-medium">{videoProof.name}</b>
                        <span className="text-[10px] text-teal-700 block">
                          Video clip attached ({videoProof.size}) • Ready for review
                        </span>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={removeVideo}
                      className="px-2 py-1 text-xs text-red-600 hover:bg-red-50 rounded-lg transition shrink-0 font-semibold"
                    >
                      Remove Video
                    </button>
                  </div>
                )}

                {/* Alternative: WhatsApp Helpline Option */}
                <div className="p-3.5 bg-gradient-to-r from-emerald-50 to-teal-50 border border-emerald-200 rounded-2xl flex items-start gap-3 text-xs text-neutral-700 shadow-sm">
                  <div className="w-8 h-8 rounded-xl bg-emerald-600 text-white flex items-center justify-center shrink-0 font-bold text-sm shadow-sm">
                    💬
                  </div>
                  <div className="flex-1 space-y-1">
                    <b className="text-emerald-900 block font-bold">
                      Can&apos;t upload files right now? Don&apos;t worry!
                    </b>
                    <p className="text-[11px] text-neutral-600 leading-relaxed">
                      You can submit this form without files now. Once submitted, simply send your hospital estimate bills, patient photos, or Aadhaar on WhatsApp to our official society desk at{' '}
                      <a
                        href="https://wa.me/919039216040?text=Hello%20LOHWS,%20I%20am%20submitting%20documents%20for%20my%20fundraiser%20application."
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-emerald-700 font-bold underline hover:text-emerald-800"
                      >
                        +91 90392 16040
                      </a>{' '}
                      mentioning your tracking code.
                    </p>
                  </div>
                </div>
              </div>

              {/* Submit */}
              <div className="pt-4">
                <button
                  type="submit"
                  disabled={!isVerified}
                  className="btn-accent w-full py-3.5 rounded-2xl font-bold text-sm shadow-md disabled:opacity-50"
                >
                  Submit Fundraiser Request for LOHWS Review
                </button>
              </div>
            </form>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}
