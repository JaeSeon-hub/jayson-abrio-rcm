import React, { useState, useEffect } from 'react';
import {
  ShieldCheck,
  CheckCircle2,
  ArrowRight,
  Calendar,
  Mail,
  Phone,
  Send,
  ChevronLeft,
  ChevronRight,
  BookOpen,
  X,
  FileText,
  Download,
  TrendingUp,
  Quote,
  Cpu,
  FileSpreadsheet,
  Lock,
  Sparkles,
} from 'lucide-react';

// ============================================================================
// DATA: 5 HEALTHCARE PROVIDER LINES OF BUSINESS
// ============================================================================
const HEALTHCARE_LOBS = [
  {
    id: 'claims',
    code: 'LOB 01',
    title: 'Claims Management & Denial Resolution',
    tagline: 'End-to-end clean claim lifecycle, CARC/RARC root-cause audits & appeals',
    metric: '99.2% Clean Claim Rate',
    summary:
      'Extensive provider-side expertise managing high-volume medical claims across 90% of US commercial payers. Experienced leading a team of 10 Claims specialists as SME & Team Leader—resolving complex rejections, corrected claims, timely filing disputes, and medical necessity appeals.',
    deliverables: [
      'Scrubbing CMS-1500 & UB-04 claims for CPT, ICD-10, modifier, and POS accuracy prior to clearinghouse submission',
      'Root-cause analysis & appeal packet assembly for CO-16, CO-197, CO-29, CO-50, and PR-1/2/3 adjustments',
      'AR aging follow-up (30/60/90/120+ days) via payer portals and provider rep escalations',
      'Daily QA audits, coaching calibrations, and SOP playbooks built from Team Leader & SME experience',
    ],
    portals: ['Availity', 'UHC Provider', 'Evernorth', 'BCBS of CA', 'NaviNet'],
  },
  {
    id: 'eligibility',
    code: 'LOB 02',
    title: 'Insurance Eligibility & Benefits Verification',
    tagline: 'Real-time coverage checks, deductible/OOP breakdown & COB validation',
    metric: '100% Pre-Visit Verification',
    summary:
      'Preventing front-end claim denials before the patient ever steps into the clinic or joins a telehealth session. Deep familiarity verifying active commercial plans, behavioral health carve-outs, and coordination of benefits.',
    deliverables: [
      'Same-day & 72-hour advance verification of active policy status, effective dates, and plan exclusions',
      'Accurate calculation of remaining deductibles, copays, coinsurance %, and out-of-pocket maximums',
      'In-network vs. out-of-network benefit checks and secondary payer Coordination of Benefits (COB)',
      'Clear EHR financial notes so front-desk teams collect accurate patient responsibility upfront',
    ],
    portals: ['Availity', 'UHC Provider', 'Evernorth', 'BCBS of CA', 'NaviNet'],
  },
  {
    id: 'auth',
    code: 'LOB 03',
    title: 'Prior Authorizations & Referrals',
    tagline: 'Timely clinical auth submissions, status tracking & renewal alerts',
    metric: '48-Hr Avg Auth Turnaround',
    summary:
      'Zero missed revenue from unapproved visits or expired authorization windows. Managing initial prior auth requests, clinical documentation uploads, peer-to-peer scheduling, and unit-exhaustion tracking.',
    deliverables: [
      'Determining CPT-specific prior authorization & referral requirements across US commercial plans',
      'Submitting clinical notes, treatment plans, and medical necessity forms via payer portals',
      'Proactive tracking of approved visit units and expiration dates to trigger timely re-authorizations',
      'Immediate escalation of pended or denied auth requests to prevent treatment interruption',
    ],
    portals: ['Availity', 'Evernorth', 'UHC Provider', 'BCBS of CA', 'NaviNet'],
  },
  {
    id: 'cashposting',
    code: 'LOB 04',
    title: 'Cash Posting (EOB / ERA / EDI 835)',
    tagline: 'Zero-variance remittance reconciliation across clearinghouses & payer portals',
    metric: '$0.00 Daily Variance',
    summary:
      'Precision payment posting across automated EDI 835 files, electronic remittance advice (ERA), and manual paper/PDF EOBs—ensuring contractual adjustments, takebacks, and patient balances are balanced to the penny.',
    deliverables: [
      'Downloading, parsing, and posting EDI 835 / ERA files and line-item manual EOBs into Practice Management systems',
      'Validating contracted fee schedules, CO-45 contractual write-offs, recoupments, and sequestration adjustments',
      'Matching EFT bank deposits against remittance batch totals for daily end-of-day reconciliation',
      'Flagging underpayments and zero-pay lines immediately into the denial recovery queue',
    ],
    portals: ['Zelis', 'Payspan', 'Optum Pay', 'UHC Portal', 'Echo Health', 'InstaMed'],
  },
  {
    id: 'vcc',
    code: 'LOB 05',
    title: 'Virtual Card (VCC) & Stripe Payment Posting',
    tagline: 'Multi-payer single-use virtual card processing & merchant batch settlement',
    metric: 'Same-Day VCC Settlement',
    summary:
      'Specialized hands-on experience processing single-use Virtual Credit Cards (VCC) issued by multiple US health insurers through Stripe, reconciling merchant payouts with EOB line items without batch discrepancies.',
    deliverables: [
      'Retrieving single-use payer virtual card credentials from EOBs, fax remittances, and payer portals',
      'Processing multi-payer virtual card payments accurately via Stripe terminal/dashboard',
      'Cross-matching Stripe payout batches against patient-level EOBs across UHC, Optum, Aetna, Cigna, and BCBS plans',
      'Maintaining clean audit trails for merchant fees, split payments, and multi-claim remittances',
    ],
    portals: ['Stripe VCC', 'Optum Pay', 'Zelis', 'Echo Health', 'InstaMed', 'Payspan'],
  },
];

const CASE_STUDIES = [
  {
    tag: 'CLAIMS & QA LEADERSHIP',
    metric: '99.2%',
    title: 'First-Pass Clean Claim Rate',
    context: '10-Specialist Claims Team • Multi-State Commercial Payers',
    detail:
      'Standardized pre-submission CPT/modifier scrubbing checklists and daily QA calibrations as Claims SME & Team Leader—cutting front-end clearinghouse rejections across UHC, Aetna, Cigna, and BCBS.',
  },
  {
    tag: 'AR AGING RECOVERY',
    metric: '-34%',
    title: 'Reduction in >90-Day Aged AR',
    context: 'High-Volume Outpatient & Behavioral Health Accounts',
    detail:
      'Executed structured 30/60/90+ aging workqueues targeting CO-16, CO-197, and CO-29 denials—converting stalled commercial balances into settled EFT/ERA reimbursements.',
  },
  {
    tag: 'REMITTANCE & STRIPE VCC',
    metric: '$0.00',
    title: 'Unreconciled Daily Batch Variance',
    context: 'EDI 835, Zelis, Payspan, Optum Pay & Stripe VCC',
    detail:
      'Reconciled daily multi-payer virtual card charges on Stripe alongside automated ERA/835 and manual EOB postings with full line-item CO-45 and patient responsibility accuracy.',
  },
  {
    tag: 'AUTHORIZATIONS & ELIGIBILITY',
    metric: '< 48 Hrs',
    title: 'Prior Auth & Benefits Turnaround',
    context: 'Availity, Evernorth, NaviNet & Commercial Portals',
    detail:
      'Eliminated unapproved-visit write-offs by verifying active deductibles/COB 72 hours ahead of service and tracking remaining authorized visit units proactively.',
  },
];

const SYSTEMS_MATRIX = [
  {
    category: 'EHR & Practice Management Fluency',
    icon: Cpu,
    items: [
      'eClinicalWorks (eCW)',
      'Athenahealth',
      'Kareo / Tebra',
      'NextGen Healthcare',
      'AdvancedMD',
      'DrChrono',
      'SimplePractice',
      'Office Ally / Practice Mate',
    ],
  },
  {
    category: 'Coding, Billing & ANSI X12 Standards',
    icon: FileSpreadsheet,
    items: [
      'CMS-1500 & UB-04',
      'ICD-10-CM Diagnosis',
      'CPT-4 & HCPCS Level II',
      'Modifiers (25, 59, 95, GT, GQ)',
      'ANSI X12 837P / 835 ERA',
      '270/271 Eligibility & 277CA',
      'CARC / RARC Denial Codes',
      'COB & Fee Schedule Audits',
    ],
  },
  {
    category: 'HIPAA Governance & Remote Security',
    icon: Lock,
    items: [
      'HIPAA Privacy & Security',
      'BAA & NDA Compliance',
      'Encrypted VPN & 2FA Access',
      'Clean-Desk PHI Protocol',
      'Audit-Ready Documentation',
      'US EST / PST Shift Coverage',
    ],
  },
];

const ENGAGEMENT_MODELS = [
  {
    badge: 'MOST POPULAR FOR CLINICS',
    title: 'Dedicated Full-Time Medical VA & RCM Specialist',
    schedule: '40 Hrs / Week • US EST or PST Aligned',
    description:
      'Complete daily ownership of your clinic’s end-to-end revenue cycle—from pre-visit eligibility and prior auths to clean claims, denial appeals, and daily EDI 835 / Stripe VCC cash posting.',
    highlights: [
      'Dedicated single-client focus during exact US clinic hours',
      'End-to-end coverage across all 5 Healthcare Provider LOBs',
      'Daily EOD production summary & cash reconciliation tracker',
    ],
  },
  {
    badge: 'TARGETED CASH ACCELERATION',
    title: 'Part-Time AR, Denial Recovery & Cash Posting Lead',
    schedule: '20 Hrs / Week • Flexible US Overlap',
    description:
      'Ideal for growing practices or billing agencies needing an experienced SME to clear aged >60/90-day AR backlogs, resolve stubborn CARC denials, or balance Stripe VCC & ERA remittances.',
    highlights: [
      'Rapid audit & cleanup of aging commercial insurance claims',
      'Zero-variance EOB/ERA/835 & multi-payer VCC settlement',
      'Immediate plug-in with zero hand-holding required',
    ],
  },
  {
    badge: 'FOR BILLING AGENCIES & TEAMS',
    title: 'Claims QA & RCM Team Lead Consultant',
    schedule: 'Project-Based or Retainer Advisory',
    description:
      'Leverage my experience leading a 10-specialist Claims team to audit billing workflows, build payer-specific SOP playbooks, and train junior VAs on 90% of US commercial payers.',
    highlights: [
      'Pre-submission claim QA audits to boost clean claim rates',
      'Custom SOP playbooks for Availity, UHC, Evernorth & BCBS',
      'Root-cause denial trend reporting & staff calibration',
    ],
  },
];

