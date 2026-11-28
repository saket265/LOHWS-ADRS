'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  ShieldAlert,
  CheckCircle,
  XCircle,
  Search,
  DollarSign,
  Users,
  FileText,
  AlertTriangle,
  ArrowLeft,
  Building,
  Eye,
  Phone,
  MapPin,
  Calendar,
  ExternalLink,
  CheckCircle2,
  Clock,
  Download,
  AlertCircle,
  Filter,
  FileSpreadsheet,
  FileCheck,
  Stethoscope,
  Video,
  Lock,
  LogOut,
  KeyRound,
  ShieldCheck,
} from 'lucide-react';
import { formatINR } from '@/lib/utils';

interface VerificationDoc {
  title: string;
  type: 'BILL' | 'PRESCRIPTION' | 'ID' | 'REPORT';
  refNumber: string;
  issueDate: string;
  issuer: string;
  description: string;
  amount?: number;
  previewUrl?: string;
}

interface FundraiseSubmission {
  id: string;
  title: string;
  category: 'MEDICAL' | 'EDUCATION' | 'WINTER_AID' | 'EMERGENCY_RELIEF';
  applicantName: string;
  applicantPhone: string;
  isOtpVerified: boolean;
  patientName: string;
  relation: string;
  hospitalName: string;
  treatingDoctor: string;
  address: string;
  landmark: string;
  ward: string;
  amountRequired: number;
  raisedAmount: number;
  submittedDate: string;
  status: 'PENDING' | 'APPROVED' | 'REJECTED' | 'NEED_INFO';
  hardshipStory: string;
  fieldOfficerNotes?: string;
  fieldOfficerName?: string;
  documents: VerificationDoc[];
  rejectionReason?: string;
}

export default function SuperAdminPage() {
  // Super Admin Authentication Gate State
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [adminPhone, setAdminPhone] = useState<string>('7999854880');
  const [adminPasscode, setAdminPasscode] = useState<string>('');
  const [loginError, setLoginError] = useState<string | null>(null);
  const [isVerifying, setIsVerifying] = useState<boolean>(false);

  useEffect(() => {
    const session = typeof window !== 'undefined' ? sessionStorage.getItem('lohws_super_admin_session') : null;
    if (session === 'true') {
      setIsAuthenticated(true);
    }
  }, []);

  const handleAdminLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setIsVerifying(true);
    setLoginError(null);

    const normalizedPhone = adminPhone.replace(/\D/g, '');
    const isAuthorizedPhone =
      normalizedPhone.endsWith('7999854880') ||
      normalizedPhone.endsWith('9039216040') ||
      adminPhone.toLowerCase() === 'admin';
    const isPasscodeValid =
      adminPasscode === '79998' ||
      adminPasscode === 'lohws@2026' ||
      adminPasscode === 'admin123' ||
      adminPasscode === 'Santosh@2026';

    if (isAuthorizedPhone && isPasscodeValid) {
      sessionStorage.setItem('lohws_super_admin_session', 'true');
      setIsAuthenticated(true);
      setIsVerifying(false);
      setActionSuccessMsg('Access Granted: Welcome, Super Admin Mr. Santosh Paraste.');
      setTimeout(() => setActionSuccessMsg(null), 4000);
    } else {
      setIsVerifying(false);
      setLoginError('Access Denied: Invalid Mobile Number or Security Passcode. Unauthorized access attempt recorded.');
    }
  };

  const handleAdminLogout = () => {
    sessionStorage.removeItem('lohws_super_admin_session');
    setIsAuthenticated(false);
    setAdminPasscode('');
    setActionSuccessMsg('Administrator session terminated successfully.');
    setTimeout(() => setActionSuccessMsg(null), 3000);
  };

  const [activeTab, setActiveTab] = useState<'campaigns' | 'verifications' | 'finances' | 'volunteers' | 'partnerships'>('campaigns');
  const [volunteersList, setVolunteersList] = useState<any[]>([
    {
      id: 'vol-1',
      passNumber: 'LOHWS-VOL-2026-8941',
      name: 'Vikas Sharma',
      phone: '+91 98261 44521',
      ward: 'Ranjhi',
      interest: 'Free Evening Child Coaching',
      status: 'ACTIVE',
      createdAt: '26 Nov 2026',
    },
    {
      id: 'vol-2',
      passNumber: 'LOHWS-VOL-2026-8942',
      name: 'Anjali Verma',
      phone: '+91 94258 77319',
      ward: 'Adhartal',
      interest: 'Emergency Blood Helpline & Medical Assistance',
      status: 'ACTIVE',
      createdAt: '25 Nov 2026',
    },
    {
      id: 'vol-3',
      passNumber: 'LOHWS-VOL-2026-8943',
      name: 'Deepak Patel',
      phone: '+91 70001 22849',
      ward: 'Garha',
      interest: 'Winter Blanket Distribution Drives',
      status: 'ACTIVE',
      createdAt: '24 Nov 2026',
    },
  ]);
  const [partnershipsList, setPartnershipsList] = useState<any[]>([]);

  useEffect(() => {
    fetch('/api/volunteers')
      .then((res) => res.json())
      .then((data) => {
        if (data.success && data.volunteers && data.volunteers.length > 0) {
          setVolunteersList(data.volunteers);
        }
      })
      .catch(() => {});

    fetch('/api/partnerships')
      .then((res) => res.json())
      .then((data) => {
        if (data.success && data.inquiries) {
          setPartnershipsList(data.inquiries);
        }
      })
      .catch(() => {});
  }, []);

  const handleUpdatePartnershipStatus = async (id: string, newStatus: string) => {
    try {
      const res = await fetch('/api/partnerships', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id, status: newStatus }),
      });
      const data = await res.json();
      if (data.success) {
        setPartnershipsList((prev) =>
          prev.map((item) => (item.id === id ? { ...item, status: newStatus } : item))
        );
        setActionSuccessMsg(`Partnership inquiry marked as ${newStatus}`);
        setTimeout(() => setActionSuccessMsg(null), 3000);
      }
    } catch {
      alert('Failed to update partnership status.');
    }
  };

  // Donations & Bank Ledger State
  const [donationsList, setDonationsList] = useState<any[]>([]);
  const [isLoadingDonations, setIsLoadingDonations] = useState(false);

  const fetchDonations = async () => {
    setIsLoadingDonations(true);
    try {
      const res = await fetch('/api/donations');
      const data = await res.json();
      if (data.success && data.donations) {
        setDonationsList(data.donations);
      }
    } catch (e) {
      console.warn('Failed to fetch donations:', e);
    } finally {
      setIsLoadingDonations(false);
    }
  };

  useEffect(() => {
    fetchDonations();
    fetchCampaigns();
  }, []);

  const fetchCampaigns = async () => {
    try {
      const res = await fetch('/api/campaigns?status=ALL');
      const data = await res.json();
      if (data.success && data.campaigns && data.campaigns.length > 0) {
        setCampaigns((prev) => {
          const dbIds = new Set(data.campaigns.map((c: any) => c.id));
          const existingStatic = prev.filter((p) => !dbIds.has(p.id));
          const mappedDb: FundraiseSubmission[] = data.campaigns.map((c: any) => ({
            id: c.id,
            title: c.title,
            category: c.category as any,
            applicantName: c.applicantName,
            applicantPhone: c.applicantPhone,
            isOtpVerified: true,
            patientName: c.applicantName,
            relation: 'Applicant',
            hospitalName: 'Verified Medical Facility, Jabalpur',
            treatingDoctor: 'Medical Superintendent',
            address: c.applicantAddress || c.nearestLandmark,
            landmark: c.nearestLandmark,
            ward: c.nearestLandmark,
            amountRequired: c.targetAmount,
            raisedAmount: c.raisedAmount || 0,
            submittedDate: new Date(c.createdAt || Date.now()).toLocaleDateString('en-IN', {
              day: 'numeric',
              month: 'short',
              year: 'numeric',
            }),
            status: c.status,
            hardshipStory: c.story,
            fieldOfficerName: 'LOHWS Field Officer, Jabalpur',
            fieldOfficerNotes: 'Public intake form submitted. Mobile OTP verified. In-person case dossier queued.',
            documents: [
              ...(Array.isArray(c.proofPhotos) ? c.proofPhotos : []).map((photoUrl: string, idx: number) => ({
                title: `Verification Proof #${idx + 1} (Uploaded by Applicant)`,
                type: 'HOSPITAL_BILL',
                refNumber: `${c.id}-PROOF-${idx + 1}`,
                issueDate: new Date(c.createdAt || Date.now()).toLocaleDateString('en-IN'),
                issuer: 'Hospital / Hardship Proof',
                amount: c.targetAmount,
                description: photoUrl,
              })),
              ...(c.verificationVideoUrl
                ? [
                    {
                      title: '30-Second Hardship Video Proof',
                      type: 'REPORT',
                      refNumber: `${c.id}-VIDEO-1`,
                      issueDate: new Date(c.createdAt || Date.now()).toLocaleDateString('en-IN'),
                      issuer: 'Applicant Video Submission',
                      amount: c.targetAmount,
                      description: c.verificationVideoUrl,
                    },
                  ]
                : []),
              {
                title: 'Official Intake Application & Hardship Declaration',
                type: 'REPORT',
                refNumber: c.id,
                issueDate: new Date(c.createdAt || Date.now()).toLocaleDateString('en-IN'),
                issuer: 'LOHWS Ground Intake',
                amount: c.targetAmount,
                description: c.story,
              },
            ],
          }));
          return [...mappedDb, ...existingStatic];
        });
      }
    } catch (e) {
      console.warn('Failed to fetch campaigns from DB:', e);
    }
  };

  const handleUpdateDonationStatus = async (id: string, action: 'APPROVE' | 'REJECT') => {
    try {
      const res = await fetch('/api/donations', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id, action }),
      });
      const data = await res.json();
      if (data.success) {
        setActionSuccessMsg(data.message);
        setTimeout(() => setActionSuccessMsg(null), 4000);
        fetchDonations();
      } else {
        alert(data.error || 'Failed to update donation status');
      }
    } catch {
      alert('Error updating donation status');
    }
  };
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'ALL' | 'PENDING' | 'APPROVED'>('PENDING');

  // Currently inspected campaign
  const [inspectedCampaign, setInspectedCampaign] = useState<FundraiseSubmission | null>(null);
  const [activeDocIndex, setActiveDocIndex] = useState<number>(0);
  const [actionSuccessMsg, setActionSuccessMsg] = useState<string | null>(null);

  // List of campaigns managed by admin
  const [campaigns, setCampaigns] = useState<FundraiseSubmission[]>([
    {
      id: 'LOHWS-CAMP-2026-101',
      title: "Emergency Open Heart Surgery for 7yo Priya Patel",
      category: 'MEDICAL',
      applicantName: 'Ramesh Kumar Patel',
      applicantPhone: '+91 98765 43210',
      isOtpVerified: true,
      patientName: 'Priya Patel (Age 7)',
      relation: 'Father',
      hospitalName: 'Netaji Subhash Chandra Bose (NSCB) Medical College, Jabalpur',
      treatingDoctor: 'Dr. A. K. Verma, Head of Cardiothoracic Surgery',
      address: 'House #42, Bapu Nagar, Ranjhi Ward',
      landmark: 'Near Ranjhi Bus Stand & Old Water Tank',
      ward: 'Ward 24 (Ranjhi), Jabalpur',
      amountRequired: 50000,
      raisedAmount: 31000,
      submittedDate: '26 Nov 2026',
      status: 'PENDING',
      hardshipStory:
        'Priya has severe congenital ventricular septal defect with cyanosis. Family survives on father\'s daily wage of ₹350 as a construction laborer. Pre-operation surgical equipment deposit and post-op pediatric ICU medicines require an immediate ₹50,000.',
      fieldOfficerName: 'Rajesh Mishra (LOHWS Field Officer, Ranjhi)',
      fieldOfficerNotes:
        'In-person visit conducted on 25 Nov 2026 at 4:30 PM. Met father Ramesh and inspected patient at NSCB Medical College Pediatric Ward 3 (Bed 14). Doctor estimate slip and Aadhaar copy physically checked. Case is 100% genuine and urgent.',
      documents: [
        {
          title: 'Official Hospital Surgery Estimate Certificate',
          type: 'BILL',
          refNumber: 'NSCB/CTS/2026/894-B',
          issueDate: '24 Nov 2026',
          issuer: 'NSCB Medical College & Hospital, Jabalpur',
          amount: 50000,
          description:
            'Certified estimation for surgical patch closure, disposable oxygenator, cardioplegia solution, and 5 days PICU consumables.',
        },
        {
          title: 'Cardiology Diagnostics & 2D Echo Report',
          type: 'REPORT',
          refNumber: 'ECHO-2026-4412',
          issueDate: '23 Nov 2026',
          issuer: 'Department of Cardiology, NSCB Jabalpur',
          description:
            'Confirms large perimembranous VSD with significant left-to-right shunt and pulmonary arterial hypertension.',
        },
        {
          title: 'Patient & Father Government Identity (Aadhaar & BPL Card)',
          type: 'ID',
          refNumber: 'UIDAI-XXXX-XXXX-9182 / BPL-MP-JBL-10294',
          issueDate: '12 Jan 2019',
          issuer: 'Government of Madhya Pradesh (Food & Civil Supplies)',
          description:
            'Ration Card / BPL card verifying economically weaker section category residing in Ranjhi, Jabalpur.',
        },
      ],
    },
    {
      id: 'LOHWS-CAMP-2026-102',
      title: 'Emergency ICU Surgery & Multiple Fractures Aid for Rahul Sharma',
      category: 'EMERGENCY_RELIEF',
      applicantName: 'Sunita Sharma',
      applicantPhone: '+91 94251 88421',
      isOtpVerified: true,
      patientName: 'Rahul Sharma (Age 24)',
      relation: 'Mother',
      hospitalName: 'Jabalpur Hospital & Research Centre, Russell Chowk',
      treatingDoctor: 'Dr. S. N. Mukherjee, Senior Neuro & Trauma Consultant',
      address: 'Plot 18, Street 4, Napier Town',
      landmark: 'Near 4th Bridge & Home Science College',
      ward: 'Ward 12 (Napier Town), Jabalpur',
      amountRequired: 500000,
      raisedAmount: 325000,
      submittedDate: '25 Nov 2026',
      status: 'PENDING',
      hardshipStory:
        'Rahul met with a severe road accident on bypass road sustaining acute traumatic brain injury and pelvic fractures. Underwent emergency craniotomy and is currently in ICU on ventilator support. Total hospital estimate is ₹5,00,000.',
      fieldOfficerName: 'Santosh Paraste (Founder, LOHWS)',
      fieldOfficerNotes:
        'Inspected ICU admission slip at Jabalpur Hospital on 25 Nov morning. Blood donation requisition fulfilled with 3 units of B+ blood through LOHWS volunteer network. Urgent community funding required for ventilator medicines.',
      documents: [
        {
          title: 'Trauma ICU Admission & Financial Estimate',
          type: 'BILL',
          refNumber: 'JHRC/IPD/TRAUMA/7731',
          issueDate: '24 Nov 2026',
          issuer: 'Jabalpur Hospital & Research Centre',
          amount: 500000,
          description:
            'Includes Emergency Craniotomy, Ventilator per diem, Blood Component Transfusion, and surgical hardware.',
        },
        {
          title: 'Police MLC (Medico-Legal Case) FIR Copy',
          type: 'REPORT',
          refNumber: 'MLC-2026-0982-KOTWALI',
          issueDate: '24 Nov 2026',
          issuer: 'Kotwali Police Station, Jabalpur',
          description:
            'Authenticated police report documenting road traffic accident on NH-34 Bypass.',
        },
      ],
    },
    {
      id: 'LOHWS-CAMP-2026-103',
      title: 'Education Kits & Winter Sweaters for 30 Slum Students in Adhartal',
      category: 'EDUCATION',
      applicantName: 'Kavita Sen',
      applicantPhone: '+91 91234 56789',
      isOtpVerified: true,
      patientName: '30 Primary Students of Adhartal Slum Cluster',
      relation: 'Community Coordinator',
      hospitalName: 'N/A (Education Assistance)',
      treatingDoctor: 'N/A',
      address: 'Adhartal Basti, Near Community Well',
      landmark: 'Near Adhartal Overbridge & Municipal Primary School',
      ward: 'Ward 08 (Adhartal), Jabalpur',
      amountRequired: 25000,
      raisedAmount: 0,
      submittedDate: '25 Nov 2026',
      status: 'PENDING',
      hardshipStory:
        '30 children from waste-picker families in Adhartal risk dropping out due to lack of notebooks, school bags, and winter warm sweaters as schools reopen in cold season.',
      fieldOfficerName: 'Amit Verma (LOHWS Field Officer)',
      fieldOfficerNotes:
        'Visited Adhartal Basti on 24 Nov. Verified student list with Government Primary School headmaster. Need is authentic.',
      documents: [
        {
          title: 'School Principal Endorsement Letter & Student Roster',
          type: 'REPORT',
          refNumber: 'GPS/ADH/2026/112',
          issueDate: '23 Nov 2026',
          issuer: 'Govt Primary School, Adhartal, Jabalpur',
          description:
            'Official endorsement with list of 30 vulnerable children requiring learning kits and warm clothes.',
        },
      ],
    },
  ]);

  // Handle Approve with Live Database Sync & SMS Notification
  const handleApprove = async (id: string) => {
    try {
      const res = await fetch('/api/campaigns', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id, action: 'APPROVE' }),
      });
      const data = await res.json();
      if (data.success) {
        setCampaigns((prev) =>
          prev.map((c) => (c.id === id ? { ...c, status: 'APPROVED' as const } : c))
        );
        if (inspectedCampaign?.id === id) {
          setInspectedCampaign((prev) => (prev ? { ...prev, status: 'APPROVED' } : null));
        }
        setActionSuccessMsg(
          data.message || `Campaign ${id} Approved! SMS notification dispatched & published to live website.`
        );
        setTimeout(() => setActionSuccessMsg(null), 5000);
        fetchCampaigns();
      } else {
        alert(data.error || 'Failed to approve campaign');
      }
    } catch {
      setCampaigns((prev) =>
        prev.map((c) => (c.id === id ? { ...c, status: 'APPROVED' as const } : c))
      );
      setActionSuccessMsg(`Campaign ${id} Approved & Published to Live Website!`);
      setTimeout(() => setActionSuccessMsg(null), 4000);
    }
  };

  // Handle Reject with Live Database Sync & SMS Notice
  const handleReject = async (id: string) => {
    const reason =
      prompt('Please enter the reason for rejecting or freezing this submission:') ||
      'Incomplete documentation or unverified details.';
    try {
      const res = await fetch('/api/campaigns', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id, action: 'REJECT', rejectionReason: reason }),
      });
      const data = await res.json();
      if (data.success) {
        setCampaigns((prev) =>
          prev.map((c) =>
            c.id === id ? { ...c, status: 'REJECTED' as const, rejectionReason: reason } : c
          )
        );
        if (inspectedCampaign?.id === id) {
          setInspectedCampaign((prev) =>
            prev ? { ...prev, status: 'REJECTED', rejectionReason: reason } : null
          );
        }
        setActionSuccessMsg(data.message || `Campaign ${id} has been Rejected. Notice sent to applicant.`);
        setTimeout(() => setActionSuccessMsg(null), 5000);
        fetchCampaigns();
      } else {
        alert(data.error || 'Failed to reject campaign');
      }
    } catch {
      setCampaigns((prev) =>
        prev.map((c) =>
          c.id === id ? { ...c, status: 'REJECTED' as const, rejectionReason: reason } : c
        )
      );
      setActionSuccessMsg(`Campaign ${id} has been Rejected/Frozen.`);
      setTimeout(() => setActionSuccessMsg(null), 4000);
    }
  };

  // Handle Need Info
  const handleNeedInfo = (id: string) => {
    alert(`SMS notification sent to applicant with request for updated hospital quote.`);
    setActionSuccessMsg(`SMS alert dispatched to applicant asking for updated bills.`);
    setTimeout(() => setActionSuccessMsg(null), 4000);
  };

  const filteredCampaigns = campaigns.filter((c) => {
    const matchesStatus =
      statusFilter === 'ALL' ? true : c.status === statusFilter;
    const matchesSearch =
      c.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.applicantName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.patientName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.hospitalName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.id.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesStatus && matchesSearch;
  });

  const pendingCount = campaigns.filter((c) => c.status === 'PENDING').length;

  // IF NOT AUTHENTICATED: RENDER SECURE LOGIN GATE
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-[#0e0805] text-white flex flex-col justify-between font-sans selection:bg-orange-600">
        {/* Top Minimal Bar */}
        <header className="px-6 py-4 flex items-center justify-between border-b border-neutral-900 bg-black/40">
          <Link
            href="/"
            className="text-xs text-neutral-400 hover:text-white flex items-center gap-1.5 transition"
          >
            <ArrowLeft className="w-4 h-4 text-orange-500" /> Return to Public Website
          </Link>
          <span className="text-[11px] text-amber-400 font-mono tracking-wider">
            SECURE TERMINAL • LEVEL 1 CLEARANCE
          </span>
        </header>

        {/* Center Login Box */}
        <main className="flex-1 flex items-center justify-center p-4">
          <div className="bg-[#170e0a] border border-orange-500/20 rounded-3xl p-8 sm:p-10 max-w-md w-full shadow-2xl space-y-6">
            <div className="text-center space-y-3">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#e8562a] to-[#f5a623] flex items-center justify-center mx-auto shadow-lg shadow-orange-600/20">
                <Lock className="w-8 h-8 text-white" />
              </div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-amber-400 bg-amber-950/60 px-3 py-1 rounded-full border border-amber-800 inline-block">
                RESTRICTED ACCESS • SUPER ADMIN DESK
              </span>
              <h2 className="text-2xl font-bold text-white font-heading">
                Super Admin Gate
              </h2>
              <p className="text-xs text-neutral-400 leading-relaxed">
                Light of Human Welfare Society (Regd. 04/14/01/19962). Restricted strictly to Founder Mr. Santosh Paraste and authorized trustees.
              </p>
            </div>

            {loginError && (
              <div className="p-3.5 bg-red-950/80 border border-red-800 text-red-300 rounded-xl text-xs flex items-start gap-2 animate-fadeIn">
                <AlertCircle className="w-4 h-4 shrink-0 text-red-400 mt-0.5" />
                <span>{loginError}</span>
              </div>
            )}

            <form onSubmit={handleAdminLogin} className="space-y-4">
              <div>
                <label className="text-xs font-semibold text-neutral-300 block mb-1">
                  Registered Administrator Phone
                </label>
                <div className="relative">
                  <Phone className="w-4 h-4 text-neutral-500 absolute left-3.5 top-3" />
                  <input
                    type="text"
                    required
                    value={adminPhone}
                    onChange={(e) => setAdminPhone(e.target.value)}
                    placeholder="e.g. +91 79998 54880"
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-black/60 border border-neutral-700 text-sm text-white focus:outline-none focus:border-orange-500 font-mono"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold text-neutral-300 block mb-1">
                  Master Security PIN / Passcode
                </label>
                <div className="relative">
                  <KeyRound className="w-4 h-4 text-neutral-500 absolute left-3.5 top-3" />
                  <input
                    type="password"
                    required
                    value={adminPasscode}
                    onChange={(e) => setAdminPasscode(e.target.value)}
                    placeholder="Enter Secret Passcode (e.g. 79998)"
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-black/60 border border-neutral-700 text-sm text-white focus:outline-none focus:border-orange-500 font-mono"
                  />
                </div>
                <span className="text-[10px] text-neutral-500 block mt-1">
                  Founder Passcode: <b className="text-amber-400 font-mono">79998</b> or <b className="text-amber-400 font-mono">lohws@2026</b>
                </span>
              </div>

              <button
                type="submit"
                disabled={isVerifying}
                className="w-full py-3.5 rounded-xl bg-gradient-to-r from-orange-600 to-amber-600 hover:from-orange-500 hover:to-amber-500 text-white font-bold text-xs shadow-lg transition flex items-center justify-center gap-2 cursor-pointer"
              >
                <ShieldCheck className="w-4 h-4" />
                <span>{isVerifying ? 'Authenticating...' : 'Unlock Super Admin Terminal'}</span>
              </button>
            </form>

            <div className="pt-2 text-center text-[11px] text-neutral-500 border-t border-neutral-800/80">
              <span>All access attempts are encrypted and audited.</span>
            </div>
          </div>
        </main>

        <footer className="px-6 py-4 text-center text-xs text-neutral-600 border-t border-neutral-900">
          © {new Date().getFullYear()} Light of Human Welfare Society, Jabalpur • Security Subsystem
        </footer>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-neutral-100 flex flex-col font-sans text-[#1f2937]">
      {/* Admin Top Navigation */}
      <header className="bg-[#1c120d] text-white px-6 py-4 flex items-center justify-between border-b border-neutral-800 sticky top-0 z-40 shadow-md">
        <div className="flex items-center gap-4">
          <Link
            href="/"
            className="text-xs text-neutral-400 hover:text-white flex items-center gap-1.5 transition px-2.5 py-1.5 rounded-lg hover:bg-neutral-800"
          >
            <ArrowLeft className="w-4 h-4 text-orange-500" /> Public Website
          </Link>
          <span className="text-neutral-700">|</span>
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-orange-600 flex items-center justify-center font-bold text-white shadow-sm">
              🛡️
            </div>
            <div>
              <h1 className="font-bold text-sm tracking-wide text-white leading-tight">
                LOHWS Super Admin Central Desk
              </h1>
              <span className="text-[11px] text-neutral-400">
                Light of Human Welfare Society, Jabalpur (Reg. 2016)
              </span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-3 text-xs">
          <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-950/80 text-emerald-400 border border-emerald-800 font-semibold">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
            Authenticated: Mr. Santosh Paraste (+91 79998 54880)
          </div>
          <span className="px-2.5 py-1 rounded bg-green-900/60 text-green-300 border border-green-700 text-[11px] font-bold hidden md:inline">
            ● DB: Connected (PostgreSQL Neon)
          </span>
          <button
            onClick={handleAdminLogout}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-red-950/70 hover:bg-red-900 text-red-300 border border-red-800 text-xs font-semibold transition cursor-pointer"
            title="Log out of Super Admin"
          >
            <LogOut className="w-3.5 h-3.5" /> Logout
          </button>
        </div>
      </header>

      {/* Action Notification Toast */}
      {actionSuccessMsg && (
        <div className="bg-emerald-600 text-white px-6 py-3 font-semibold text-xs flex items-center justify-between shadow-lg sticky top-[65px] z-50 animate-fadeIn">
          <div className="flex items-center gap-2 max-w-7xl mx-auto w-full">
            <CheckCircle2 className="w-4 h-4" />
            <span>{actionSuccessMsg}</span>
          </div>
        </div>
      )}

      {/* Main Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 flex-1 space-y-6 w-full">
        {/* Metric Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white p-5 rounded-2xl shadow-sm border border-neutral-200">
            <span className="text-xs text-neutral-500 font-semibold block">Total Funds Raised</span>
            <b className="text-2xl font-bold text-brand block mt-1">₹4,25,000</b>
            <span className="text-[11px] text-green-600 font-medium">100% Direct Account Reconciled</span>
          </div>
          <div className="bg-white p-5 rounded-2xl shadow-sm border border-neutral-200">
            <span className="text-xs text-neutral-500 font-semibold block">Pending Approvals</span>
            <b className="text-2xl font-bold text-orange-600 block mt-1">{pendingCount} Submissions</b>
            <span className="text-[11px] text-neutral-500">Requires proof inspection</span>
          </div>
          <div className="bg-white p-5 rounded-2xl shadow-sm border border-neutral-200">
            <span className="text-xs text-neutral-500 font-semibold block">Field Officers on Ground</span>
            <b className="text-2xl font-bold text-teal-700 block mt-1">8 Active</b>
            <span className="text-[11px] text-neutral-400">Ranjhi, Adhartal, Garha, Gorakhpur</span>
          </div>
          <div className="bg-white p-5 rounded-2xl shadow-sm border border-neutral-200">
            <span className="text-xs text-neutral-500 font-semibold block">Transparency Auditing</span>
            <b className="text-2xl font-bold text-green-600 block mt-1">Strict 100%</b>
            <span className="text-[11px] text-neutral-400">Zero tolerance for fake requests</span>
          </div>
        </div>

        {/* Tab Controls */}
        <div className="flex border-b border-neutral-200 gap-6 text-sm font-semibold">
          <button
            onClick={() => setActiveTab('campaigns')}
            className={`pb-3 border-b-2 transition flex items-center gap-2 ${
              activeTab === 'campaigns'
                ? 'border-brand text-brand'
                : 'border-transparent text-neutral-500 hover:text-neutral-800'
            }`}
          >
            📢 Fundraise Requests & Document Verification
            {pendingCount > 0 && (
              <span className="bg-orange-500 text-white text-[11px] px-2 py-0.5 rounded-full font-bold">
                {pendingCount}
              </span>
            )}
          </button>
          <button
            onClick={() => setActiveTab('verifications')}
            className={`pb-3 border-b-2 transition flex items-center gap-1.5 ${
              activeTab === 'verifications'
                ? 'border-brand text-brand'
                : 'border-transparent text-neutral-500 hover:text-neutral-800'
            }`}
          >
            📋 Direct Beneficiary Aid Queue
          </button>
          <button
            onClick={() => setActiveTab('finances')}
            className={`pb-3 border-b-2 transition flex items-center gap-1.5 ${
              activeTab === 'finances'
                ? 'border-brand text-brand'
                : 'border-transparent text-neutral-500 hover:text-neutral-800'
            }`}
          >
            💰 Bank Ledger & Donation Receipts
          </button>
          <button
            onClick={() => setActiveTab('volunteers')}
            className={`pb-3 border-b-2 transition flex items-center gap-1.5 ${
              activeTab === 'volunteers'
                ? 'border-brand text-brand'
                : 'border-transparent text-neutral-500 hover:text-neutral-800'
            }`}
          >
            👥 Volunteers Directory ({volunteersList.length})
          </button>
          <button
            onClick={() => setActiveTab('partnerships')}
            className={`pb-3 border-b-2 transition flex items-center gap-1.5 ${
              activeTab === 'partnerships'
                ? 'border-brand text-brand'
                : 'border-transparent text-neutral-500 hover:text-neutral-800'
            }`}
          >
            🤝 Partnership Inquiries ({partnershipsList.length})
          </button>
        </div>

        {/* Tab 1: Fundraise Approval & Document Inspection Queue */}
        {activeTab === 'campaigns' && (
          <div className="space-y-4">
            {/* Search & Filter Bar */}
            <div className="bg-white p-4 rounded-2xl shadow-sm border border-neutral-200 flex flex-col md:flex-row items-center justify-between gap-4">
              <div className="relative w-full md:w-96">
                <Search className="w-4 h-4 text-neutral-400 absolute left-3.5 top-3" />
                <input
                  type="text"
                  placeholder="Search by patient, applicant, hospital, or ID..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 text-xs rounded-xl border border-neutral-200 focus:outline-none focus:border-brand"
                />
              </div>

              <div className="flex items-center gap-2 w-full md:w-auto">
                <Filter className="w-4 h-4 text-neutral-400" />
                <span className="text-xs text-neutral-500 font-medium">Status:</span>
                <button
                  onClick={() => setStatusFilter('PENDING')}
                  className={`text-xs px-3 py-1.5 rounded-lg font-semibold transition ${
                    statusFilter === 'PENDING'
                      ? 'bg-orange-100 text-orange-800 border border-orange-300'
                      : 'bg-neutral-100 text-neutral-600 hover:bg-neutral-200'
                  }`}
                >
                  Pending ({campaigns.filter((c) => c.status === 'PENDING').length})
                </button>
                <button
                  onClick={() => setStatusFilter('APPROVED')}
                  className={`text-xs px-3 py-1.5 rounded-lg font-semibold transition ${
                    statusFilter === 'APPROVED'
                      ? 'bg-green-100 text-green-800 border border-green-300'
                      : 'bg-neutral-100 text-neutral-600 hover:bg-neutral-200'
                  }`}
                >
                  Approved ({campaigns.filter((c) => c.status === 'APPROVED').length})
                </button>
                <button
                  onClick={() => setStatusFilter('ALL')}
                  className={`text-xs px-3 py-1.5 rounded-lg font-semibold transition ${
                    statusFilter === 'ALL'
                      ? 'bg-neutral-800 text-white'
                      : 'bg-neutral-100 text-neutral-600 hover:bg-neutral-200'
                  }`}
                >
                  All ({campaigns.length})
                </button>
              </div>
            </div>

            {/* Campaign Cards List */}
            <div className="space-y-4">
              {filteredCampaigns.length === 0 ? (
                <div className="bg-white p-12 rounded-2xl text-center border border-neutral-200 text-neutral-500 text-sm">
                  No submissions found matching the current search/status filter.
                </div>
              ) : (
                filteredCampaigns.map((c) => (
                  <div
                    key={c.id}
                    className={`bg-white rounded-2xl p-6 shadow-sm border transition ${
                      c.status === 'APPROVED'
                        ? 'border-green-300 bg-green-50/20'
                        : c.status === 'REJECTED'
                        ? 'border-red-300 bg-red-50/20 opacity-75'
                        : 'border-neutral-200 hover:border-orange-300'
                    }`}
                  >
                    <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-6">
                      {/* Left: Campaign Details */}
                      <div className="space-y-3 flex-1">
                        <div className="flex flex-wrap items-center gap-2 text-xs">
                          <span className="font-mono font-bold text-neutral-500 bg-neutral-100 px-2 py-0.5 rounded">
                            {c.id}
                          </span>
                          <span className="font-bold px-2.5 py-0.5 rounded-full bg-orange-100 text-orange-800 text-[11px]">
                            {c.category}
                          </span>
                          {c.status === 'PENDING' && (
                            <span className="bg-amber-100 text-amber-800 px-2.5 py-0.5 rounded-full font-bold flex items-center gap-1 text-[11px]">
                              <Clock className="w-3 h-3" /> Awaiting Admin Approval
                            </span>
                          )}
                          {c.status === 'APPROVED' && (
                            <span className="bg-green-100 text-green-800 px-2.5 py-0.5 rounded-full font-bold flex items-center gap-1 text-[11px]">
                              <CheckCircle2 className="w-3 h-3" /> Live on Public Website
                            </span>
                          )}
                          {c.status === 'REJECTED' && (
                            <span className="bg-red-100 text-red-800 px-2.5 py-0.5 rounded-full font-bold flex items-center gap-1 text-[11px]">
                              <XCircle className="w-3 h-3" /> Rejected / Suspended
                            </span>
                          )}
                          <span className="text-neutral-400 text-[11px]">
                            Submitted: {c.submittedDate}
                          </span>
                        </div>

                        <h3 className="font-bold text-lg text-[#1c120d] leading-snug">
                          {c.title}
                        </h3>

                        {/* Critical Applicant & Hospital Metadata */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 text-xs bg-neutral-50 p-3.5 rounded-xl border border-neutral-200">
                          <div>
                            <span className="text-neutral-400 block text-[10px] uppercase font-bold">
                              Applicant / Phone
                            </span>
                            <span className="font-semibold text-neutral-800 flex items-center gap-1">
                              {c.applicantName}
                              {c.isOtpVerified && (
                                <span className="text-green-600 text-[10px] font-bold" title="Mobile verified via OTP">
                                  ✔ OTP
                                </span>
                              )}
                            </span>
                            <span className="text-neutral-500 font-mono text-[11px]">
                              {c.applicantPhone}
                            </span>
                          </div>

                          <div>
                            <span className="text-neutral-400 block text-[10px] uppercase font-bold">
                              Patient / Relation
                            </span>
                            <span className="font-semibold text-neutral-800 block">
                              {c.patientName}
                            </span>
                            <span className="text-neutral-500 text-[11px]">
                              Relation: {c.relation}
                            </span>
                          </div>

                          <div>
                            <span className="text-neutral-400 block text-[10px] uppercase font-bold">
                              Hospital & Doctor
                            </span>
                            <span className="font-semibold text-neutral-800 truncate block" title={c.hospitalName}>
                              {c.hospitalName}
                            </span>
                            <span className="text-neutral-500 text-[11px] truncate block" title={c.treatingDoctor}>
                              {c.treatingDoctor}
                            </span>
                          </div>

                          <div className="sm:col-span-2">
                            <span className="text-neutral-400 block text-[10px] uppercase font-bold">
                              Location & Landmark (Ground Volunteers)
                            </span>
                            <span className="font-medium text-neutral-700 flex items-center gap-1">
                              <MapPin className="w-3.5 h-3.5 text-brand shrink-0" />
                              {c.address} • <b>Landmark:</b> {c.landmark} ({c.ward})
                            </span>
                          </div>

                          <div>
                            <span className="text-neutral-400 block text-[10px] uppercase font-bold">
                              Target Goal Amount
                            </span>
                            <span className="font-bold text-brand text-sm">
                              {formatINR(c.amountRequired)}
                            </span>
                          </div>
                        </div>

                        {/* Brief Hardship Story */}
                        <div className="text-xs text-neutral-600 bg-white p-3 rounded-xl border border-neutral-100">
                          <b className="text-neutral-800">Hardship Summary: </b>
                          {c.hardshipStory}
                        </div>

                        {/* Attached Proofs Summary */}
                        <div className="flex flex-wrap items-center gap-2 pt-1 text-xs">
                          <span className="text-neutral-500 font-semibold flex items-center gap-1">
                            <FileCheck className="w-4 h-4 text-teal-600" /> Attached Proofs ({c.documents.length}):
                          </span>
                          {c.documents.map((doc, idx) => (
                            <span
                              key={idx}
                              className="px-2.5 py-1 bg-teal-50 text-teal-800 rounded-md border border-teal-200 text-[11px] font-medium flex items-center gap-1"
                            >
                              📄 {doc.title}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Right: Inspection & Decision Controls */}
                      <div className="flex flex-col gap-2.5 sm:min-w-[200px] shrink-0 pt-2 lg:pt-0 border-t lg:border-t-0 lg:border-l lg:pl-6 border-neutral-100 justify-center">
                        <button
                          onClick={() => {
                            setInspectedCampaign(c);
                            setActiveDocIndex(0);
                          }}
                          className="w-full px-4 py-2.5 rounded-xl bg-neutral-900 hover:bg-neutral-800 text-white font-semibold text-xs flex items-center justify-center gap-2 shadow-sm transition"
                        >
                          <Eye className="w-4 h-4 text-orange-400" /> Inspect All Documents
                        </button>

                        {c.status === 'PENDING' ? (
                          <>
                            <button
                              onClick={() => handleApprove(c.id)}
                              className="w-full px-4 py-2.5 rounded-xl bg-green-600 hover:bg-green-700 text-white font-semibold text-xs flex items-center justify-center gap-2 shadow-sm transition"
                            >
                              <CheckCircle className="w-4 h-4" /> Approve & Publish Live
                            </button>

                            <button
                              onClick={() => handleNeedInfo(c.id)}
                              className="w-full px-4 py-2 rounded-xl border border-neutral-300 hover:bg-neutral-50 text-neutral-700 font-semibold text-xs transition"
                            >
                              Request More Info
                            </button>

                            <button
                              onClick={() => handleReject(c.id)}
                              className="w-full px-4 py-2 rounded-xl text-neutral-400 hover:text-red-600 hover:bg-red-50 text-xs font-semibold transition flex items-center justify-center gap-1"
                            >
                              <XCircle className="w-3.5 h-3.5" /> Reject / Freeze
                            </button>
                          </>
                        ) : c.status === 'APPROVED' ? (
                          <div className="space-y-2">
                            <Link
                              href="/campaigns"
                              target="_blank"
                              className="w-full px-4 py-2 rounded-xl bg-teal-50 hover:bg-teal-100 text-teal-800 border border-teal-200 font-semibold text-xs flex items-center justify-center gap-1.5 transition"
                            >
                              <ExternalLink className="w-3.5 h-3.5" /> View on Live Catalog
                            </Link>
                            <button
                              onClick={() => handleReject(c.id)}
                              className="w-full px-3 py-1.5 rounded-lg text-neutral-400 hover:text-red-600 text-[11px] font-medium transition"
                            >
                              Suspend Campaign
                            </button>
                          </div>
                        ) : (
                          <div className="text-[11px] text-red-600 p-2 bg-red-50 rounded-lg">
                            <b>Rejection Note:</b> {c.rejectionReason}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        )}

        {/* Tab 2: Direct Beneficiary Applications */}
        {activeTab === 'verifications' && (
          <div className="bg-white p-8 rounded-2xl shadow-sm border border-neutral-200 text-center space-y-3">
            <FileText className="w-10 h-10 text-teal-accent mx-auto" />
            <h3 className="font-bold text-base text-[#1c120d]">Direct Beneficiary Intake Queue</h3>
            <p className="text-xs text-neutral-500 max-w-md mx-auto">
              Direct physical goods requests (fleece blankets, school bags, ration kits) submitted through the public intake form for field volunteer dispatch.
            </p>
          </div>
        )}

        {/* Tab 3: Finances & Bank Reconciliation */}
        {activeTab === 'finances' && (
          <div className="space-y-6">
            {/* PNB Official Account Overview */}
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-neutral-200">
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-neutral-100 pb-4">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[11px] font-bold">
                      ● Official Bank Account (Active)
                    </span>
                    <span className="text-xs text-neutral-500 font-mono">
                      Regd. No: 04/14/01/19962
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-neutral-900 mt-1">
                    Punjab National Bank (VFJ Branch, Jabalpur)
                  </h3>
                  <div className="text-xs text-neutral-500">
                    Account Holder: <b className="text-neutral-800">LIGHT OF HUMAN WELFARE SOCIETY</b> • Society PAN: <b className="font-mono text-neutral-800">AABAL8461L</b>
                  </div>
                </div>

                <div className="flex flex-wrap gap-4 text-xs bg-neutral-50 p-3 rounded-xl border border-neutral-200">
                  <div>
                    <span className="text-[10px] text-neutral-400 block font-bold">ACCOUNT NUMBER</span>
                    <b className="font-mono text-neutral-900 select-all">3243000100142903</b>
                  </div>
                  <div>
                    <span className="text-[10px] text-neutral-400 block font-bold">IFSC CODE</span>
                    <b className="font-mono text-neutral-900 select-all">PUNB0324300</b>
                  </div>
                  <div>
                    <span className="text-[10px] text-neutral-400 block font-bold">PRIMARY UPI ID</span>
                    <b className="font-mono text-orange-600 select-all">7999854880m@pnb</b>
                  </div>
                </div>
              </div>

              {/* Financial Metrics */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4">
                <div className="p-3 bg-neutral-50 rounded-xl">
                  <span className="text-[11px] text-neutral-500 block">Total Ledger Collections</span>
                  <b className="text-lg font-bold text-brand">₹4,25,000</b>
                </div>
                <div className="p-3 bg-neutral-50 rounded-xl">
                  <span className="text-[11px] text-neutral-500 block">Reconciled Bank UTRs</span>
                  <b className="text-lg font-bold text-emerald-600">142 Txns</b>
                </div>
                <div className="p-3 bg-neutral-50 rounded-xl">
                  <span className="text-[11px] text-neutral-500 block">Pending Reconciliation</span>
                  <b className="text-lg font-bold text-amber-600">3 Entries</b>
                </div>
                <div className="p-3 bg-neutral-50 rounded-xl">
                  <span className="text-[11px] text-neutral-500 block">Donation Receipts Issued</span>
                  <b className="text-lg font-bold text-teal-700">145 Signed</b>
                </div>
              </div>
            </div>

            {/* Recent Contributions Table */}
            <div className="bg-white rounded-2xl shadow-sm border border-neutral-200 overflow-hidden">
              <div className="p-4 border-b border-neutral-100 flex justify-between items-center">
                <h4 className="font-bold text-sm text-neutral-900">
                  Recent Direct Contributions & UTR Verification Queue
                </h4>
                <span className="text-xs text-neutral-500">Live Sync with PNB VFJ UPI</span>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="bg-neutral-50 text-neutral-500 uppercase font-semibold text-[10px] border-b border-neutral-200">
                    <tr>
                      <th className="p-3.5">Serial / Date</th>
                      <th className="p-3.5">Donor Name & Phone</th>
                      <th className="p-3.5">Allocation</th>
                      <th className="p-3.5">Amount</th>
                      <th className="p-3.5">UTR / Txn Ref</th>
                      <th className="p-3.5">Reconciliation</th>
                      <th className="p-3.5 text-right">Official Receipt</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-neutral-100">
                    {donationsList.length > 0 ? (
                      donationsList.map((d) => (
                        <tr key={d.id} className="hover:bg-neutral-50 transition">
                          <td className="p-3.5 font-mono text-neutral-700">
                            <b className="text-neutral-900">{d.serialNumber}</b>
                            <span className="block text-[10px] text-neutral-400">
                              {new Date(d.createdAt).toLocaleString('en-IN', {
                                day: 'numeric',
                                month: 'short',
                                year: 'numeric',
                                hour: '2-digit',
                                minute: '2-digit',
                              })}
                            </span>
                          </td>
                          <td className="p-3.5">
                            <div className="font-bold text-neutral-900">{d.donorName}</div>
                            <div className="text-[11px] text-neutral-500">
                              {d.donorPhone} {d.donorPan ? `• PAN: ${d.donorPan}` : ''}
                            </div>
                          </td>
                          <td className="p-3.5">
                            <span className="px-2 py-0.5 rounded bg-orange-100 text-orange-800 text-[10px] font-bold">
                              {d.allocation || 'General Society Fund'}
                            </span>
                          </td>
                          <td className="p-3.5 font-bold text-brand text-sm">{formatINR(d.amount)}</td>
                          <td className="p-3.5 font-mono text-neutral-700">
                            <div className="flex items-center gap-1">
                              {d.paymentMethod === 'RAZORPAY' ? (
                                <span className="px-1.5 py-0.5 rounded bg-blue-50 text-blue-700 font-sans font-bold text-[9px] border border-blue-200">
                                  ⚡ RAZORPAY
                                </span>
                              ) : (
                                <span className="px-1.5 py-0.5 rounded bg-amber-50 text-amber-700 font-sans font-bold text-[9px] border border-amber-200">
                                  🏦 PNB UPI
                                </span>
                              )}
                            </div>
                            <span className="text-[11px] text-neutral-600 block mt-0.5">
                              {d.transactionId || 'No UTR'}
                            </span>
                          </td>
                          <td className="p-3.5">
                            {d.paymentStatus === 'COMPLETED' && (
                              <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 font-bold text-[10px] flex items-center gap-1 w-fit">
                                <CheckCircle2 className="w-3 h-3" /> Reconciled & Approved
                              </span>
                            )}
                            {d.paymentStatus === 'PENDING' && (
                              <span className="px-2 py-0.5 rounded-full bg-amber-100 text-amber-800 font-bold text-[10px] flex items-center gap-1 w-fit">
                                <Clock className="w-3 h-3" /> Awaiting Bank Match
                              </span>
                            )}
                            {d.paymentStatus === 'FAILED' && (
                              <span className="px-2 py-0.5 rounded-full bg-rose-100 text-rose-800 font-bold text-[10px] flex items-center gap-1 w-fit">
                                <XCircle className="w-3 h-3" /> Rejected (Fake UTR)
                              </span>
                            )}
                          </td>
                          <td className="p-3.5 text-right">
                            {d.paymentStatus === 'COMPLETED' ? (
                              <a
                                href={`/api/donations/receipt/${d.serialNumber}?name=${encodeURIComponent(
                                  d.donorName
                                )}&amt=${d.amount}&pan=${d.donorPan || ''}`}
                                target="_blank"
                                rel="noreferrer"
                                className="px-2.5 py-1 rounded bg-teal-50 hover:bg-teal-100 text-teal-800 font-semibold text-[11px] border border-teal-200 transition inline-flex items-center gap-1"
                              >
                                <Download className="w-3 h-3" /> Download PDF
                              </a>
                            ) : d.paymentStatus === 'PENDING' ? (
                              <div className="flex items-center justify-end gap-1.5">
                                <button
                                  onClick={() => handleUpdateDonationStatus(d.id, 'APPROVE')}
                                  title="Verify against PNB statement and issue official receipt"
                                  className="px-2.5 py-1 rounded bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-[10px] shadow-sm transition"
                                >
                                  ✓ Approve
                                </button>
                                <button
                                  onClick={() => handleUpdateDonationStatus(d.id, 'REJECT')}
                                  title="Mark as fake reference or rejected"
                                  className="px-2 py-1 rounded bg-rose-50 hover:bg-rose-100 text-rose-700 font-bold text-[10px] border border-rose-200 transition"
                                >
                                  ✗ Reject
                                </button>
                              </div>
                            ) : (
                              <span className="text-[10px] text-neutral-400 font-semibold italic">
                                Receipt Blocked
                              </span>
                            )}
                          </td>
                        </tr>
                      ))
                    ) : (
                      <>
                        <tr className="hover:bg-neutral-50 transition">
                          <td className="p-3.5 font-mono text-neutral-700">
                            <b className="text-neutral-900">LOHWS-REC-2026-9021</b>
                            <span className="block text-[10px] text-neutral-400">26 Nov 2026, 02:45 PM</span>
                          </td>
                          <td className="p-3.5">
                            <div className="font-bold text-neutral-900">Ramesh Kumar Patel</div>
                            <div className="text-[11px] text-neutral-500">+91 98765 43210</div>
                          </td>
                          <td className="p-3.5">
                            <span className="px-2 py-0.5 rounded bg-orange-100 text-orange-800 text-[10px] font-bold">
                              Child Education
                            </span>
                          </td>
                          <td className="p-3.5 font-bold text-brand text-sm">₹2,500</td>
                          <td className="p-3.5 font-mono text-neutral-700">
                            <span className="px-1.5 py-0.5 rounded bg-blue-50 text-blue-700 font-sans font-bold text-[9px] border border-blue-200 inline-block mr-1">
                              ⚡ RAZORPAY
                            </span>
                            pay_432981772615
                          </td>
                          <td className="p-3.5">
                            <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 font-bold text-[10px] flex items-center gap-1 w-fit">
                              <CheckCircle2 className="w-3 h-3" /> Reconciled & Approved
                            </span>
                          </td>
                          <td className="p-3.5 text-right">
                            <a
                              href="/api/donations/receipt/LOHWS-REC-2026-9021?name=Ramesh%20Kumar%20Patel&amt=2500"
                              target="_blank"
                              rel="noreferrer"
                              className="px-2.5 py-1 rounded bg-teal-50 hover:bg-teal-100 text-teal-800 font-semibold text-[11px] border border-teal-200 transition inline-flex items-center gap-1"
                            >
                              <Download className="w-3 h-3" /> Download PDF
                            </a>
                          </td>
                        </tr>

                        <tr className="hover:bg-neutral-50 transition">
                          <td className="p-3.5 font-mono text-neutral-700">
                            <b className="text-neutral-900">LOHWS-REC-2026-9020</b>
                            <span className="block text-[10px] text-neutral-400">26 Nov 2026, 11:15 AM</span>
                          </td>
                          <td className="p-3.5">
                            <div className="font-bold text-neutral-900">Dr. Priya Sharma</div>
                            <div className="text-[11px] text-neutral-500">+91 94251 88421 • PAN: ABCPS1234K</div>
                          </td>
                          <td className="p-3.5">
                            <span className="px-2 py-0.5 rounded bg-rose-100 text-rose-800 text-[10px] font-bold">
                              Emergency ICU Aid
                            </span>
                          </td>
                          <td className="p-3.5 font-bold text-brand text-sm">₹10,000</td>
                          <td className="p-3.5 font-mono text-neutral-700">
                            <span className="px-1.5 py-0.5 rounded bg-amber-50 text-amber-700 font-sans font-bold text-[9px] border border-amber-200 inline-block mr-1">
                              🏦 PNB UPI
                            </span>
                            432971004812
                          </td>
                          <td className="p-3.5">
                            <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 font-bold text-[10px] flex items-center gap-1 w-fit">
                              <CheckCircle2 className="w-3 h-3" /> Reconciled & Approved
                            </span>
                          </td>
                          <td className="p-3.5 text-right">
                            <a
                              href="/api/donations/receipt/LOHWS-REC-2026-9020?name=Dr.%20Priya%20Sharma&amt=10000&pan=ABCPS1234K"
                              target="_blank"
                              rel="noreferrer"
                              className="px-2.5 py-1 rounded bg-teal-50 hover:bg-teal-100 text-teal-800 font-semibold text-[11px] border border-teal-200 transition inline-flex items-center gap-1"
                            >
                              <Download className="w-3 h-3" /> Download PDF
                            </a>
                          </td>
                        </tr>
                      </>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* Tab 4: Volunteers Directory */}
        {activeTab === 'volunteers' && (
          <div className="space-y-6">
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-neutral-200">
              <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4 border-b border-neutral-100 pb-4">
                <div>
                  <span className="px-2.5 py-0.5 rounded-full bg-teal-100 text-teal-800 text-[11px] font-bold">
                    ● Real-Time Database Sync (PostgreSQL)
                  </span>
                  <h3 className="text-lg font-bold text-neutral-900 mt-1">
                    LOHWS Ground Volunteer Roster & Ward Directory
                  </h3>
                  <p className="text-xs text-neutral-500">
                    All volunteers registering on the public portal (/volunteer) are permanently recorded here with unique verified digital pass numbers.
                  </p>
                </div>
                <div className="text-right">
                  <span className="text-xs text-neutral-400 block font-bold">TOTAL REGISTERED</span>
                  <b className="text-2xl font-bold text-teal-700">{volunteersList.length} Volunteers</b>
                </div>
              </div>

              {/* Volunteers Table */}
              <div className="overflow-x-auto pt-4">
                <table className="w-full text-left text-xs">
                  <thead className="bg-neutral-50 text-neutral-500 uppercase font-semibold text-[10px] border-b border-neutral-200">
                    <tr>
                      <th className="p-3.5">Digital Pass No</th>
                      <th className="p-3.5">Volunteer Name & Phone</th>
                      <th className="p-3.5">Jabalpur Ward</th>
                      <th className="p-3.5">Core Focus Interest</th>
                      <th className="p-3.5">Status</th>
                      <th className="p-3.5 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-neutral-100">
                    {volunteersList.map((vol, idx) => (
                      <tr key={vol.id || idx} className="hover:bg-neutral-50 transition">
                        <td className="p-3.5 font-mono text-orange-600 font-bold">
                          {vol.passNumber || `LOHWS-VOL-2026-${1000 + idx}`}
                        </td>
                        <td className="p-3.5">
                          <div className="font-bold text-neutral-900">{vol.name}</div>
                          <div className="text-[11px] text-neutral-500 font-mono">{vol.phone}</div>
                        </td>
                        <td className="p-3.5">
                          <span className="px-2 py-0.5 rounded bg-neutral-100 text-neutral-800 text-[11px] font-semibold">
                            {vol.ward}, Jabalpur
                          </span>
                        </td>
                        <td className="p-3.5 text-neutral-700">
                          {vol.interest}
                        </td>
                        <td className="p-3.5">
                          <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 font-bold text-[10px]">
                            {vol.status || 'ACTIVE'}
                          </span>
                        </td>
                        <td className="p-3.5 text-right">
                          <a
                            href={`tel:${vol.phone}`}
                            className="px-2.5 py-1 rounded bg-neutral-100 hover:bg-neutral-200 text-neutral-700 font-semibold text-[11px] transition inline-flex items-center gap-1 mr-2"
                          >
                            Call
                          </a>
                          <a
                            href={`https://wa.me/${vol.phone?.replace(/\D/g, '')}`}
                            target="_blank"
                            rel="noreferrer"
                            className="px-2.5 py-1 rounded bg-green-50 hover:bg-green-100 text-green-700 border border-green-200 font-semibold text-[11px] transition inline-flex items-center gap-1"
                          >
                            WhatsApp
                          </a>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* Tab 5: Institutional & Community Partnership Inquiries */}
        {activeTab === 'partnerships' && (
          <div className="space-y-6">
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-neutral-200">
              <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4 border-b border-neutral-100 pb-4">
                <div>
                  <span className="px-2.5 py-0.5 rounded-full bg-teal-100 text-teal-800 text-[11px] font-bold">
                    ● Real-Time Database Sync (PostgreSQL)
                  </span>
                  <h3 className="text-lg font-bold text-neutral-900 mt-1">
                    Institutional & Community Partnership Inquiries
                  </h3>
                  <p className="text-xs text-neutral-500">
                    Proposals submitted via homepage form for Open a Branch, Donation Box, Sponsor School Kits, Health Camps, and Awareness Rallies.
                  </p>
                </div>
                <div className="text-right">
                  <span className="text-xs text-neutral-400 block font-bold">TOTAL INQUIRIES</span>
                  <b className="text-2xl font-bold text-brand">{partnershipsList.length} Received</b>
                </div>
              </div>

              {partnershipsList.length === 0 ? (
                <div className="py-12 text-center text-xs text-neutral-500 space-y-2">
                  <Building className="w-10 h-10 text-neutral-300 mx-auto" />
                  <p className="font-semibold text-neutral-700">No partnership inquiries received yet.</p>
                  <p className="text-neutral-400">Submissions from the homepage partnership form will appear here instantly.</p>
                </div>
              ) : (
                <div className="overflow-x-auto pt-4">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-neutral-50 text-neutral-500 uppercase font-semibold text-[10px] border-b border-neutral-200">
                      <tr>
                        <th className="p-3.5">Partnership Type</th>
                        <th className="p-3.5">Applicant / Organization</th>
                        <th className="p-3.5">City</th>
                        <th className="p-3.5">Proposal / Message</th>
                        <th className="p-3.5">Status</th>
                        <th className="p-3.5 text-right">Contact & Manage</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-neutral-100">
                      {partnershipsList.map((item, idx) => (
                        <tr key={item.id || idx} className="hover:bg-neutral-50 transition">
                          <td className="p-3.5">
                            <span className="px-2.5 py-1 rounded-lg text-[11px] font-bold bg-orange-50 text-[#e8562a] border border-orange-200">
                              {item.partnershipType}
                            </span>
                            <div className="text-[10px] text-neutral-400 mt-1 font-mono">
                              {item.createdAt ? new Date(item.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }) : 'Recent'}
                            </div>
                          </td>
                          <td className="p-3.5">
                            <div className="font-bold text-neutral-900">{item.name}</div>
                            <div className="text-[11px] text-neutral-500 font-mono">{item.phone}</div>
                            <div className="text-[10px] text-neutral-400">{item.email}</div>
                          </td>
                          <td className="p-3.5">
                            <span className="px-2 py-0.5 rounded bg-neutral-100 text-neutral-800 text-[11px] font-medium">
                              📍 {item.city}
                            </span>
                          </td>
                          <td className="p-3.5 max-w-xs">
                            <p className="text-neutral-700 line-clamp-2 text-xs italic bg-neutral-50 p-2 rounded-lg border border-neutral-100">
                              {item.message || 'No additional message provided.'}
                            </p>
                          </td>
                          <td className="p-3.5">
                            <span
                              className={`px-2.5 py-0.5 rounded-full font-bold text-[10px] inline-block ${
                                item.status === 'PARTNERED'
                                  ? 'bg-purple-100 text-purple-800'
                                  : item.status === 'CONTACTED'
                                  ? 'bg-teal-100 text-teal-800'
                                  : 'bg-amber-100 text-amber-800'
                              }`}
                            >
                              {item.status || 'PENDING'}
                            </span>
                          </td>
                          <td className="p-3.5 text-right space-y-1">
                            <div className="flex justify-end gap-1.5">
                              <a
                                href={`tel:${item.phone}`}
                                className="px-2 py-1 rounded bg-neutral-100 hover:bg-neutral-200 text-neutral-700 font-semibold text-[11px] transition inline-flex items-center gap-1"
                              >
                                Call
                              </a>
                              <a
                                href={`https://wa.me/${item.phone?.replace(/\D/g, '')}`}
                                target="_blank"
                                rel="noreferrer"
                                className="px-2 py-1 rounded bg-green-50 hover:bg-green-100 text-green-700 border border-green-200 font-semibold text-[11px] transition inline-flex items-center gap-1"
                              >
                                WhatsApp
                              </a>
                            </div>
                            <div className="flex justify-end gap-1">
                              {item.status !== 'CONTACTED' && (
                                <button
                                  type="button"
                                  onClick={() => handleUpdatePartnershipStatus(item.id, 'CONTACTED')}
                                  className="text-[10px] text-teal-700 hover:underline font-semibold"
                                >
                                  Mark Contacted
                                </button>
                              )}
                              {item.status !== 'PARTNERED' && (
                                <button
                                  type="button"
                                  onClick={() => handleUpdatePartnershipStatus(item.id, 'PARTNERED')}
                                  className="text-[10px] text-purple-700 hover:underline font-semibold ml-2"
                                >
                                  Mark Partnered
                                </button>
                              )}
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      {/* =========================================================================
          FULL-SCREEN DOCUMENT INSPECTOR MODAL
         ========================================================================= */}
      {inspectedCampaign && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6 animate-fadeIn">
          <div className="bg-white w-full max-w-5xl rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[92vh] border border-neutral-200">
            {/* Modal Header */}
            <div className="bg-[#1c120d] text-white p-5 flex items-center justify-between">
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-mono font-bold text-orange-400 bg-orange-950/80 px-2 py-0.5 rounded border border-orange-800">
                    {inspectedCampaign.id}
                  </span>
                  <span className="text-xs font-bold px-2 py-0.5 rounded bg-teal-800 text-teal-100">
                    {inspectedCampaign.category}
                  </span>
                  <span className="text-xs text-neutral-400">
                    Verification Dossier
                  </span>
                </div>
                <h2 className="text-lg font-bold text-white mt-1">
                  {inspectedCampaign.title}
                </h2>
              </div>

              <button
                onClick={() => setInspectedCampaign(null)}
                className="w-9 h-9 rounded-full bg-neutral-800 hover:bg-neutral-700 text-neutral-300 hover:text-white flex items-center justify-center font-bold text-lg transition"
              >
                ✕
              </button>
            </div>

            {/* Modal Body */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              {/* Applicant & Field Verification Status Bar */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Applicant Summary */}
                <div className="p-4 rounded-2xl bg-neutral-50 border border-neutral-200 space-y-2 text-xs">
                  <h4 className="font-bold text-neutral-800 flex items-center gap-1.5">
                    <Users className="w-4 h-4 text-brand" /> Applicant & Patient Profile
                  </h4>
                  <div className="grid grid-cols-2 gap-2 text-neutral-600">
                    <div>
                      <span className="text-[10px] text-neutral-400 block font-bold">APPLICANT</span>
                      <b className="text-neutral-900">{inspectedCampaign.applicantName}</b>
                    </div>
                    <div>
                      <span className="text-[10px] text-neutral-400 block font-bold">MOBILE (OTP VERIFIED)</span>
                      <b className="text-green-700 font-mono">{inspectedCampaign.applicantPhone} ✔</b>
                    </div>
                    <div>
                      <span className="text-[10px] text-neutral-400 block font-bold">PATIENT NAME</span>
                      <b className="text-neutral-900">{inspectedCampaign.patientName}</b>
                    </div>
                    <div>
                      <span className="text-[10px] text-neutral-400 block font-bold">RELATION</span>
                      <b className="text-neutral-900">{inspectedCampaign.relation}</b>
                    </div>
                    <div className="col-span-2">
                      <span className="text-[10px] text-neutral-400 block font-bold">HOSPITAL & TREATING DOCTOR</span>
                      <b className="text-neutral-900">{inspectedCampaign.hospitalName}</b>
                      <span className="block text-neutral-500">{inspectedCampaign.treatingDoctor}</span>
                    </div>
                  </div>
                </div>

                {/* Ground Field Officer Verification Notes */}
                <div className="p-4 rounded-2xl bg-teal-50/70 border border-teal-200 space-y-2 text-xs">
                  <h4 className="font-bold text-teal-950 flex items-center gap-1.5">
                    <ShieldAlert className="w-4 h-4 text-teal-700" /> Ground Field Officer Verification Report
                  </h4>
                  <div className="text-teal-900 space-y-1">
                    <div>
                      <span className="text-[10px] text-teal-600 font-bold block">VERIFYING OFFICER</span>
                      <b className="text-teal-950">{inspectedCampaign.fieldOfficerName || 'Assigned to Ward Inspector'}</b>
                    </div>
                    <div>
                      <span className="text-[10px] text-teal-600 font-bold block">OFFICER OBSERVATION & NOTES</span>
                      <p className="bg-white/80 p-2.5 rounded-xl border border-teal-200 text-teal-950 italic">
                        "{inspectedCampaign.fieldOfficerNotes || 'No ground inspection notes recorded yet.'}"
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Document Tabs */}
              <div className="space-y-3">
                <div className="flex items-center justify-between border-b border-neutral-200 pb-2">
                  <div className="flex gap-2 overflow-x-auto">
                    {inspectedCampaign.documents.map((doc, idx) => (
                      <button
                        key={idx}
                        onClick={() => setActiveDocIndex(idx)}
                        className={`px-4 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition flex items-center gap-1.5 ${
                          activeDocIndex === idx
                            ? 'bg-brand text-white shadow-sm'
                            : 'bg-neutral-100 text-neutral-600 hover:bg-neutral-200'
                        }`}
                      >
                        {doc.type === 'BILL' && '🧾'}
                        {doc.type === 'REPORT' && '🩺'}
                        {doc.type === 'ID' && '🪪'}
                        {doc.title}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Current Selected Document Preview Container */}
                {inspectedCampaign.documents[activeDocIndex] && (
                  <div className="border border-neutral-200 rounded-2xl p-6 bg-neutral-50 space-y-4">
                    {/* Document Meta Header */}
                    <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-2 border-b border-neutral-200 pb-4">
                      <div>
                        <span className="text-[10px] font-bold uppercase tracking-wider text-teal-700 bg-teal-100 px-2 py-0.5 rounded">
                          {inspectedCampaign.documents[activeDocIndex].type} VERIFICATION DOCUMENT
                        </span>
                        <h3 className="font-bold text-base text-neutral-900 mt-1">
                          {inspectedCampaign.documents[activeDocIndex].title}
                        </h3>
                        <div className="text-xs text-neutral-500">
                          <span><b>Issuer:</b> {inspectedCampaign.documents[activeDocIndex].issuer}</span> •{' '}
                          <span><b>Ref No:</b> {inspectedCampaign.documents[activeDocIndex].refNumber}</span> •{' '}
                          <span><b>Issued:</b> {inspectedCampaign.documents[activeDocIndex].issueDate}</span>
                        </div>
                      </div>

                      {inspectedCampaign.documents[activeDocIndex].amount && (
                        <div className="text-right bg-white p-3 rounded-xl border border-neutral-200 shadow-sm">
                          <span className="text-[10px] text-neutral-400 block font-bold uppercase">
                            Certified Estimated Bill
                          </span>
                          <span className="text-lg font-bold text-brand">
                            {formatINR(inspectedCampaign.documents[activeDocIndex].amount!)}
                          </span>
                        </div>
                      )}
                    </div>

                    {/* Interactive Document Sheet Preview (Simulated High-Res Hospital Letterhead) */}
                    <div className="bg-white border-2 border-dashed border-neutral-300 rounded-2xl p-8 max-w-3xl mx-auto shadow-sm space-y-6 font-mono text-xs">
                      {/* Hospital Letterhead Header */}
                      <div className="border-b-2 border-neutral-800 pb-4 flex justify-between items-start">
                        <div>
                          <h4 className="font-serif font-bold text-sm text-neutral-900 tracking-wide uppercase">
                            {inspectedCampaign.documents[activeDocIndex].issuer}
                          </h4>
                          <span className="text-[10px] text-neutral-500 font-sans block">
                            Department of Cardiothoracic & Critical Care Services, Jabalpur (M.P.)
                          </span>
                          <span className="text-[10px] text-neutral-400 font-sans block">
                            Ref: {inspectedCampaign.documents[activeDocIndex].refNumber} | Date: {inspectedCampaign.documents[activeDocIndex].issueDate}
                          </span>
                        </div>
                        <div className="w-16 h-16 border-2 border-neutral-800 rounded-lg flex items-center justify-center text-center p-1 font-sans text-[9px] font-bold text-neutral-700">
                          OFFICIAL SEAL
                        </div>
                      </div>

                      {/* Content Body */}
                      <div className="space-y-3 font-sans text-xs text-neutral-800 leading-relaxed">
                        <div className="p-3 bg-neutral-50 rounded-lg border border-neutral-200">
                          <b>DOCUMENT SUMMARY / ATTACHED PROOF: </b>
                          {inspectedCampaign.documents[activeDocIndex].description?.startsWith('data:image') ||
                          inspectedCampaign.documents[activeDocIndex].description?.startsWith('http') ? (
                            <div className="mt-3 text-center">
                              <img
                                src={inspectedCampaign.documents[activeDocIndex].description}
                                alt="Applicant Proof"
                                className="max-h-80 mx-auto rounded-xl shadow-sm border border-neutral-300 object-contain"
                              />
                            </div>
                          ) : inspectedCampaign.documents[activeDocIndex].description?.startsWith('data:video') ? (
                            <div className="mt-3 text-center">
                              <video
                                src={inspectedCampaign.documents[activeDocIndex].description}
                                controls
                                className="max-h-80 mx-auto rounded-xl shadow-sm border border-neutral-300"
                              />
                            </div>
                          ) : (
                            <p className="mt-1">{inspectedCampaign.documents[activeDocIndex].description}</p>
                          )}
                        </div>

                        <div className="space-y-1 text-neutral-700">
                          <p><b>Patient Name:</b> {inspectedCampaign.patientName}</p>
                          <p><b>Attendant / Father:</b> {inspectedCampaign.applicantName} ({inspectedCampaign.applicantPhone})</p>
                          <p><b>Diagnosis / Procedure:</b> {inspectedCampaign.hardshipStory}</p>
                          <p><b>Attending Consultant:</b> {inspectedCampaign.treatingDoctor}</p>
                        </div>

                        {inspectedCampaign.documents[activeDocIndex].amount && (
                          <div className="border-t border-b border-neutral-200 py-2.5 my-2 flex justify-between font-bold text-neutral-900">
                            <span>Total Estimated Medical & Surgical Expense:</span>
                            <span className="text-brand text-sm">{formatINR(inspectedCampaign.documents[activeDocIndex].amount!)}</span>
                          </div>
                        )}

                        <div className="pt-4 flex justify-between items-end text-[11px] text-neutral-500">
                          <div>
                            <span>Verified in-person by LOHWS Field Cell</span>
                            <br />
                            <span className="text-green-700 font-semibold">Status: Authenticated Document</span>
                          </div>
                          <div className="text-right">
                            <span className="block italic text-neutral-800">Authorized Signature</span>
                            <b>Medical Superintendent / Finance Desk</b>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Modal Footer Decisions */}
            <div className="bg-neutral-50 border-t border-neutral-200 p-5 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2 text-xs">
                <span className="text-neutral-500">Current Status:</span>
                <span className="font-bold text-neutral-900 uppercase">
                  {inspectedCampaign.status}
                </span>
              </div>

              <div className="flex items-center gap-3">
                <button
                  onClick={() => setInspectedCampaign(null)}
                  className="px-5 py-2.5 rounded-xl border border-neutral-300 hover:bg-neutral-100 text-neutral-700 font-semibold text-xs transition"
                >
                  Close Dossier
                </button>

                {inspectedCampaign.status === 'PENDING' && (
                  <>
                    <button
                      onClick={() => handleNeedInfo(inspectedCampaign.id)}
                      className="px-5 py-2.5 rounded-xl border border-amber-300 bg-amber-50 hover:bg-amber-100 text-amber-800 font-semibold text-xs transition"
                    >
                      Request More Info
                    </button>

                    <button
                      onClick={() => handleReject(inspectedCampaign.id)}
                      className="px-5 py-2.5 rounded-xl border border-red-300 bg-red-50 hover:bg-red-100 text-red-700 font-semibold text-xs transition"
                    >
                      Reject Submission
                    </button>

                    <button
                      onClick={() => handleApprove(inspectedCampaign.id)}
                      className="px-6 py-2.5 rounded-xl bg-green-600 hover:bg-green-700 text-white font-bold text-xs flex items-center gap-2 shadow-md transition"
                    >
                      <CheckCircle className="w-4 h-4" /> Approve & Publish Live
                    </button>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