const ENDORSEMENTS = [
  {
    quote:
      'Jayson was our go-to Subject Matter Expert whenever complex commercial payer rejections or EDI 835 variances hit the floor. Leading a 10-specialist Claims team, he consistently kept quality scores above 99%.',
    author: 'Operations Delivery Manager',
    role: 'US Healthcare Provider BPO Account',
  },
  {
    quote:
      'Rarely do you find a specialist equally comfortable navigating Availity and Evernorth for prior authorizations as they are reconciling multi-payer Stripe virtual cards and Zelis remittances down to the penny.',
    author: 'Senior RCM Process Lead',
    role: 'Commercial Claims & Cash Posting Division',
  },
  {
    quote:
      'Since 2014, Jayson has demonstrated rock-solid US shift dependability, clear written documentation, and zero-shortcut HIPAA discipline. Any US clinic onboarding him gains an immediate operational leader.',
    author: 'Account Quality & Training Supervisor',
    role: 'Healthcare Provider Operations',
  },
];

const REMITTANCE_BATCHES = [
  {
    id: 'REM-835-904',
    channel: 'EDI 835 / ERA',
    payer: 'UnitedHealthcare / Optum Pay',
    billed: '$4,850.00',
    paid: '$3,640.00',
    adj: 'CO-45 ($930) | PR-2 ($280)',
    variance: '$0.00',
    status: 'Posted',
  },
  {
    id: 'VCC-STR-418',
    channel: 'Virtual Card (Stripe)',
    payer: 'Aetna Commercial (Zelis VCC)',
    billed: '$2,160.00',
    paid: '$1,840.00',
    adj: 'CO-45 ($320) | PR-1 ($0)',
    variance: '$0.00',
    status: 'Settled',
  },
  {
    id: 'VCC-STR-422',
    channel: 'Virtual Card (Stripe)',
    payer: 'Evernorth / Cigna (Echo VCC)',
    billed: '$3,400.00',
    paid: '$2,650.00',
    adj: 'CO-45 ($510) | PR-3 ($240)',
    variance: '$0.00',
    status: 'Settled',
  },
  {
    id: 'EOB-MAN-119',
    channel: 'Manual EOB',
    payer: 'BCBS of California (Payspan)',
    billed: '$1,950.00',
    paid: '$1,620.00',
    adj: 'CO-45 ($330) | Ded. Met',
    variance: '$0.00',
    status: 'Posted',
  },
];

const DENIAL_CODES = [
  {
    code: 'CO-197',
    label: 'Precertification / Authorization Absent',
    rootCause:
      'Service billed without active prior authorization number on file or visit exceeded approved unit count.',
    resolution:
      'Audit payer portal (Availity/Evernorth/UHC) for retro-auth eligibility, attach approved auth reference in Box 23, or submit clinical medical necessity reconsideration within payer window.',
  },
  {
    code: 'CO-16',
    label: 'Claim Lacks Information / Submission Error',
    rootCause:
      'Missing rendering NPI, invalid modifier pairing, or mismatched subscriber group ID.',
    resolution:
      'Cross-verify eligibility snapshot against CMS-1500 fields, append corrected modifier/NPI, and transmit corrected claim (Frequency Code 7) electronically.',
  },
  {
    code: 'CO-29',
    label: 'Time Limit for Filing Has Expired',
    rootCause:
      'Payer rejected claim past timely filing threshold despite prior clearinghouse transmission.',
    resolution:
      'Pull initial clearinghouse 277CA acceptance timestamp as proof of timely submission and file formal timely-filing appeal via payer dispute portal.',
  },
  {
    code: 'PR-1 / PR-2',
    label: 'Deductible / Coinsurance Allocation Audit',
    rootCause:
      'Payer applied remaining balance to patient deductible/coinsurance; requires verification against secondary plan.',
    resolution:
      'Validate benefits accumulation on payer portal; if secondary coverage exists, generate secondary claim with primary EOB/835 attached, else release accurate patient statement.',
  },
];

const SKILL_PILLS = [
  'Claims Scrubbing & Appeals',
  'EDI 835 / ERA Auto-Posting',
  'Stripe Virtual Card Posting',
  'Prior Authorizations',
  'Real-Time Eligibility (270/271)',
  'SME & Team Leadership (10 Staff)',
  'Availity & NaviNet',
  'Zelis • Payspan • Optum Pay',
  'UHC • Evernorth • BCBS CA',
  'Echo Health & InstaMed',
  'AR Aging Recovery',
  'HIPAA-Compliant SOPs',
];

const TOC_CHAPTERS = [
  { label: '01. Executive Profile & Core KPIs', spread: 1, pages: '01–02' },
  { label: '02. Claims, Eligibility & Prior Auths', spread: 2, pages: '03–04' },
  { label: '03. Cash Posting (835) & Stripe VCC', spread: 3, pages: '05–06' },
  { label: '04. RCM Case Wins & EHR/HIPAA Stack', spread: 4, pages: '07–08' },
  { label: '05. 2014–Present Career & Toolkit', spread: 5, pages: '09–10' },
  { label: '06. Live Remittance & Denial Lab', spread: 6, pages: '11–12' },
  { label: '07. VA Models, SME Edge & Reviews', spread: 7, pages: '13–14' },
  { label: '08. Direct Contact & Discovery Desk', spread: 8, pages: '15–16' },
];

const getUpcomingBusinessDays = (count = 7) => {
  const days = [];
  const d = new Date();
  d.setDate(d.getDate() + 1);
  while (days.length < count) {
    const dayOfWeek = d.getDay();
    if (dayOfWeek !== 0 && dayOfWeek !== 6) {
      days.push({
        iso: d.toISOString().split('T')[0],
        weekday: d.toLocaleDateString('en-US', { weekday: 'short' }),
        monthDay: d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
        fullLabel: d.toLocaleDateString('en-US', {
          weekday: 'long',
          month: 'short',
          day: 'numeric',
        }),
      });
    }
    d.setDate(d.getDate() + 1);
  }
  return days;
};

const TIME_SLOTS_BY_TZ = {
  EST: ['9:00 AM', '9:30 AM', '10:30 AM', '11:30 AM', '1:00 PM', '2:00 PM'],
  PST: ['8:00 AM', '8:30 AM', '9:30 AM', '10:30 AM', '12:00 PM', '1:00 PM'],
};

// Reusable Page Shell with Spine Shadow & Page Number
function DossierPage({ pageNum, sectionLabel, side = 'right', children }) {
  return (
    <div
      className={`relative w-full h-full bg-[#0E1C30] text-[#F4F1EA] flex flex-col justify-between p-6 sm:p-7 xl:p-8 overflow-hidden ${
        side === 'left'
          ? 'rounded-l-2xl border-r border-[#27446E]/80'
          : 'rounded-r-2xl border-l border-[#27446E]/80'
      }`}
    >
      {/* Realistic Spine Shadow */}
      <div
        className={`pointer-events-none absolute inset-y-0 w-10 z-20 ${
          side === 'left'
            ? 'right-0 bg-gradient-to-l from-black/45 to-transparent'
            : 'left-0 bg-gradient-to-r from-black/45 to-transparent'
        }`}
      />

      {/* Top Running Header */}
      <div className="flex items-center justify-between pb-2.5 mb-3 border-b border-[#27446E]/70 text-[10px] font-mono uppercase tracking-[0.18em] text-[#9AA6B8] shrink-0">
        <span className="text-[#DFB874]">{sectionLabel}</span>
        <span>JAYSON ABRIO • RCM DOSSIER</span>
      </div>

      {/* Scrollable Inner Content */}
      <div className="flex-1 overflow-y-auto page-scroll pr-1.5 relative z-10 flex flex-col">
        {children}
      </div>

      {/* Footer Page Folio */}
      <div className="flex items-center justify-between pt-2.5 mt-3 border-t border-[#27446E]/60 text-[10px] font-mono text-[#9AA6B8] shrink-0">
        <span>HIPAA &amp; BAA COMPLIANT</span>
        <span className="text-[#DFB874] font-bold">
          PAGE {String(pageNum).padStart(2, '0')} / 16
        </span>
      </div>
    </div>
  );
}

export default function App() {
  // Spread 0 = Closed Front Cover; Spreads 1..8 = Pages 1-2 through 15-16
  const [spread, setSpread] = useState(0);
  const [prevSpread, setPrevSpread] = useState(0);
  const [mobilePage, setMobilePage] = useState(0); // 0 = Cover, 1..16 = Pages

  const goToSpread = (next) => {
    const clamped = Math.max(0, Math.min(8, next));
    if (clamped === spread) return;
    setPrevSpread(spread);
    setSpread(clamped);
  };

  // Reset prevSpread after the smooth flip + cascade finishes
  useEffect(() => {
    if (prevSpread === spread) return;
    const pagesTurned = Math.abs(spread - prevSpread);
    const totalMs = 1050 + pagesTurned * 75;
    const timer = setTimeout(() => setPrevSpread(spread), totalMs);
    return () => clearTimeout(timer);
  }, [spread, prevSpread]);

  // Interactive Lab & UI States
  const [remitFilter, setRemitFilter] = useState('ALL');
  const [selectedDenial, setSelectedDenial] = useState(DENIAL_CODES[0]);
  const [copiedField, setCopiedField] = useState('');
  const [bookingOpen, setBookingOpen] = useState(false);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [formSent, setFormSent] = useState(false);
  const [modalSent, setModalSent] = useState(false);

  // Booking Modal State
  const availableDates = getUpcomingBusinessDays(7);
  const [bookingName, setBookingName] = useState('');
  const [bookingCompany, setBookingCompany] = useState('');
  const [bookingTz, setBookingTz] = useState('EST');
  const [bookingTopic, setBookingTopic] = useState('Claims & Denial Management');
  const [selectedDate, setSelectedDate] = useState(availableDates[0]?.iso || '');
  const [selectedTime, setSelectedTime] = useState('9:30 AM');

  // Keyboard Arrow Navigation
  useEffect(() => {
    const onKeyDown = (e) => {
      if (bookingOpen || resumeOpen) return;
      if (['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement?.tagName)) return;
      if (e.key === 'ArrowRight') goToSpread(spread + 1);
      if (e.key === 'ArrowLeft') goToSpread(spread - 1);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [bookingOpen, resumeOpen, spread]);

  const copyText = (value, key) => {
    navigator.clipboard.writeText(value);
    setCopiedField(key);
    setTimeout(() => setCopiedField(''), 2000);
  };

  const buildGoogleCalendarUrl = () => {
    const ZOOM_LINK =
      'https://us05web.zoom.us/j/8101118172?pwd=lnTgoopeOIbHaG2jryWdOGwRHOmcZP.1';
    const chosenDay =
      availableDates.find((d) => d.iso === selectedDate) || availableDates[0];
    const [timePart, meridiem] = selectedTime.split(' ');
    let [hours, minutes] = timePart.split(':').map(Number);
    if (meridiem === 'PM' && hours !== 12) hours += 12;
    if (meridiem === 'AM' && hours === 12) hours = 0;

    const tzOffset = bookingTz === 'EST' ? 5 : 8;
    const [year, month, day] = chosenDay.iso.split('-').map(Number);
    const startUtc = new Date(Date.UTC(year, month - 1, day, hours + tzOffset, minutes, 0));
    const endUtc = new Date(startUtc.getTime() + 15 * 60000);
    const fmt = (dt) => dt.toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';

    const title = encodeURIComponent(
      `15-Min RCM Discovery Call: ${bookingName || 'Client'} x Jayson Abrio`
    );
    const location = encodeURIComponent(ZOOM_LINK);
    const details = encodeURIComponent(
      `Join Zoom Meeting: ${ZOOM_LINK}\nMeeting ID: 810 111 8172\n\nClient: ${
        bookingName || 'N/A'
      }\nClinic / Agency: ${bookingCompany || 'N/A'}\nFocus Area: ${bookingTopic}\nScheduled Slot: ${
        chosenDay.fullLabel
      } at ${selectedTime} ${bookingTz}`
    );

    return `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${title}&dates=${fmt(
      startUtc
    )}/${fmt(endUtc)}&location=${location}&details=${details}&add=abrjayso114114@gmail.com`;
  };

  const filteredBatches =
    remitFilter === 'ALL'
      ? REMITTANCE_BATCHES
      : REMITTANCE_BATCHES.filter((b) =>
          b.channel.toLowerCase().includes(remitFilter.toLowerCase())
        );

  // ==========================================================================
  // INDIVIDUAL 16 PAGE CONTENTS + FRONT COVER
  // ==========================================================================
  const FrontCover = (
    <div
      onClick={() => {
        goToSpread(1);
        setMobilePage(1);
      }}
      className="relative w-full h-full rounded-r-2xl bg-gradient-to-br from-[#132542] via-[#0B1626] to-[#070E1A] border-2 border-[#B58A45]/70 p-8 sm:p-10 xl:p-12 flex flex-col justify-between cursor-pointer group overflow-hidden shadow-2xl"
    >
      {/* Left Hardcover Spine Groove */}
      <div className="absolute inset-y-0 left-0 w-7 bg-gradient-to-r from-black/60 via-[#B58A45]/20 to-transparent border-r border-[#B58A45]/30" />
      {/* Gold Corner Flourish */}
      <div className="absolute inset-4 border border-[#B58A45]/35 rounded-xl pointer-events-none" />

      <div className="relative z-10 pl-4 flex items-center justify-between">
        <span className="px-3 py-1 rounded-full bg-[#172D4D] border border-[#B58A45]/50 text-[10px] font-mono uppercase tracking-[0.22em] text-[#DFB874]">
          EXECUTIVE PORTFOLIO • 2026 EDITION
        </span>
        <span className="text-[11px] font-mono text-[#9AA6B8]">16 PAGES</span>
      </div>

      <div className="relative z-10 pl-4 space-y-5 my-auto">
        <div className="w-16 h-16 rounded-2xl bg-[#172D4D] border-2 border-[#B58A45] flex items-center justify-center text-xl font-extrabold text-[#DFB874] shadow-lg">
          JA
        </div>
        <div>
          <div className="text-xs font-mono uppercase tracking-[0.25em] text-[#DFB874]">
            US HEALTHCARE RCM OPERATIONS
          </div>
          <h1 className="text-4xl sm:text-5xl xl:text-6xl font-extrabold tracking-tight text-[#F4F1EA] mt-2 leading-[1.05]">
            Jayson <span className="font-serif italic font-normal text-[#DFB874]">Abrio</span>
          </h1>
          <p className="text-sm xl:text-base text-[#C5C9D3] mt-3 max-w-md leading-relaxed">
            RCM Subject Matter Expert (SME), Claims Team Leader &amp; Medical Virtual Assistant —
            7+ Years US Provider Operations &amp; 90% Commercial Payer Fluency.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-3 max-w-sm pt-2">
          <div className="p-3.5 rounded-xl bg-[#0E1C30]/90 border border-[#27446E]">
            <div className="text-xl font-extrabold text-[#DFB874]">99.2%</div>
            <div className="text-[10px] font-mono text-[#9AA6B8]">CLEAN CLAIM RATE</div>
          </div>
          <div className="p-3.5 rounded-xl bg-[#0E1C30]/90 border border-[#27446E]">
            <div className="text-xl font-extrabold text-[#F4F1EA]">Since 2014</div>
            <div className="text-[10px] font-mono text-[#9AA6B8]">12+ YRS BPO TENURE</div>
          </div>
        </div>
      </div>

      <div className="relative z-10 pl-4 flex items-center justify-between pt-4 border-t border-[#27446E]/80">
        <span className="text-xs font-mono text-[#9AA6B8]">EST / PST ALIGNED</span>
        <span className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#B58A45] group-hover:bg-[#C89B52] text-[#0B1626] font-bold text-xs transition shadow-lg">
          <span>Open Dossier</span>
          <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
        </span>
      </div>
    </div>
  );

  // PAGE 1: Table of Contents
  const Page01 = (
    <DossierPage pageNum={1} sectionLabel="TABLE OF CONTENTS" side="left">
      <div className="flex-1 flex flex-col justify-between space-y-4">
        <div>
          <h2 className="text-2xl xl:text-3xl font-extrabold text-[#F4F1EA]">
            Executive <span className="font-serif italic font-normal text-[#DFB874]">Contents</span>
          </h2>
          <p className="text-xs text-[#9AA6B8] mt-1">
            Click any chapter below to flip directly to that spread.
          </p>
        </div>

        <div className="space-y-2">
          {TOC_CHAPTERS.map((ch) => (
            <button
              key={ch.label}
              type="button"
              onClick={() => {
                goToSpread(ch.spread);
                setMobilePage(ch.spread * 2 - 1);
              }}
              className="w-full flex items-center justify-between px-4 py-2.5 xl:py-3 rounded-xl bg-[#172D4D]/70 hover:bg-[#172D4D] border border-[#27446E] hover:border-[#B58A45] text-left transition cursor-pointer group"
            >
              <span className="text-xs xl:text-sm font-semibold text-[#F4F1EA] group-hover:text-[#DFB874] transition">
                {ch.label}
              </span>
              <span className="text-[10px] font-mono text-[#DFB874] shrink-0">
                P. {ch.pages} →
              </span>
            </button>
          ))}
        </div>

        <div className="grid grid-cols-2 gap-2.5 pt-2">
          <button
            type="button"
            onClick={() => setResumeOpen(true)}
            className="py-2.5 px-3 rounded-xl bg-[#0B1626] border border-[#B58A45]/50 hover:border-[#DFB874] text-xs font-semibold text-[#DFB874] inline-flex items-center justify-center gap-1.5 cursor-pointer"
          >
            <FileText className="w-3.5 h-3.5" />
            Resume (PDF)
          </button>
          <button
            type="button"
            onClick={() => {
              setModalSent(false);
              setBookingOpen(true);
            }}
            className="py-2.5 px-3 rounded-xl bg-[#B58A45] hover:bg-[#C89B52] text-[#0B1626] text-xs font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer"
          >
            <Calendar className="w-3.5 h-3.5" />
            Book Call
          </button>
        </div>
      </div>
    </DossierPage>
  );

  // PAGE 2: Full-Page Executive Portrait & Core KPIs
  const Page02 = (
    <DossierPage pageNum={2} sectionLabel="01 / EXECUTIVE PROFILE" side="right">
      <div className="relative flex-1 min-h-[450px] rounded-xl overflow-hidden bg-gradient-to-b from-[#172D4D] via-[#0E1C30] to-[#0B1626] border border-[#27446E] flex flex-col justify-end">
        {/* Full Corporate Portrait */}
        <img
          src="/Confident Corporate Portrait in Black Suit.png"
          alt="Jayson Abrio — Healthcare RCM Operations Specialist & Medical VA"
          className="absolute inset-0 w-full h-full object-contain object-top pt-2 mix-blend-lighten opacity-95 pointer-events-none select-none"
        />

        {/* Smooth Bottom Navy Fade for Crisp Readability */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[58%] bg-gradient-to-t from-[#0B1626] via-[#0B1626]/92 to-transparent" />

        {/* Executive Overlay Content */}
        <div className="relative z-10 p-4 xl:p-5 space-y-3">
          <div>
            <div className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#DFB874]">
              RCM SME • CLAIMS TEAM LEADER • MEDICAL VA
            </div>
            <h2 className="text-xl xl:text-2xl font-extrabold text-[#F4F1EA] leading-tight mt-0.5">
              Jayson <span className="font-serif italic font-normal text-[#DFB874]">Abrio</span>
            </h2>
            <p className="text-[11px] xl:text-xs text-[#C5C9D3] leading-relaxed mt-1">
              BPO veteran since <strong className="text-[#DFB874]">2014</strong> with{' '}
              <strong className="text-[#F4F1EA]">7+ years</strong> on the US Healthcare Provider
              side—leading <strong className="text-[#DFB874]">10 Claims specialists</strong> across
              90% of US commercial payers.
            </p>
          </div>

          <div className="grid grid-cols-4 gap-2">
            {[
              { v: '2014', l: 'BPO Start' },
              { v: '7+ Yrs', l: 'US RCM' },
              { v: '10', l: 'Team Led' },
              { v: '90%', l: 'US Payers' },
            ].map((k) => (
              <div
                key={k.l}
                className="p-2 rounded-lg bg-[#172D4D]/90 border border-[#B58A45]/40 text-center"
              >
                <div className="text-xs xl:text-sm font-extrabold text-[#DFB874]">{k.v}</div>
                <div className="text-[9px] font-mono text-[#C5C9D3]">{k.l}</div>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap gap-1 pt-0.5">
            {['Availity', 'UHC', 'Evernorth', 'BCBS CA', 'Zelis', 'Optum Pay', 'Stripe VCC'].map(
              (p) => (
                <span
                  key={p}
                  className="px-2 py-0.5 rounded bg-[#0B1626]/90 border border-[#27446E] text-[9px] font-mono text-[#DFB874]"
                >
                  {p}
                </span>
              )
            )}
          </div>
        </div>
      </div>
    </DossierPage>
  );

  // PAGE 3: LOB 01 Claims
  const Page03 = (
    <DossierPage pageNum={3} sectionLabel="02 / HEALTHCARE LOB 01" side="left">
      {(() => {
        const lob = HEALTHCARE_LOBS[0];
        return (
          <div className="space-y-4">
            <div className="flex items-center justify-between gap-2">
              <span className="px-2.5 py-0.5 rounded bg-[#B58A45] text-[#0B1626] text-[10px] font-mono font-extrabold">
                {lob.code}
              </span>
              <span className="text-xs font-mono font-bold text-[#DFB874]">{lob.metric}</span>
            </div>
            <div>
              <h2 className="text-xl xl:text-2xl font-extrabold text-[#F4F1EA]">{lob.title}</h2>
              <p className="text-[11px] font-mono text-[#9AA6B8] mt-1">{lob.tagline}</p>
            </div>
            <p className="text-xs xl:text-sm text-[#C5C9D3] leading-relaxed">{lob.summary}</p>
            <div className="space-y-2.5 pt-1">
              <div className="text-[10px] font-mono uppercase tracking-wider text-[#DFB874]">
                KEY OPERATIONAL DELIVERABLES
              </div>
              {lob.deliverables.map((d, i) => (
                <div key={i} className="flex items-start gap-2 text-xs xl:text-[13px] text-[#F4F1EA]/90">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#DFB874] shrink-0 mt-0.5" />
                  <span>{d}</span>
                </div>
              ))}
            </div>
            <div className="flex flex-wrap gap-1.5 pt-3 border-t border-[#27446E]">
              {lob.portals.map((p) => (
                <span
                  key={p}
                  className="px-2.5 py-0.5 rounded bg-[#0B1626] border border-[#27446E] text-[10px] font-mono text-[#C5C9D3]"
                >
                  {p}
                </span>
              ))}
            </div>
          </div>
        );
      })()}
    </DossierPage>
  );

  // PAGE 4: LOB 02 & LOB 03 Eligibility + Prior Auth
  const Page04 = (
    <DossierPage pageNum={4} sectionLabel="02 / HEALTHCARE LOB 02 & 03" side="right">
      <div className="space-y-4">
        {[HEALTHCARE_LOBS[1], HEALTHCARE_LOBS[2]].map((lob) => (
          <div
            key={lob.id}
            className="p-4 xl:p-5 rounded-xl bg-[#172D4D]/85 border border-[#27446E] space-y-2.5"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="px-2 py-0.5 rounded bg-[#0B1626] border border-[#B58A45]/50 text-[10px] font-mono text-[#DFB874]">
                {lob.code}
              </span>
              <span className="text-[11px] font-mono font-bold text-[#DFB874]">{lob.metric}</span>
            </div>
            <h3 className="text-sm xl:text-base font-extrabold text-[#F4F1EA]">{lob.title}</h3>
            <ul className="space-y-1.5">
              {lob.deliverables.slice(0, 3).map((d, i) => (
                <li key={i} className="flex items-start gap-2 text-[11px] xl:text-xs text-[#C5C9D3]">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#DFB874] shrink-0 mt-0.5" />
                  <span>{d}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </DossierPage>
  );

  // PAGE 5: LOB 04 Cash Posting
  const Page05 = (
    <DossierPage pageNum={5} sectionLabel="03 / HEALTHCARE LOB 04" side="left">
      {(() => {
        const lob = HEALTHCARE_LOBS[3];
        return (
          <div className="space-y-4">
            <div className="flex items-center justify-between gap-2">
              <span className="px-2.5 py-0.5 rounded bg-[#B58A45] text-[#0B1626] text-[10px] font-mono font-extrabold">
                {lob.code}
              </span>
              <span className="text-xs font-mono font-bold text-[#DFB874]">{lob.metric}</span>
            </div>
            <div>
              <h2 className="text-xl xl:text-2xl font-extrabold text-[#F4F1EA]">{lob.title}</h2>
              <p className="text-[11px] font-mono text-[#9AA6B8] mt-1">{lob.tagline}</p>
            </div>
            <p className="text-xs xl:text-sm text-[#C5C9D3] leading-relaxed">{lob.summary}</p>
            <div className="space-y-2.5 pt-1">
              {lob.deliverables.map((d, i) => (
                <div key={i} className="flex items-start gap-2 text-xs xl:text-[13px] text-[#F4F1EA]/90">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#DFB874] shrink-0 mt-0.5" />
                  <span>{d}</span>
                </div>
              ))}
            </div>
            <div className="flex flex-wrap gap-1.5 pt-3 border-t border-[#27446E]">
              {lob.portals.map((p) => (
                <span
                  key={p}
                  className="px-2.5 py-0.5 rounded bg-[#0B1626] border border-[#27446E] text-[10px] font-mono text-[#DFB874]"
                >
                  {p}
                </span>
              ))}
            </div>
          </div>
        );
      })()}
    </DossierPage>
  );

  // PAGE 6: LOB 05 Virtual Card & Stripe
  const Page06 = (
    <DossierPage pageNum={6} sectionLabel="03 / HEALTHCARE LOB 05" side="right">
      {(() => {
        const lob = HEALTHCARE_LOBS[4];
        return (
          <div className="space-y-4">
            <div className="flex items-center justify-between gap-2">
              <span className="px-2.5 py-0.5 rounded bg-[#B58A45] text-[#0B1626] text-[10px] font-mono font-extrabold">
                {lob.code}
              </span>
              <span className="text-xs font-mono font-bold text-[#DFB874]">{lob.metric}</span>
            </div>
            <div>
              <h2 className="text-xl xl:text-2xl font-extrabold text-[#F4F1EA]">{lob.title}</h2>
              <p className="text-[11px] font-mono text-[#9AA6B8] mt-1">{lob.tagline}</p>
            </div>
            <p className="text-xs xl:text-sm text-[#C5C9D3] leading-relaxed">{lob.summary}</p>
            <div className="space-y-2.5 pt-1">
              {lob.deliverables.map((d, i) => (
                <div key={i} className="flex items-start gap-2 text-xs xl:text-[13px] text-[#F4F1EA]/90">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#DFB874] shrink-0 mt-0.5" />
                  <span>{d}</span>
                </div>
              ))}
            </div>
            <div className="flex flex-wrap gap-1.5 pt-3 border-t border-[#27446E]">
              {lob.portals.map((p) => (
                <span
                  key={p}
                  className="px-2.5 py-0.5 rounded bg-[#0B1626] border border-[#27446E] text-[10px] font-mono text-[#DFB874]"
                >
                  {p}
                </span>
              ))}
            </div>
          </div>
        );
      })()}
    </DossierPage>
  );

  // PAGE 7: Quantified RCM Case Studies
  const Page07 = (
    <DossierPage pageNum={7} sectionLabel="04 / PROVEN REVENUE IMPACT" side="left">
      <div className="space-y-3">
        <h2 className="text-lg xl:text-xl font-extrabold text-[#F4F1EA]">
          Quantified RCM Benchmarks &amp; Wins
        </h2>
        <div className="grid grid-cols-1 gap-2.5">
          {CASE_STUDIES.map((cs) => (
            <div
              key={cs.title}
              className="p-3.5 rounded-xl bg-[#172D4D]/85 border border-[#27446E] space-y-1"
            >
              <div className="flex items-center justify-between">
                <span className="text-[9px] font-mono text-[#9AA6B8]">{cs.tag}</span>
                <span className="text-base font-extrabold text-[#DFB874] flex items-center gap-1">
                  <TrendingUp className="w-3.5 h-3.5" />
                  {cs.metric}
                </span>
              </div>
              <div className="text-xs xl:text-sm font-bold text-[#F4F1EA]">{cs.title}</div>
              <p className="text-[11px] xl:text-xs text-[#C5C9D3] leading-snug">{cs.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </DossierPage>
  );

  // PAGE 8: EHR, Coding & HIPAA Matrix
  const Page08 = (
    <DossierPage pageNum={8} sectionLabel="04 / INFRASTRUCTURE STACK" side="right">
      <div className="space-y-3.5">
        <h2 className="text-lg xl:text-xl font-extrabold text-[#F4F1EA]">
          EHR, Coding &amp; HIPAA Security Stack
        </h2>
        {SYSTEMS_MATRIX.map((group) => {
          const Icon = group.icon;
          return (
            <div
              key={group.category}
              className="p-4 rounded-xl bg-[#172D4D]/80 border border-[#27446E] space-y-2.5"
            >
              <div className="flex items-center gap-2">
                <Icon className="w-4 h-4 text-[#DFB874]" />
                <h3 className="text-xs xl:text-sm font-bold text-[#F4F1EA]">{group.category}</h3>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="px-2.5 py-0.5 rounded bg-[#0B1626] border border-[#27446E] text-[10px] xl:text-[11px] font-mono text-[#C5C9D3]"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </DossierPage>
  );

  // PAGE 9: 2014-Present Career Timeline
  const Page09 = (
    <DossierPage pageNum={9} sectionLabel="05 / LEADERSHIP PEDIGREE" side="left">
      <div className="space-y-4">
        <h2 className="text-lg xl:text-xl font-extrabold text-[#F4F1EA]">
          12+ Years in BPO. 7+ Years in US Healthcare RCM.
        </h2>
        <div className="space-y-4 border-l-2 border-[#B58A45]/50 pl-4 ml-1.5">
          <div className="relative">
            <span className="w-2.5 h-2.5 rounded-full bg-[#DFB874] absolute -left-[22px] top-1" />
            <div className="text-[10px] font-mono text-[#DFB874]">
              LEADERSHIP • RCM SME &amp; CLAIMS TEAM LEADER
            </div>
            <h3 className="text-sm xl:text-base font-bold text-[#F4F1EA] mt-0.5">
              Leading 10 Claims Specialists &amp; Escalations
            </h3>
            <p className="text-xs xl:text-[13px] text-[#C5C9D3] mt-1 leading-relaxed">
              Supervised daily production queues, coached 10 Claims experts on US commercial payer
              rules, resolved high-dollar escalations, authored SOP playbooks, and maintained 99%+
              QA accuracy.
            </p>
          </div>
          <div className="relative">
            <span className="w-2.5 h-2.5 rounded-full bg-[#B58A45] absolute -left-[22px] top-1" />
            <div className="text-[10px] font-mono text-[#DFB874]">
              7+ YEARS • US HEALTHCARE PROVIDER OPERATIONS
            </div>
            <h3 className="text-sm xl:text-base font-bold text-[#F4F1EA] mt-0.5">
              End-to-End Revenue Cycle Mastery (90% Payers)
            </h3>
            <p className="text-xs xl:text-[13px] text-[#C5C9D3] mt-1 leading-relaxed">
              Hands-on execution across Eligibility, Prior Auths, Claims Submission, Denial Appeals,
              EOB/ERA/EDI 835 Cash Posting, and Multi-Payer Virtual Card reconciliation on Stripe.
            </p>
          </div>
          <div className="relative">
            <span className="w-2.5 h-2.5 rounded-full bg-[#27446E] absolute -left-[22px] top-1" />
            <div className="text-[10px] font-mono text-[#9AA6B8]">
              2014 – PRESENT • BPO INDUSTRY FOUNDATION
            </div>
            <h3 className="text-sm xl:text-base font-bold text-[#F4F1EA] mt-0.5">
              Multi-Account Operations &amp; US Client Alignment
            </h3>
            <p className="text-xs xl:text-[13px] text-[#C5C9D3] mt-1 leading-relaxed">
              Over a decade of US-shift operational reliability, KPI reporting, and cross-functional
              teamwork supporting American clinics and billing groups.
            </p>
          </div>
        </div>
      </div>
    </DossierPage>
  );

  // PAGE 10: Operational Toolkit & Portal Split
  const Page10 = (
    <DossierPage pageNum={10} sectionLabel="05 / OPERATIONAL TOOLKIT" side="right">
      <div className="space-y-4">
        <h2 className="text-lg xl:text-xl font-extrabold text-[#F4F1EA]">
          All Your RCM &amp; Medical VA Needs
        </h2>
        <div className="flex flex-wrap gap-2">
          {SKILL_PILLS.map((skill, idx) => (
            <span
              key={skill}
              className={`px-3 py-1 rounded-full text-[11px] xl:text-xs font-medium border ${
                idx % 3 === 0
                  ? 'bg-[#B58A45]/20 border-[#B58A45]/60 text-[#DFB874]'
                  : 'bg-[#172D4D] border-[#27446E] text-[#F4F1EA]'
              }`}
            >
              {skill}
            </span>
          ))}
        </div>

        <div className="space-y-3 pt-2">
          <div className="p-4 rounded-xl bg-[#0B1626] border border-[#27446E]">
            <div className="text-[10px] font-mono text-[#DFB874] mb-1">
              ELIGIBILITY, AUTH &amp; CLAIMS PORTALS
            </div>
            <p className="text-xs xl:text-[13px] text-[#C5C9D3] leading-relaxed">
              Availity • UnitedHealthcare (UHC) • Evernorth • Blue Shield / BCBS of California •
              NaviNet • Multi-Payer Commercial Portals
            </p>
          </div>
          <div className="p-4 rounded-xl bg-[#0B1626] border border-[#27446E]">
            <div className="text-[10px] font-mono text-[#DFB874] mb-1">
              CASH POSTING, ERA &amp; VCC PLATFORMS
            </div>
            <p className="text-xs xl:text-[13px] text-[#C5C9D3] leading-relaxed">
              Zelis • Payspan • Optum Pay • Stripe Virtual Cards • UHC Portal • Echo Health Provider
              Portal • InstaMed • EDI 835 / EOB
            </p>
          </div>
        </div>
      </div>
    </DossierPage>
  );

  // PAGE 11: Interactive Lab Part 1 — Remittance & Stripe VCC
  const Page11 = (
    <DossierPage pageNum={11} sectionLabel="06 / LIVE WORKFLOW LAB (1/2)" side="left">
      <div className="space-y-3.5">
        <div className="flex items-center justify-between gap-2">
          <h2 className="text-base xl:text-lg font-extrabold text-[#F4F1EA]">
            Remittance &amp; Stripe VCC Ledger
          </h2>
          <span className="text-[10px] font-mono text-emerald-400">Variance: $0.00</span>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {[
            { id: 'ALL', label: 'All (4)' },
            { id: 'EDI 835', label: 'EDI 835' },
            { id: 'Virtual Card', label: 'Stripe VCC' },
            { id: 'Manual EOB', label: 'Manual EOB' },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setRemitFilter(tab.id)}
              className={`px-2.5 py-1 rounded-lg text-[10px] font-mono transition cursor-pointer ${
                remitFilter === tab.id
                  ? 'bg-[#B58A45] text-[#0B1626] font-bold'
                  : 'bg-[#172D4D] text-[#C5C9D3] border border-[#27446E]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="space-y-2.5">
          {filteredBatches.map((row) => (
            <div
              key={row.id}
              className="p-3 rounded-xl bg-[#0B1626] border border-[#27446E] text-xs space-y-1"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono font-bold text-[#DFB874]">{row.id}</span>
                <span className="px-2 py-0.5 rounded-full text-[9px] bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">
                  {row.status}
                </span>
              </div>
              <div className="font-semibold text-[#F4F1EA]">{row.payer}</div>
              <div className="flex items-center justify-between text-[10px] xl:text-[11px] font-mono text-[#9AA6B8]">
                <span>
                  Paid: <strong className="text-[#F4F1EA]">{row.paid}</strong>
                </span>
                <span>{row.adj}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </DossierPage>
  );

  // PAGE 12: Interactive Lab Part 2 — CARC Denial Resolution Engine
  const Page12 = (
    <DossierPage pageNum={12} sectionLabel="06 / LIVE WORKFLOW LAB (2/2)" side="right">
      <div className="space-y-3.5">
        <h2 className="text-base xl:text-lg font-extrabold text-[#F4F1EA]">
          CARC Denial Resolution Engine
        </h2>
        <div className="grid grid-cols-2 gap-2">
          {DENIAL_CODES.map((item) => (
            <button
              key={item.code}
              type="button"
              onClick={() => setSelectedDenial(item)}
              className={`p-2.5 rounded-xl border text-left transition cursor-pointer ${
                selectedDenial.code === item.code
                  ? 'bg-[#172D4D] border-[#B58A45]'
                  : 'bg-[#0B1626] border-[#27446E] hover:border-[#B58A45]/50'
              }`}
            >
              <div className="font-mono text-xs font-bold text-[#DFB874]">{item.code}</div>
              <div className="text-[10px] text-[#C5C9D3] truncate">{item.label}</div>
            </button>
          ))}
        </div>

        <div className="p-4 rounded-xl bg-[#172D4D]/90 border border-[#B58A45]/50 space-y-3">
          <div className="text-xs xl:text-sm font-bold text-[#F4F1EA]">
            {selectedDenial.code} — {selectedDenial.label}
          </div>
          <div className="p-3 rounded-lg bg-[#0B1626] border border-[#27446E]">
            <div className="text-[9px] font-mono uppercase text-[#9AA6B8]">
              ROOT-CAUSE DIAGNOSIS
            </div>
            <p className="text-[11px] xl:text-xs text-[#C5C9D3] mt-1 leading-relaxed">
              {selectedDenial.rootCause}
            </p>
          </div>
          <div className="p-3 rounded-lg bg-[#B58A45]/15 border border-[#B58A45]/40">
            <div className="text-[9px] font-mono uppercase text-[#DFB874]">
              SME REBILLING &amp; APPEAL PROTOCOL
            </div>
            <p className="text-[11px] xl:text-xs text-[#F4F1EA] mt-1 leading-relaxed">
              {selectedDenial.resolution}
            </p>
          </div>
        </div>
      </div>
    </DossierPage>
  );

  // PAGE 13: Flexible VA & RCM Engagement Models
  const Page13 = (
    <DossierPage pageNum={13} sectionLabel="07 / PARTNERSHIP OPTIONS" side="left">
      <div className="space-y-3.5">
        <h2 className="text-lg xl:text-xl font-extrabold text-[#F4F1EA]">
          Flexible VA &amp; RCM Engagement Models
        </h2>
        {ENGAGEMENT_MODELS.map((m) => (
          <div
            key={m.title}
            className="p-3.5 rounded-xl bg-[#172D4D]/85 border border-[#27446E] space-y-1.5"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="text-[9px] font-mono text-[#DFB874] font-bold">{m.badge}</span>
              <span className="text-[9px] font-mono text-[#9AA6B8]">{m.schedule}</span>
            </div>
            <div className="text-xs xl:text-sm font-bold text-[#F4F1EA]">{m.title}</div>
            <p className="text-[11px] xl:text-xs text-[#C5C9D3] leading-snug">{m.description}</p>
          </div>
        ))}
      </div>
    </DossierPage>
  );

  // PAGE 14: The SME Advantage & Leadership Endorsements
  const Page14 = (
    <DossierPage pageNum={14} sectionLabel="07 / THE SME ADVANTAGE" side="right">
      <div className="space-y-4">
        <h2 className="text-base xl:text-lg font-extrabold text-[#F4F1EA]">
          RCM Team Leader vs. Generic VA
        </h2>
        <div className="rounded-xl bg-[#0B1626] border border-[#27446E] divide-y divide-[#27446E] text-[11px] xl:text-xs">
          {[
            ['US Payers', '90% commercial fluency (Availity, UHC, Evernorth, BCBS)'],
            ['Cash / VCC', 'EDI 835, Zelis, Payspan, Optum Pay & Stripe VCC'],
            ['Leadership', 'Managed 10 Claims experts, SOPs & daily QA audits'],
            ['HIPAA', 'Strict zero-leak PHI handling & BAA-ready compliance'],
          ].map(([area, val]) => (
            <div key={area} className="p-2.5 flex items-start gap-2">
              <span className="font-mono text-[#DFB874] font-bold w-20 shrink-0">{area}</span>
              <span className="text-[#C5C9D3]">{val}</span>
            </div>
          ))}
        </div>

        <div className="space-y-2.5">
          <div className="text-[10px] font-mono uppercase text-[#DFB874]">
            LEADERSHIP ENDORSEMENTS
          </div>
          {ENDORSEMENTS.slice(0, 2).map((e) => (
            <div
              key={e.author}
              className="p-3.5 rounded-xl bg-[#172D4D]/80 border border-[#27446E] space-y-1.5"
            >
              <p className="text-[11px] xl:text-xs italic text-[#C5C9D3] leading-snug">
                “{e.quote}”
              </p>
              <div className="text-[10px] font-bold text-[#DFB874]">
                — {e.author}, {e.role}
              </div>
            </div>
          ))}
        </div>
      </div>
    </DossierPage>
  );

  // PAGE 15: Direct Contact & Web3Forms Inquiry
  const Page15 = (
    <DossierPage pageNum={15} sectionLabel="08 / DIRECT CONTACT" side="left">
      <div className="space-y-3.5">
        <h2 className="text-base xl:text-lg font-extrabold text-[#F4F1EA]">
          Send a Clinic or Billing Inquiry
        </h2>

        <div className="grid grid-cols-1 gap-1.5">
          {[
            { label: 'EMAIL', val: 'abrjayso114114@gmail.com', key: 'email' },
            { label: 'WHATSAPP / PH', val: '+63 992 684 4654', key: 'p1' },
            { label: 'ALT MOBILE', val: '+63 936 810 8850', key: 'p2' },
          ].map((c) => (
            <div
              key={c.key}
              className="px-3 py-2 rounded-xl bg-[#0B1626] border border-[#27446E] flex items-center justify-between gap-2 text-xs"
            >
              <div className="truncate">
                <span className="text-[9px] font-mono text-[#9AA6B8] mr-2">{c.label}:</span>
                <span className="font-semibold text-[#F4F1EA]">{c.val}</span>
              </div>
              <button
                type="button"
                onClick={() => copyText(c.val, c.key)}
                className="px-2 py-0.5 rounded bg-[#172D4D] border border-[#B58A45]/40 text-[10px] text-[#DFB874] cursor-pointer shrink-0"
              >
                {copiedField === c.key ? 'Copied!' : 'Copy'}
              </button>
            </div>
          ))}
        </div>

        {formSent ? (
          <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-center space-y-2">
            <CheckCircle2 className="w-6 h-6 text-emerald-400 mx-auto" />
            <div className="text-xs font-bold text-[#F4F1EA]">Inquiry Sent Successfully!</div>
            <button
              type="button"
              onClick={() => setFormSent(false)}
              className="px-3 py-1 rounded-lg bg-[#0B1626] text-[10px] text-[#DFB874] border border-[#27446E] cursor-pointer"
            >
              Send Another Note
            </button>
          </div>
        ) : (
          <form
            onSubmit={async (e) => {
              e.preventDefault();
              const fd = new FormData(e.currentTarget);
              fd.append('access_key', '2d2daf29-5c01-4439-98ca-3f9d7a3bfc83');
              fd.append('subject', `New RCM Inquiry — ${fd.get('clinic') || 'New Client'}`);
              fd.append('from_name', 'Jayson RCM 3D Dossier');
              try {
                const res = await fetch('https://api.web3forms.com/submit', {
                  method: 'POST',
                  body: fd,
                });
                const data = await res.json();
                if (data.success) setFormSent(true);
                else alert('Please email abrjayso114114@gmail.com directly.');
              } catch {
                alert('Network error. Please email abrjayso114114@gmail.com directly.');
              }
            }}
            className="space-y-2.5"
          >
            <div className="grid grid-cols-2 gap-2">
              <input
                name="name"
                required
                placeholder="Your Name *"
                className="px-3 py-2 rounded-lg bg-[#0B1626] border border-[#27446E] text-xs text-[#F4F1EA] focus:outline-none focus:border-[#B58A45]"
              />
              <input
                name="clinic"
                required
                placeholder="Clinic / Agency *"
                className="px-3 py-2 rounded-lg bg-[#0B1626] border border-[#27446E] text-xs text-[#F4F1EA] focus:outline-none focus:border-[#B58A45]"
              />
            </div>
            <input
              name="email"
              type="email"
              required
              placeholder="Work Email *"
              className="w-full px-3 py-2 rounded-lg bg-[#0B1626] border border-[#27446E] text-xs text-[#F4F1EA] focus:outline-none focus:border-[#B58A45]"
            />
            <textarea
              name="message"
              rows={3}
              placeholder="EHR platform, daily volume, or US shift hours..."
              className="w-full px-3 py-2 rounded-lg bg-[#0B1626] border border-[#27446E] text-xs text-[#F4F1EA] focus:outline-none focus:border-[#B58A45]"
            />
            <button
              type="submit"
              className="w-full py-2.5 rounded-xl bg-[#B58A45] hover:bg-[#C89B52] text-[#0B1626] font-bold text-xs flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <Send className="w-3.5 h-3.5" />
              Send Inquiry to Jayson Abrio
            </button>
          </form>
        )}
      </div>
    </DossierPage>
  );

  // PAGE 16: Discovery Call Desk & Executive Sign-Off
  const Page16 = (
    <DossierPage pageNum={16} sectionLabel="08 / DISCOVERY CALL DESK" side="right">
      <div className="flex-1 flex flex-col justify-between space-y-4">
        <div className="space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#172D4D] border border-[#B58A45]/50 text-[10px] font-mono text-[#DFB874]">
            <Sparkles className="w-3 h-3" />
            <span>READY TO ONBOARD • EST / PST</span>
          </div>
          <h2 className="text-2xl xl:text-3xl font-extrabold text-[#F4F1EA] leading-tight">
            Let’s Streamline Your Clinic’s Revenue Cycle.
          </h2>
          <p className="text-xs xl:text-sm text-[#C5C9D3] leading-relaxed">
            Book a complimentary 15-minute Zoom discovery call to review your EHR setup, aging AR
            backlog, or daily cash posting workflow.
          </p>
        </div>

        <div className="space-y-2.5">
          <button
            type="button"
            onClick={() => {
              setModalSent(false);
              setBookingOpen(true);
            }}
            className="w-full py-3.5 px-4 rounded-xl bg-[#B58A45] hover:bg-[#C89B52] text-[#0B1626] font-extrabold text-xs sm:text-sm inline-flex items-center justify-center gap-2 shadow-lg cursor-pointer"
          >
            <Calendar className="w-4 h-4" />
            <span>Book 15-Min Zoom Discovery Call</span>
            <ArrowRight className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={() => setResumeOpen(true)}
            className="w-full py-3 px-4 rounded-xl bg-[#172D4D] hover:bg-[#1E3961] border border-[#B58A45]/50 text-[#DFB874] font-bold text-xs inline-flex items-center justify-center gap-2 cursor-pointer"
          >
            <Download className="w-4 h-4" />
            <span>View / Save Executive Resume (PDF)</span>
          </button>

          <button
            type="button"
            onClick={() => {
              goToSpread(0);
              setMobilePage(0);
            }}
            className="w-full py-2.5 px-4 rounded-xl bg-[#0B1626] border border-[#27446E] text-[#9AA6B8] hover:text-[#F4F1EA] text-xs font-mono cursor-pointer"
          >
            ↺ Close Dossier Back to Cover
          </button>
        </div>

        <div className="p-4 rounded-xl bg-[#0B1626] border border-[#27446E] text-xs text-[#9AA6B8]">
          <div className="font-bold text-[#F4F1EA]">Jayson Abrio</div>
          <div>Co-Founder • VeriClaim RCM Partners</div>
          <div className="font-mono text-[11px] text-[#DFB874] mt-1">
            abrjayso114114@gmail.com • +63 992 684 4654
          </div>
        </div>
      </div>
    </DossierPage>
  );

  // 9 Physical Sheets (Front + Back) for 3D Desktop Book
  const SHEETS = [
    { front: FrontCover, back: Page01 }, // Sheet 0
    { front: Page02, back: Page03 },     // Sheet 1
    { front: Page04, back: Page05 },     // Sheet 2
    { front: Page06, back: Page07 },     // Sheet 3
    { front: Page08, back: Page09 },     // Sheet 4
    { front: Page10, back: Page11 },     // Sheet 5
    { front: Page12, back: Page13 },     // Sheet 6
    { front: Page14, back: Page15 },     // Sheet 7
    { front: Page16, back: null },       // Sheet 8 (Final Right Page)
  ];

  const ALL_MOBILE_PAGES = [
    FrontCover,
    Page01, Page02, Page03, Page04, Page05, Page06, Page07, Page08,
    Page09, Page10, Page11, Page12, Page13, Page14, Page15, Page16,
  ];

  return (
    <div
      className="min-h-screen bg-[#070E1A] text-[#F4F1EA] flex flex-col justify-between selection:bg-[#B58A45] selection:text-[#0B1626] overflow-x-hidden"
      style={{
        backgroundImage:
          'radial-gradient(circle at 50% 35%, rgba(23, 45, 77, 0.65), rgba(7, 14, 26, 1) 70%)',
      }}
    >
      {/* TOP EXECUTIVE BAR */}
      <header className="sticky top-0 z-40 bg-[#0B1626]/90 backdrop-blur-md border-b border-[#27446E]/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => {
              goToSpread(0);
              setMobilePage(0);
            }}
            className="flex items-center gap-2.5 cursor-pointer"
          >
            <span className="w-8 h-8 rounded-full bg-[#172D4D] border border-[#B58A45] flex items-center justify-center text-xs font-extrabold text-[#DFB874]">
              JA
            </span>
            <span className="font-bold tracking-tight text-sm sm:text-base text-[#F4F1EA]">
              jayson<span className="text-[#DFB874]">.rcm</span>
            </span>
          </button>

          <div className="hidden md:flex items-center gap-2 text-xs font-mono text-[#9AA6B8]">
            <BookOpen className="w-3.5 h-3.5 text-[#DFB874]" />
            <span>
              {spread === 0
                ? 'HARDCOVER CLOSED • CLICK TO OPEN'
                : `SPREAD ${spread} OF 8 • PAGES ${String(spread * 2 - 1).padStart(
                    2,
                    '0'
                  )}–${String(spread * 2).padStart(2, '0')}`}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setResumeOpen(true)}
              className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#172D4D] border border-[#27446E] hover:border-[#B58A45] text-xs font-medium text-[#F4F1EA] cursor-pointer"
            >
              <FileText className="w-3.5 h-3.5 text-[#DFB874]" />
              Resume
            </button>
            <button
              type="button"
              onClick={() => {
                setModalSent(false);
                setBookingOpen(true);
              }}
              className="px-4 py-2 rounded-full bg-[#B58A45] hover:bg-[#C89B52] text-[#0B1626] font-bold text-xs shadow-lg cursor-pointer"
            >
              Book Discovery Call
            </button>
          </div>
        </div>
      </header>

      {/* =====================================================================
          DESKTOP 3D INTERACTIVE HARDCOVER BOOK (lg and above)
          ===================================================================== */}
      <main className="hidden lg:flex flex-1 flex-col items-center justify-center py-5 xl:py-7 px-4">
        <div className="book-scene relative w-full max-w-[1320px] h-[590px] xl:h-[670px] 2xl:h-[710px] flex items-center justify-center">
          {/* Responsive Book Container — automatically centers closed or open */}
          <div
            className={`relative w-[490px] h-[580px] xl:w-[600px] xl:h-[660px] 2xl:w-[640px] 2xl:h-[700px] transition-transform duration-700 ease-out ${
              spread === 0 ? 'translate-x-0' : 'translate-x-1/2'
            }`}
          >
            {/* Subtle Desk Drop Shadow */}
            <div
              className={`pointer-events-none absolute -bottom-6 h-10 rounded-full bg-black/70 blur-2xl transition-all duration-700 ${
                spread === 0 ? 'left-3 right-3' : '-left-[97%] right-3'
              }`}
            />

            {SHEETS.map((sheet, idx) => {
              const isFlipped = idx < spread;
              const isFlippingForward =
                spread > prevSpread && idx >= prevSpread && idx < spread;
              const isFlippingBackward =
                spread < prevSpread && idx >= spread && idx < prevSpread;

                let zIndex = isFlipped ? idx + 1 : SHEETS.length - idx;
                let flipDelay = 0;
  
                if (isFlippingForward) {
                  zIndex = 30 + idx;
                  flipDelay = (idx - prevSpread) * 70;
                }
                if (isFlippingBackward) {
                  zIndex = 30 + (SHEETS.length - idx);
                  flipDelay = (prevSpread - 1 - idx) * 70;
                }

              const isFrontInteractive = idx === spread;
              const isBackInteractive = idx === spread - 1;

              return (
                <div
                  key={idx}
                  style={{ zIndex, transitionDelay: `${flipDelay}ms` }}
                  className={`book-sheet absolute inset-0 w-full h-full ${
                    isFlipped ? 'flipped' : ''
                  }`}
                >
                  {/* FRONT FACE (Right Page or Cover) */}
                  <div
                    className={`book-face absolute inset-0 w-full h-full shadow-2xl ${
                      isFrontInteractive ? 'pointer-events-auto' : 'pointer-events-none'
                    }`}
                  >
                    {sheet.front}
                  </div>

                  {/* BACK FACE (Left Page when flipped) */}
                  {sheet.back && (
                    <div
                      className={`book-face book-face-back absolute inset-0 w-full h-full shadow-2xl ${
                        isBackInteractive ? 'pointer-events-auto' : 'pointer-events-none'
                      }`}
                    >
                      {sheet.back}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* DESKTOP BOTTOM CONTROLS & CHAPTER BAR */}
        <div className="mt-6 flex items-center gap-4">
          <button
            type="button"
            disabled={spread === 0}
            onClick={() => goToSpread(spread - 1)}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#172D4D] border border-[#27446E] hover:border-[#B58A45] disabled:opacity-35 text-xs font-semibold text-[#F4F1EA] cursor-pointer disabled:cursor-not-allowed"
          >
            <ChevronLeft className="w-4 h-4 text-[#DFB874]" />
            Prev Page
          </button>

          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#0E1C30] border border-[#27446E]">
            {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
              <button
                key={n}
                type="button"
                onClick={() => goToSpread(n)}
                className={`px-2.5 py-1 rounded-full text-[11px] font-mono transition cursor-pointer ${
                  spread === n
                    ? 'bg-[#B58A45] text-[#0B1626] font-bold'
                    : 'text-[#9AA6B8] hover:text-[#F4F1EA]'
                }`}
              >
                {n === 0 ? 'Cover' : `${n * 2 - 1}-${n * 2}`}
              </button>
            ))}
          </div>

          <button
            type="button"
            disabled={spread === 8}
            onClick={() => goToSpread(spread + 1)}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#B58A45] hover:bg-[#C89B52] disabled:opacity-35 text-xs font-bold text-[#0B1626] cursor-pointer disabled:cursor-not-allowed"
          >
            Next Page
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
        <p className="text-[11px] font-mono text-[#9AA6B8]/80 mt-2">
          Tip: Use Left / Right Arrow keys or click the Table of Contents to jump spreads.
        </p>
      </main>

      {/* =====================================================================
          MOBILE & TABLET SINGLE-PAGE READER (< lg)
          ===================================================================== */}
      <main className="lg:hidden flex-1 flex flex-col items-center justify-center p-4">
        <div className="w-full max-w-md h-[620px] shadow-2xl rounded-2xl overflow-hidden">
          {ALL_MOBILE_PAGES[mobilePage]}
        </div>

        <div className="mt-5 w-full max-w-md flex items-center justify-between gap-3">
          <button
            type="button"
            disabled={mobilePage === 0}
            onClick={() => setMobilePage((p) => Math.max(0, p - 1))}
            className="px-4 py-2.5 rounded-xl bg-[#172D4D] border border-[#27446E] disabled:opacity-35 text-xs font-semibold text-[#F4F1EA] inline-flex items-center gap-1"
          >
            <ChevronLeft className="w-4 h-4 text-[#DFB874]" />
            Prev
          </button>
          <span className="text-xs font-mono text-[#DFB874]">
            {mobilePage === 0 ? 'Cover' : `Page ${mobilePage} / 16`}
          </span>
          <button
            type="button"
            disabled={mobilePage === 16}
            onClick={() => setMobilePage((p) => Math.min(16, p + 1))}
            className="px-4 py-2.5 rounded-xl bg-[#B58A45] disabled:opacity-35 text-xs font-bold text-[#0B1626] inline-flex items-center gap-1"
          >
            Next
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </main>

      {/* =====================================================================
          EXECUTIVE RESUME / CV PREVIEW & PDF PRINT MODAL
          ===================================================================== */}
      {resumeOpen && (
        <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
          <div className="w-full max-w-3xl rounded-2xl bg-[#0E1C30] border border-[#B58A45]/60 p-6 sm:p-8 relative shadow-2xl my-8">
            <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#27446E]">
              <div>
                <div className="text-[11px] font-mono text-[#DFB874]">
                  EXECUTIVE CURRICULUM VITAE
                </div>
                <h3 className="text-xl font-bold text-[#F4F1EA]">
                  Jayson Abrio — Healthcare RCM Operations Specialist &amp; Medical VA
                </h3>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#B58A45] text-[#0B1626] font-bold text-xs cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" />
                  Save PDF / Print
                </button>
                <button
                  type="button"
                  onClick={() => setResumeOpen(false)}
                  className="p-2 rounded-lg bg-[#172D4D] text-[#C5C9D3] hover:text-white cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="mt-5 space-y-4 text-xs sm:text-sm text-[#C5C9D3] max-h-[68vh] overflow-y-auto pr-1">
              <div className="flex flex-wrap gap-3 text-xs font-mono text-[#DFB874]">
                <span>abrjayso114114@gmail.com</span>
                <span>•</span>
                <span>+63 992 684 4654 / +63 936 810 8850</span>
                <span>•</span>
                <span>US EST / PST Aligned</span>
              </div>
              <p className="leading-relaxed">
                Seasoned BPO professional since 2014 (12+ years industry tenure) with 7+ dedicated
                years on the US Healthcare Provider side. Former RCM Subject Matter Expert (SME)
                &amp; Claims Team Leader managing 10 Claims specialists across 90% of US commercial
                payers.
              </p>
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="p-4 rounded-xl bg-[#0B1626] border border-[#27446E]">
                  <div className="text-xs font-mono text-[#DFB874] mb-2">CORE COMPETENCIES</div>
                  <ul className="space-y-1 text-xs">
                    <li>• CMS-1500 &amp; UB-04 Scrubbing &amp; Denial Appeals</li>
                    <li>• CARC / RARC Root-Cause Resolution &amp; AR Follow-up</li>
                    <li>• Pre-Visit Eligibility, Deductible/OOP &amp; COB</li>
                    <li>• Prior Authorizations &amp; Visit Unit Tracking</li>
                    <li>• EDI 835, ERA, Manual EOB &amp; Stripe VCC Posting</li>
                  </ul>
                </div>
                <div className="p-4 rounded-xl bg-[#0B1626] border border-[#27446E]">
                  <div className="text-xs font-mono text-[#DFB874] mb-2">PORTALS &amp; EHRS</div>
                  <ul className="space-y-1 text-xs">
                    <li>• Availity, UHC Provider, Evernorth, NaviNet</li>
                    <li>• Blue Shield / BCBS of California</li>
                    <li>• Zelis, Payspan, Optum Pay, Echo Health, InstaMed</li>
                    <li>• Stripe Virtual Card (VCC) Merchant Settlement</li>
                    <li>• eClinicalWorks, Athenahealth, Kareo/Tebra, NextGen</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* =====================================================================
          INTERACTIVE DISCOVERY CALL BOOKING MODAL
          ===================================================================== */}
      {bookingOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 overflow-y-auto">
          <div className="relative w-full max-w-lg rounded-2xl bg-[#0E1C30] border border-[#B58A45]/60 p-6 sm:p-7 shadow-2xl my-auto">
            <button
              type="button"
              onClick={() => setBookingOpen(false)}
              className="absolute top-4 right-4 p-2 rounded-lg bg-[#172D4D] text-[#C5C9D3] hover:text-white cursor-pointer"
              aria-label="Close modal"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="text-[11px] font-mono tracking-wider text-[#DFB874] uppercase">
              FREE 15-MIN OPERATIONS CONSULTATION
            </div>
            <h3 className="text-2xl font-bold text-[#F4F1EA] mt-1">
              Book a Discovery Call with Jayson
            </h3>

            {!modalSent ? (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setModalSent(true);
                }}
                className="mt-5 space-y-4"
              >
                <div className="grid sm:grid-cols-2 gap-3">
                  <input
                    type="text"
                    required
                    value={bookingName}
                    onChange={(e) => setBookingName(e.target.value)}
                    placeholder="Your Name"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#0B1626] border border-[#27446E] text-sm text-[#F4F1EA] focus:outline-none focus:border-[#B58A45]"
                  />
                  <input
                    type="text"
                    required
                    value={bookingCompany}
                    onChange={(e) => setBookingCompany(e.target.value)}
                    placeholder="Clinic or Billing Agency"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#0B1626] border border-[#27446E] text-sm text-[#F4F1EA] focus:outline-none focus:border-[#B58A45]"
                  />
                </div>

                <div className="grid sm:grid-cols-2 gap-3">
                  <select
                    value={bookingTz}
                    onChange={(e) => {
                      const nextTz = e.target.value;
                      setBookingTz(nextTz);
                      setSelectedTime(TIME_SLOTS_BY_TZ[nextTz][1]);
                    }}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#0B1626] border border-[#27446E] text-sm text-[#F4F1EA] focus:outline-none focus:border-[#B58A45]"
                  >
                    <option value="EST">US Eastern Time (EST)</option>
                    <option value="PST">US Pacific Time (PST)</option>
                  </select>

                  <select
                    value={bookingTopic}
                    onChange={(e) => setBookingTopic(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#0B1626] border border-[#27446E] text-sm text-[#F4F1EA] focus:outline-none focus:border-[#B58A45]"
                  >
                    <option value="Claims & Denial Management">Claims &amp; Denial Management</option>
                    <option value="Eligibility & Prior Authorizations">
                      Eligibility &amp; Prior Authorizations
                    </option>
                    <option value="EOB/ERA/835 & Stripe VCC Posting">
                      EOB/ERA/835 &amp; Stripe VCC Posting
                    </option>
                    <option value="Full-Time Medical VA / RCM SME">
                      Full-Time Medical VA / RCM SME
                    </option>
                  </select>
                </div>

                <div>
                  <div className="text-[11px] font-mono text-[#9AA6B8] mb-2">
                    1. SELECT AVAILABLE DATE (MON–FRI)
                  </div>
                  <div className="grid grid-cols-4 sm:grid-cols-7 gap-1.5">
                    {availableDates.map((d) => (
                      <button
                        type="button"
                        key={d.iso}
                        onClick={() => setSelectedDate(d.iso)}
                        className={`py-2 px-1 rounded-xl border text-center transition cursor-pointer ${
                          selectedDate === d.iso
                            ? 'bg-[#B58A45]/20 border-[#B58A45] text-[#F4F1EA]'
                            : 'bg-[#0B1626] border-[#27446E] text-[#9AA6B8]'
                        }`}
                      >
                        <div className="text-[10px] font-mono uppercase">{d.weekday}</div>
                        <div className="text-xs font-bold">{d.monthDay.split(' ')[1]}</div>
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <div className="text-[11px] font-mono text-[#9AA6B8] mb-2">
                    2. SELECT TIME SLOT ({bookingTz})
                  </div>
                  <div className="grid grid-cols-3 gap-2">
                    {TIME_SLOTS_BY_TZ[bookingTz].map((slot) => (
                      <button
                        type="button"
                        key={slot}
                        onClick={() => setSelectedTime(slot)}
                        className={`py-2 px-2 rounded-xl border text-xs font-mono transition cursor-pointer ${
                          selectedTime === slot
                            ? 'bg-[#B58A45] border-transparent text-[#0B1626] font-bold'
                            : 'bg-[#0B1626] border-[#27446E] text-[#C5C9D3]'
                        }`}
                      >
                        {slot}
                      </button>
                    ))}
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full py-3 rounded-xl bg-[#B58A45] hover:bg-[#C89B52] text-[#0B1626] font-extrabold text-sm cursor-pointer"
                >
                  Confirm {selectedTime} {bookingTz} Slot →
                </button>
              </form>
            ) : (
              <div className="mt-5 p-5 rounded-xl bg-[#0B1626] border border-[#B58A45]/50 text-center space-y-3">
                <CheckCircle2 className="w-9 h-9 text-[#DFB874] mx-auto" />
                <div className="text-base font-bold text-[#F4F1EA]">
                  Slot Reserved for {bookingName}!
                </div>
                <p className="text-xs text-[#C5C9D3]">
                  <strong className="text-[#DFB874]">
                    {availableDates.find((d) => d.iso === selectedDate)?.fullLabel}
                  </strong>{' '}
                  at <strong className="text-[#DFB874]">{selectedTime} {bookingTz}</strong>
                </p>
                <a
                  href={buildGoogleCalendarUrl()}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center w-full py-2.5 px-4 rounded-xl bg-[#B58A45] hover:bg-[#C89B52] text-[#0B1626] text-xs font-bold"
                >
                  Add to Google Calendar &amp; Send Invite →
                </a>
                <button
                  type="button"
                  onClick={() => {
                    setModalSent(false);
                    setBookingOpen(false);
                  }}
                  className="block w-full text-[11px] text-[#9AA6B8] hover:text-white pt-1 cursor-pointer"
                >
                  Close Window
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}