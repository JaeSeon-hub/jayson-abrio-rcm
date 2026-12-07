import React, { useState, useEffect, useRef, forwardRef } from 'react';
import HTMLFlipBook from 'react-pageflip';
import {
  CheckCircle2,
  ArrowRight,
  Calendar,
  Send,
  ChevronLeft,
  ChevronRight,
  BookOpen,
  X,
  FileText,
  Download,
  TrendingUp,
  Cpu,
  FileSpreadsheet,
  Lock,
  Sparkles,
  LayoutGrid,
  ShieldCheck,
  Award,
  Quote,
} from 'lucide-react';

// ============================================================================
// CURATED EDITORIAL PHOTOGRAPHY (US SKYLINES, ARCHITECTURE & EXECUTIVE DESK)
// ============================================================================
const DESK_BG =
  'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=2000&q=80';

const PAGE_BGS = {
  cover:
    'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80',
  toc:
    'https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?auto=format&fit=crop&w=1200&q=80',
  claims:
    'https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?auto=format&fit=crop&w=1200&q=80',
  elig:
    'https://images.unsplash.com/photo-1501594907352-04cda38ebc29?auto=format&fit=crop&w=1200&q=80',
  cash:
    'https://images.unsplash.com/photo-1486325212027-8081e485255e?auto=format&fit=crop&w=1200&q=80',
  vcc:
    'https://images.unsplash.com/photo-1519501025264-65ba15a82390?auto=format&fit=crop&w=1200&q=80',
  wins:
    'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?auto=format&fit=crop&w=1200&q=80',
  stack:
    'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80',
  career:
    'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&w=1200&q=80',
  lab:
    'https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?auto=format&fit=crop&w=1200&q=80',
  models:
    'https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1200&q=80',
  contact:
    'https://images.unsplash.com/photo-1514565131-fce0801e5785?auto=format&fit=crop&w=1200&q=80',
};

// ============================================================================
// DATA: 5 HEALTHCARE PROVIDER LINES OF BUSINESS & INTERACTIVE TOOLTIPS
// ============================================================================
const HERO_SKILL_BADGES = [
  {
    label: 'Claims & CARC Appeals',
    detail: '99.2% first-pass clean claim rate across CMS-1500 & UB-04 submissions.',
  },
  {
    label: 'EDI 835 / ERA Posting',
    detail: '$0.00 daily variance balancing automated 835s, EFTs & manual EOBs.',
  },
  {
    label: 'Stripe Virtual Cards (VCC)',
    detail: 'Same-day multi-payer virtual card processing & merchant batch settlement.',
  },
  {
    label: 'Prior Authorizations',
    detail: '< 48-hr turnaround on clinical auths, unit tracking & re-auth alerts.',
  },
  {
    label: '90% US Commercial Payers',
    detail: 'Daily fluency in Availity, UHC, Evernorth, BCBS CA, Zelis & Optum Pay.',
  },
  {
    label: 'HIPAA & BAA Ready',
    detail: 'Strict clean-desk PHI protocols, encrypted VPN & US EST/PST alignment.',
  },
];

const HEALTHCARE_LOBS = [
  {
    id: 'claims',
    num: '01',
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
    num: '02',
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
    num: '03',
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
    num: '04',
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
    num: '05',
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
    detail:
      'Standardized pre-submission CPT/modifier scrubbing checklists and daily QA calibrations as Claims SME & Team Leader—cutting front-end clearinghouse rejections across UHC, Aetna, Cigna, and BCBS.',
  },
  {
    tag: 'AR AGING RECOVERY',
    metric: '-34%',
    title: 'Reduction in >90-Day Aged AR',
    detail:
      'Executed structured 30/60/90+ aging workqueues targeting CO-16, CO-197, and CO-29 denials—converting stalled commercial balances into settled EFT/ERA reimbursements.',
  },
  {
    tag: 'REMITTANCE & STRIPE VCC',
    metric: '$0.00',
    title: 'Unreconciled Daily Batch Variance',
    detail:
      'Reconciled daily multi-payer virtual card charges on Stripe alongside automated ERA/835 and manual EOB postings with full line-item CO-45 and patient responsibility accuracy.',
  },
  {
    tag: 'AUTHORIZATIONS & ELIGIBILITY',
    metric: '< 48 Hrs',
    title: 'Prior Auth & Benefits Turnaround',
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
  },
  {
    badge: 'TARGETED CASH ACCELERATION',
    title: 'Part-Time AR, Denial Recovery & Cash Posting Lead',
    schedule: '20 Hrs / Week • Flexible US Overlap',
    description:
      'Ideal for growing practices or billing agencies needing an experienced SME to clear aged >60/90-day AR backlogs, resolve stubborn CARC denials, or balance Stripe VCC & ERA remittances.',
  },
  {
    badge: 'FOR BILLING AGENCIES & TEAMS',
    title: 'Claims QA & RCM Team Lead Consultant',
    schedule: 'Project-Based or Retainer Advisory',
    description:
      'Leverage my experience leading a 10-specialist Claims team to audit billing workflows, build payer-specific SOP playbooks, and train junior VAs on 90% of US commercial payers.',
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
];

const REMITTANCE_BATCHES = [
  {
    id: 'REM-835-904',
    channel: 'EDI 835 / ERA',
    payer: 'UnitedHealthcare / Optum Pay',
    paid: '$3,640.00',
    adj: 'CO-45 ($930) | PR-2 ($280)',
    status: 'Posted',
  },
  {
    id: 'VCC-STR-418',
    channel: 'Virtual Card (Stripe)',
    payer: 'Aetna Commercial (Zelis VCC)',
    paid: '$1,840.00',
    adj: 'CO-45 ($320) | PR-1 ($0)',
    status: 'Settled',
  },
  {
    id: 'VCC-STR-422',
    channel: 'Virtual Card (Stripe)',
    payer: 'Evernorth / Cigna (Echo VCC)',
    paid: '$2,650.00',
    adj: 'CO-45 ($510) | PR-3 ($240)',
    status: 'Settled',
  },
  {
    id: 'EOB-MAN-119',
    channel: 'Manual EOB',
    payer: 'BCBS of California (Payspan)',
    paid: '$1,620.00',
    adj: 'CO-45 ($330) | Ded. Met',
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
  { label: '01. Executive Profile & Core KPIs', pageIndex: 1, pages: '01–02' },
  { label: '02. Claims, Eligibility & Prior Auths', pageIndex: 3, pages: '03–04' },
  { label: '03. Cash Posting (835) & Stripe VCC', pageIndex: 5, pages: '05–06' },
  { label: '04. RCM Case Wins & EHR/HIPAA Stack', pageIndex: 7, pages: '07–08' },
  { label: '05. 2014–Present Career & Toolkit', pageIndex: 9, pages: '09–10' },
  { label: '06. Live Remittance & Denial Lab', pageIndex: 11, pages: '11–12' },
  { label: '07. VA Models, SME Edge & Reviews', pageIndex: 13, pages: '13–14' },
  { label: '08. Direct Contact & Discovery Desk', pageIndex: 15, pages: '15–16' },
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

// Prevents react-pageflip from hijacking clicks on buttons, inputs, and forms
const stopFlip = {
  onMouseDown: (e) => e.stopPropagation(),
  onTouchStart: (e) => e.stopPropagation(),
  onPointerDown: (e) => e.stopPropagation(),
};

// ============================================================================
// FORWARD-REF PAGE WRAPPERS FOR 3D DOSSIER MODE
// ============================================================================
const HardCoverPage = forwardRef(({ children }, ref) => (
  <div
    ref={ref}
    data-density="hard"
    className="w-full h-full shadow-[0_25px_65px_rgba(0,0,0,0.85)]"
  >
    {children}
  </div>
));

const DossierPage = forwardRef(
  ({ pageNum, sectionLabel, side = 'right', bgImage, children }, ref) => (
    <div
      ref={ref}
      data-density="soft"
      className={`relative w-full h-full bg-[#0D1A2D] text-[#F4F1EA] flex flex-col justify-between p-5 sm:p-7 overflow-hidden select-none shadow-[0_20px_50px_rgba(0,0,0,0.65)] ${
        side === 'left'
          ? 'border-r border-[#27446E]/80'
          : 'border-l border-[#27446E]/80'
      }`}
    >
      {bgImage && (
        <>
          <div
            className="pointer-events-none absolute inset-0 bg-cover bg-center opacity-25 scale-105"
            style={{ backgroundImage: `url(${bgImage})` }}
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#0A1525]/88 via-[#0E1C30]/82 to-[#091322]/92" />
        </>
      )}

      <div
        className={`pointer-events-none absolute inset-y-0 w-10 z-20 ${
          side === 'left'
            ? 'right-0 bg-gradient-to-l from-black/50 to-transparent'
            : 'left-0 bg-gradient-to-r from-black/50 to-transparent'
        }`}
      />

      <div className="relative z-10 flex items-center justify-between pb-2.5 mb-3 border-b border-[#27446E]/80 text-[10px] font-mono uppercase tracking-[0.18em] text-[#9AA6B8] shrink-0">
        <span className="text-[#DFB874]">{sectionLabel}</span>
        <span>JAYSON ABRIO • RCM DOSSIER</span>
      </div>
      <div className="dossier-readable flex-1 overflow-y-auto page-scroll pr-1.5 relative z-10 flex flex-col">
        {children}
      </div>

      <div className="flex-1 overflow-y-auto page-scroll pr-1.5 relative z-10 flex flex-col">
        {children}
      </div>

      <div className="relative z-10 flex items-center justify-between pt-2.5 mt-3 border-t border-[#27446E]/70 text-[10px] font-mono text-[#9AA6B8] shrink-0">
        <span>HIPAA &amp; BAA COMPLIANT</span>
        <span className="text-[#DFB874] font-bold">
          PAGE {String(pageNum).padStart(2, '0')} / 16
        </span>
      </div>
    </div>
  )
);

export default function App() {
  // Primary View Mode: 'magazine' (Editorial Landing Page) | 'dossier' (3D Interactive Book)
  const [viewMode, setViewMode] = useState('magazine');

  // 3D Book State
  const bookRef = useRef(null);
  const [currentPage, setCurrentPage] = useState(0);

  // Interactive Lab, Editorial & Modal States
  const [activeLob, setActiveLob] = useState(HEALTHCARE_LOBS[0].id);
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

  // 3D Book Navigation Helpers
  const flipNext = () => bookRef.current?.pageFlip()?.flipNext('bottom');
  const flipPrev = () => bookRef.current?.pageFlip()?.flipPrev('bottom');
  const flipTo = (pageIdx) => bookRef.current?.pageFlip()?.flip(pageIdx, 'bottom');

  // Keyboard Arrow Navigation (Active only in 3D Dossier mode)
  useEffect(() => {
    const onKeyDown = (e) => {
      if (viewMode !== 'dossier' || bookingOpen || resumeOpen) return;
      if (['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement?.tagName)) return;
      if (e.key === 'ArrowRight') flipNext();
      if (e.key === 'ArrowLeft') flipPrev();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [viewMode, bookingOpen, resumeOpen]);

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

  const activeSpread =
    currentPage === 0 ? 0 : currentPage >= 17 ? 9 : Math.ceil(currentPage / 2);

  const coverCenterClass =
    currentPage === 0
      ? 'lg:-translate-x-1/4'
      : currentPage >= 17
      ? 'lg:translate-x-1/4'
      : 'lg:translate-x-0';

  const handleInquirySubmit = async (e) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    fd.append('access_key', '2d2daf29-5c01-4439-98ca-3f9d7a3bfc83');
    fd.append('subject', `New RCM Inquiry — ${fd.get('clinic') || 'New Client'}`);
    fd.append('from_name', 'Jayson RCM Portfolio');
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
  };

  return (
    <div className="relative min-h-screen bg-[#070E1A] text-[#F4F1EA] flex flex-col justify-between selection:bg-[#B58A45] selection:text-[#0B1626] overflow-x-hidden">
      {/* =====================================================================
          TOP EXECUTIVE NAVIGATION BAR (WITH MAGAZINE / 3D DOSSIER TOGGLE)
          ===================================================================== */}
      <header className="sticky top-0 z-40 bg-[#0B1626]/90 backdrop-blur-md border-b border-[#27446E]/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => {
              setViewMode('magazine');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="flex items-center gap-2.5 cursor-pointer shrink-0"
          >
            <span className="w-8 h-8 rounded-full bg-[#172D4D] border border-[#B58A45] flex items-center justify-center text-xs font-extrabold text-[#DFB874]">
              JA
            </span>
            <span className="font-bold tracking-tight text-sm sm:text-base text-[#F4F1EA]">
              jayson<span className="text-[#DFB874]">.rcm</span>
            </span>
          </button>

          {/* Center Nav Links (Magazine Mode) or Spread Indicator (Dossier Mode) */}
          {viewMode === 'magazine' ? (
            <nav className="hidden lg:flex items-center gap-6 text-xs font-mono uppercase tracking-wider text-[#9AA6B8]">
              <a href="#expertise" className="hover:text-[#DFB874] transition">
                Expertise
              </a>
              <a href="#lab" className="hover:text-[#DFB874] transition">
                Workflow Lab
              </a>
              <a href="#about" className="hover:text-[#DFB874] transition">
                About
              </a>
              <a href="#contact" className="hover:text-[#DFB874] transition">
                Contact
              </a>
            </nav>
          ) : (
            <div className="hidden md:flex items-center gap-2 text-xs font-mono text-[#9AA6B8]">
              <BookOpen className="w-3.5 h-3.5 text-[#DFB874]" />
              <span>
                {activeSpread === 0
                  ? 'HARDCOVER CLOSED • DRAG CORNER OR CLICK TO OPEN'
                  : activeSpread === 9
                  ? 'BACK COVER • CLICK TO REOPEN'
                  : `SPREAD ${activeSpread} OF 8 • PAGES ${String(
                      activeSpread * 2 - 1
                    ).padStart(2, '0')}–${String(activeSpread * 2).padStart(2, '0')}`}
              </span>
            </div>
          )}

          {/* Right Controls: View Switcher + Resume + Booking */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                const next = viewMode === 'magazine' ? 'dossier' : 'magazine';
                setViewMode(next);
                setCurrentPage(0);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#172D4D] border border-[#B58A45]/60 hover:border-[#DFB874] text-xs font-semibold text-[#DFB874] cursor-pointer transition"
            >
              {viewMode === 'magazine' ? (
                <>
                  <BookOpen className="w-3.5 h-3.5" />
                  <span>3D Dossier</span>
                </>
              ) : (
                <>
                  <LayoutGrid className="w-3.5 h-3.5" />
                  <span>Magazine View</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => setResumeOpen(true)}
              className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#0E1C30] border border-[#27446E] hover:border-[#B58A45] text-xs font-medium text-[#F4F1EA] cursor-pointer"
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
              Book Call
            </button>
          </div>
        </div>
      </header>

      {/* =====================================================================
          MODE 1: MAGAZINE EDITORIAL PORTFOLIO (MAIN LANDING PAGE)
          ===================================================================== */}
      {viewMode === 'magazine' ? (
        <main className="relative z-10 flex-1">
          {/* -----------------------------------------------------------------
              1. SIGNATURE MAGAZINE HERO (GIANT DISPLAY TYPE + LAYERED PORTRAIT)
              ----------------------------------------------------------------- */}
          <section className="relative overflow-hidden border-b border-[#27446E]/70 bg-gradient-to-b from-[#0E1C30] via-[#0A1526] to-[#070E1A]">
            {/* Subtle Architectural Background */}
            <div
              className="pointer-events-none absolute inset-0 bg-cover bg-center opacity-15"
              style={{ backgroundImage: `url(${PAGE_BGS.cover})` }}
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#0B1626]/70 via-[#0A1526]/80 to-[#070E1A]" />

            <div className="relative max-w-7xl mx-auto px-4 sm:px-6 pt-10 sm:pt-14 pb-12">
              {/* Top Magazine Masthead Line */}
              <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[#27446E]/70 text-[11px] font-mono uppercase tracking-[0.22em] text-[#9AA6B8]">
                <span className="text-[#DFB874]">US HEALTHCARE RCM • EXECUTIVE EDITION</span>
                <span>EST / PST ALIGNED • HIPAA &amp; BAA COMPLIANT</span>
              </div>

              {/* Giant Background Display Wordmark */}
              <div className="relative mt-4 sm:mt-6">
                <div
                  aria-hidden="true"
                  className="pointer-events-none select-none text-center font-serif font-extrabold tracking-[0.06em] text-[#F4F1EA]/[0.07] text-[17vw] xl:text-[210px] leading-[0.85] uppercase"
                >
                  PORTFOLIO
                </div>

                {/* 3-Column Magazine Hero Overlay */}
                <div className="relative z-10 -mt-10 sm:-mt-20 lg:-mt-28 grid lg:grid-cols-12 gap-8 items-end">
                  {/* Left Column: Intro & CTAs */}
                  <div className="lg:col-span-4 space-y-5 pb-4 order-2 lg:order-1">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#172D4D]/90 border border-[#B58A45]/50 text-[10px] font-mono uppercase tracking-widest text-[#DFB874]">
                      <Sparkles className="w-3 h-3" />
                      <span>Available for US Clinics &amp; Agencies</span>
                    </div>
                    <div>
                      <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-[#F4F1EA] leading-[1.05]">
                        Jayson{' '}
                        <span className="font-serif italic font-normal text-[#DFB874]">Abrio</span>
                      </h1>
                      <p className="text-sm text-[#C5C9D3] mt-3 leading-relaxed">
                        RCM Subject Matter Expert (SME), Claims Team Leader &amp; Medical Virtual
                        Assistant helping US practices achieve{' '}
                        <strong className="text-[#DFB874]">99.2% clean claims</strong> and{' '}
                        <strong className="text-[#F4F1EA]">$0.00 remittance variance</strong>.
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-3 pt-1">
                      <a
                        href="#expertise"
                        className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#B58A45] hover:bg-[#C89B52] text-[#0B1626] font-bold text-xs sm:text-sm transition shadow-lg"
                      >
                        <span>Explore RCM Work</span>
                        <ArrowRight className="w-4 h-4" />
                      </a>
                      <a
                        href="#contact"
                        className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#172D4D]/80 hover:bg-[#172D4D] border border-[#27446E] hover:border-[#B58A45] text-[#F4F1EA] font-semibold text-xs sm:text-sm transition"
                      >
                        Let’s Talk
                      </a>
                    </div>
                  </div>

                  {/* Center Column: Layered Corporate Portrait */}
                  <div className="lg:col-span-4 flex justify-center order-1 lg:order-2">
                    <div className="relative w-72 sm:w-80 lg:w-full max-w-[360px] aspect-[4/5] rounded-2xl overflow-hidden bg-gradient-to-b from-[#172D4D]/80 via-[#0E1C30]/90 to-[#070E1A] border border-[#B58A45]/45 shadow-[0_30px_80px_rgba(0,0,0,0.75)]">
                      <img
                        src="/Confident Corporate Portrait in Black Suit.png"
                        alt="Jayson Abrio — US Healthcare RCM Specialist & Medical VA"
                        className="w-full h-full object-contain object-bottom pt-3 mix-blend-lighten"
                      />
                      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#070E1A] to-transparent" />
                      <div className="absolute bottom-3 inset-x-3 flex items-center justify-between px-3 py-2 rounded-xl bg-[#0B1626]/90 backdrop-blur-sm border border-[#27446E] text-[10px] font-mono">
                        <span className="text-[#DFB874]">VERICLAIM RCM</span>
                        <span className="text-[#9AA6B8]">CO-FOUNDER &amp; SME</span>
                      </div>
                    </div>
                  </div>

                  {/* Right Column: 4 Executive Credentials */}
                  <div className="lg:col-span-4 grid grid-cols-2 gap-3 pb-4 order-3">
                    {[
                      { v: 'Since 2014', l: '12+ Yrs BPO Tenure' },
                      { v: '7+ Years', l: 'US Healthcare RCM' },
                      { v: '10 Staff', l: 'Claims Team Led' },
                      { v: '90%', l: 'US Payers Covered' },
                    ].map((stat) => (
                      <div
                        key={stat.l}
                        className="p-4 rounded-2xl bg-[#0E1C30]/85 backdrop-blur-sm border border-[#27446E] hover:border-[#B58A45]/60 transition"
                      >
                        <div className="text-xl sm:text-2xl font-extrabold text-[#DFB874]">
                          {stat.v}
                        </div>
                        <div className="text-[10px] font-mono uppercase tracking-wider text-[#9AA6B8] mt-1">
                          {stat.l}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* ---------------------------------------------------------------
                  2. INTERACTIVE SKILL & PORTAL STRIP WITH HOVER TOOLTIPS
                  --------------------------------------------------------------- */}
              <div className="mt-10 pt-6 border-t border-[#27446E]/70">
                <div className="flex flex-wrap items-center justify-center gap-2.5">
                  {HERO_SKILL_BADGES.map((badge) => (
                    <div key={badge.label} className="relative group">
                      <div className="px-4 py-2 rounded-full bg-[#172D4D]/75 border border-[#27446E] group-hover:border-[#B58A45] text-xs font-mono text-[#F4F1EA] group-hover:text-[#DFB874] transition cursor-default">
                        {badge.label}
                      </div>
                      {/* Hover Tooltip Card */}
                      <div className="pointer-events-none opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-200 absolute left-1/2 -translate-x-1/2 bottom-full mb-2.5 w-64 p-3 rounded-xl bg-[#0B1626] border border-[#B58A45]/70 shadow-2xl z-30 text-center">
                        <div className="text-[10px] font-mono uppercase text-[#DFB874] font-bold">
                          {badge.label}
                        </div>
                        <p className="text-[11px] text-[#C5C9D3] mt-1 leading-snug">
                          {badge.detail}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* -----------------------------------------------------------------
              3. NUMBERED EDITORIAL CARDS (01–05 HEALTHCARE PROVIDER LOBS)
              ----------------------------------------------------------------- */}
          <section id="expertise" className="max-w-7xl mx-auto px-4 sm:px-6 py-16 sm:py-20">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-8 border-b border-[#27446E]/70">
              <div>
                <div className="text-xs font-mono uppercase tracking-[0.22em] text-[#DFB874]">
                  01 / CORE PRACTICE AREAS
                </div>
                <h2 className="text-3xl sm:text-4xl font-extrabold text-[#F4F1EA] mt-2">
                  Five Provider-Side{' '}
                  <span className="font-serif italic font-normal text-[#DFB874]">
                    RCM Lines of Business
                  </span>
                </h2>
              </div>
              <button
                type="button"
                onClick={() => {
                  setViewMode('dossier');
                  setCurrentPage(0);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="self-start md:self-auto inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#172D4D] border border-[#B58A45]/50 hover:border-[#DFB874] text-xs font-mono text-[#DFB874] cursor-pointer transition"
              >
                <BookOpen className="w-3.5 h-3.5" />
                <span>Read in 3D Dossier Mode →</span>
              </button>
            </div>

            <div className="mt-8 grid lg:grid-cols-12 gap-6">
              {/* Left Index List (01–05) */}
              <div className="lg:col-span-5 space-y-2.5">
                {HEALTHCARE_LOBS.map((lob) => {
                  const isActive = activeLob === lob.id;
                  return (
                    <button
                      key={lob.id}
                      type="button"
                      onClick={() => setActiveLob(lob.id)}
                      className={`w-full text-left p-4 rounded-2xl border transition cursor-pointer flex items-start gap-4 ${
                        isActive
                          ? 'bg-[#172D4D] border-[#B58A45] shadow-lg'
                          : 'bg-[#0E1C30]/80 border-[#27446E] hover:border-[#B58A45]/50'
                      }`}
                    >
                      <span
                        className={`text-2xl font-serif italic font-bold leading-none mt-0.5 ${
                          isActive ? 'text-[#DFB874]' : 'text-[#27446E]'
                        }`}
                      >
                        {lob.num}
                      </span>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-sm font-bold text-[#F4F1EA] truncate">
                            {lob.title}
                          </span>
                        </div>
                        <div className="text-[11px] font-mono text-[#DFB874] mt-1">
                          {lob.metric}
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Right Active Editorial Detail Panel */}
              <div className="lg:col-span-7">
                {(() => {
                  const lob =
                    HEALTHCARE_LOBS.find((l) => l.id === activeLob) || HEALTHCARE_LOBS[0];
                  return (
                    <div className="h-full p-6 sm:p-8 rounded-2xl bg-[#0E1C30] border border-[#27446E] flex flex-col justify-between space-y-6">
                      <div className="space-y-4">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="px-3 py-1 rounded-full bg-[#B58A45] text-[#0B1626] text-[10px] font-mono font-extrabold">
                            {lob.code} • FEATURED SPECIALTY
                          </span>
                          <span className="text-xs font-mono font-bold text-[#DFB874]">
                            {lob.metric}
                          </span>
                        </div>

                        <div>
                          <h3 className="text-2xl sm:text-3xl font-extrabold text-[#F4F1EA]">
                            {lob.title}
                          </h3>
                          <p className="text-xs font-mono text-[#9AA6B8] mt-1">{lob.tagline}</p>
                        </div>

                        <p className="text-sm text-[#C5C9D3] leading-relaxed">{lob.summary}</p>

                        <div className="space-y-2.5 pt-2">
                          <div className="text-[10px] font-mono uppercase tracking-widest text-[#DFB874]">
                            OPERATIONAL DELIVERABLES
                          </div>
                          {lob.deliverables.map((d, i) => (
                            <div
                              key={i}
                              className="flex items-start gap-2.5 text-xs sm:text-sm text-[#F4F1EA]/90"
                            >
                              <CheckCircle2 className="w-4 h-4 text-[#DFB874] shrink-0 mt-0.5" />
                              <span>{d}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="pt-4 border-t border-[#27446E] flex flex-wrap items-center justify-between gap-3">
                        <div className="flex flex-wrap gap-1.5">
                          {lob.portals.map((p) => (
                            <span
                              key={p}
                              className="px-2.5 py-1 rounded-lg bg-[#0B1626] border border-[#27446E] text-[10px] font-mono text-[#DFB874]"
                            >
                              {p}
                            </span>
                          ))}
                        </div>
                        <button
                          type="button"
                          onClick={() => {
                            setModalSent(false);
                            setBookingOpen(true);
                          }}
                          className="text-xs font-bold text-[#DFB874] hover:underline inline-flex items-center gap-1 cursor-pointer"
                        >
                          Discuss this workflow <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  );
                })()}
              </div>
            </div>
          </section>

          {/* -----------------------------------------------------------------
              4. QUANTIFIED CASE WINS + LIVE INTERACTIVE WORKFLOW LAB
              ----------------------------------------------------------------- */}
          <section
            id="lab"
            className="border-y border-[#27446E]/70 bg-[#0B1626]/70 py-16 sm:py-20"
          >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-12">
              {/* 4 Quantified Case Study Cards */}
              <div>
                <div className="text-xs font-mono uppercase tracking-[0.22em] text-[#DFB874]">
                  02 / PROVEN REVENUE IMPACT
                </div>
                <h2 className="text-3xl sm:text-4xl font-extrabold text-[#F4F1EA] mt-2">
                  Benchmarks &amp;{' '}
                  <span className="font-serif italic font-normal text-[#DFB874]">
                    Live Workflow Lab
                  </span>
                </h2>

                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-8">
                  {CASE_STUDIES.map((cs) => (
                    <div
                      key={cs.title}
                      className="p-5 rounded-2xl bg-[#0E1C30] border border-[#27446E] hover:border-[#B58A45]/60 transition space-y-2.5"
                    >
                      <div className="text-[10px] font-mono text-[#9AA6B8]">{cs.tag}</div>
                      <div className="text-3xl font-extrabold text-[#DFB874] flex items-center gap-1.5">
                        <TrendingUp className="w-5 h-5" />
                        {cs.metric}
                      </div>
                      <div className="text-sm font-bold text-[#F4F1EA]">{cs.title}</div>
                      <p className="text-xs text-[#C5C9D3] leading-relaxed">{cs.detail}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Interactive Remittance & Denial Engine */}
              <div className="grid lg:grid-cols-2 gap-6">
                {/* Left: Remittance & Stripe VCC Ledger */}
                <div className="p-6 rounded-2xl bg-[#0E1C30] border border-[#27446E] space-y-4">
                  <div className="flex items-center justify-between gap-2">
                    <div>
                      <div className="text-[10px] font-mono text-[#DFB874]">
                        INTERACTIVE DEMO (DE-IDENTIFIED)
                      </div>
                      <h3 className="text-lg font-extrabold text-[#F4F1EA]">
                        Remittance &amp; Stripe VCC Ledger
                      </h3>
                    </div>
                    <span className="px-2.5 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-[10px] font-mono text-emerald-400">
                      Variance: $0.00
                    </span>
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
                        className={`px-3 py-1.5 rounded-lg text-[11px] font-mono transition cursor-pointer ${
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
                        className="p-3.5 rounded-xl bg-[#0B1626] border border-[#27446E] text-xs space-y-1"
                      >
                        <div className="flex items-center justify-between">
                          <span className="font-mono font-bold text-[#DFB874]">{row.id}</span>
                          <span className="px-2 py-0.5 rounded-full text-[10px] bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">
                            {row.status}
                          </span>
                        </div>
                        <div className="font-semibold text-[#F4F1EA]">{row.payer}</div>
                        <div className="flex items-center justify-between text-[11px] font-mono text-[#9AA6B8]">
                          <span>
                            Paid: <strong className="text-[#F4F1EA]">{row.paid}</strong>
                          </span>
                          <span>{row.adj}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Right: CARC Denial Resolution Engine */}
                <div className="p-6 rounded-2xl bg-[#0E1C30] border border-[#27446E] space-y-4">
                  <div>
                    <div className="text-[10px] font-mono text-[#DFB874]">
                      CLICK ANY CARC CODE TO INSPECT SME PROTOCOL
                    </div>
                    <h3 className="text-lg font-extrabold text-[#F4F1EA]">
                      CARC Denial Resolution Engine
                    </h3>
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    {DENIAL_CODES.map((item) => (
                      <button
                        key={item.code}
                        type="button"
                        onClick={() => setSelectedDenial(item)}
                        className={`p-3 rounded-xl border text-left transition cursor-pointer ${
                          selectedDenial.code === item.code
                            ? 'bg-[#172D4D] border-[#B58A45]'
                            : 'bg-[#0B1626] border-[#27446E] hover:border-[#B58A45]/50'
                        }`}
                      >
                        <div className="font-mono text-xs font-bold text-[#DFB874]">
                          {item.code}
                        </div>
                        <div className="text-[11px] text-[#C5C9D3] truncate">{item.label}</div>
                      </button>
                    ))}
                  </div>

                  <div className="p-4 rounded-xl bg-[#172D4D]/90 border border-[#B58A45]/50 space-y-3">
                    <div className="text-sm font-bold text-[#F4F1EA]">
                      {selectedDenial.code} — {selectedDenial.label}
                    </div>
                    <div className="p-3 rounded-lg bg-[#0B1626] border border-[#27446E]">
                      <div className="text-[10px] font-mono uppercase text-[#9AA6B8]">
                        ROOT-CAUSE DIAGNOSIS
                      </div>
                      <p className="text-xs text-[#C5C9D3] mt-1 leading-relaxed">
                        {selectedDenial.rootCause}
                      </p>
                    </div>
                    <div className="p-3 rounded-lg bg-[#B58A45]/15 border border-[#B58A45]/40">
                      <div className="text-[10px] font-mono uppercase text-[#DFB874]">
                        SME REBILLING &amp; APPEAL PROTOCOL
                      </div>
                      <p className="text-xs text-[#F4F1EA] mt-1 leading-relaxed">
                        {selectedDenial.resolution}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* -----------------------------------------------------------------
              5. ASYMMETRIC EDITORIAL "ABOUT", CAREER TIMELINE & EHR STACK
              ----------------------------------------------------------------- */}
          <section id="about" className="max-w-7xl mx-auto px-4 sm:px-6 py-16 sm:py-20 space-y-14">
            <div className="grid lg:grid-cols-12 gap-10 items-start">
              {/* Left: Editorial Bio */}
              <div className="lg:col-span-5 space-y-5">
                <div className="text-xs font-mono uppercase tracking-[0.22em] text-[#DFB874]">
                  03 / LEADERSHIP PEDIGREE
                </div>
                <h2 className="text-3xl sm:text-4xl font-extrabold text-[#F4F1EA] leading-tight">
                  12+ Years in BPO.{' '}
                  <span className="font-serif italic font-normal text-[#DFB874]">
                    7+ Years in US Healthcare RCM.
                  </span>
                </h2>
                <p className="text-sm text-[#C5C9D3] leading-relaxed">
                  Unlike generic virtual assistants who require weeks of hand-holding, I bring
                  battle-tested leadership as a former{' '}
                  <strong className="text-[#F4F1EA]">
                    RCM Subject Matter Expert &amp; Claims Team Leader
                  </strong>{' '}
                  who managed 10 Claims specialists across 90% of US commercial payers.
                </p>
                <div className="flex flex-wrap gap-3 pt-1">
                  <button
                    type="button"
                    onClick={() => setResumeOpen(true)}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#172D4D] border border-[#B58A45]/60 hover:border-[#DFB874] text-xs font-bold text-[#DFB874] cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5" />
                    Download Executive Resume (PDF)
                  </button>
                </div>

                {/* Leadership Endorsements */}
                <div className="space-y-3 pt-4">
                  {ENDORSEMENTS.map((e) => (
                    <div
                      key={e.author}
                      className="p-4 rounded-2xl bg-[#0E1C30] border border-[#27446E] space-y-2"
                    >
                      <Quote className="w-4 h-4 text-[#DFB874]" />
                      <p className="text-xs italic text-[#C5C9D3] leading-relaxed">“{e.quote}”</p>
                      <div className="text-[11px] font-bold text-[#DFB874]">
                        — {e.author}, <span className="text-[#9AA6B8] font-normal">{e.role}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right: Systems Matrix & EHR Fluency */}
              <div className="lg:col-span-7 space-y-4">
                {SYSTEMS_MATRIX.map((group) => {
                  const Icon = group.icon;
                  return (
                    <div
                      key={group.category}
                      className="p-5 rounded-2xl bg-[#0E1C30] border border-[#27446E] space-y-3"
                    >
                      <div className="flex items-center gap-2.5">
                        <Icon className="w-4 h-4 text-[#DFB874]" />
                        <h3 className="text-sm font-bold text-[#F4F1EA]">{group.category}</h3>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {group.items.map((item) => (
                          <span
                            key={item}
                            className="px-3 py-1 rounded-lg bg-[#0B1626] border border-[#27446E] text-xs font-mono text-[#C5C9D3]"
                          >
                            {item}
                          </span>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </section>

          {/* -----------------------------------------------------------------
              6. ENGAGEMENT MODELS & "LET'S WORK TOGETHER" CONTACT FOOTER
              ----------------------------------------------------------------- */}
          <section
            id="contact"
            className="border-t border-[#27446E]/70 bg-gradient-to-b from-[#0B1626] to-[#070E1A] py-16 sm:py-20"
          >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-12">
              <div className="grid md:grid-cols-3 gap-4">
                {ENGAGEMENT_MODELS.map((m) => (
                  <div
                    key={m.title}
                    className="p-5 rounded-2xl bg-[#0E1C30] border border-[#27446E] hover:border-[#B58A45]/60 transition space-y-2.5"
                  >
                    <div className="text-[10px] font-mono text-[#DFB874] font-bold">{m.badge}</div>
                    <h3 className="text-base font-bold text-[#F4F1EA]">{m.title}</h3>
                    <div className="text-[11px] font-mono text-[#9AA6B8]">{m.schedule}</div>
                    <p className="text-xs text-[#C5C9D3] leading-relaxed">{m.description}</p>
                  </div>
                ))}
              </div>

              <div className="grid lg:grid-cols-12 gap-8 items-start pt-4">
                {/* Left: Direct Contact & Zoom CTA */}
                <div className="lg:col-span-5 space-y-5">
                  <div className="text-xs font-mono uppercase tracking-[0.22em] text-[#DFB874]">
                    04 / LET’S WORK TOGETHER
                  </div>
                  <h2 className="text-3xl sm:text-4xl font-extrabold text-[#F4F1EA] leading-tight">
                    Ready to Streamline Your{' '}
                    <span className="font-serif italic font-normal text-[#DFB874]">
                      Revenue Cycle?
                    </span>
                  </h2>
                  <p className="text-sm text-[#C5C9D3] leading-relaxed">
                    Book a complimentary 15-minute Zoom discovery call or send a direct message
                    below. Aligned with US Eastern (EST) and Pacific (PST) clinic hours.
                  </p>

                  <button
                    type="button"
                    onClick={() => {
                      setModalSent(false);
                      setBookingOpen(true);
                    }}
                    className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-[#B58A45] hover:bg-[#C89B52] text-[#0B1626] font-extrabold text-sm inline-flex items-center justify-center gap-2 shadow-lg cursor-pointer"
                  >
                    <Calendar className="w-4 h-4" />
                    <span>Book 15-Min Zoom Discovery Call</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>

                  <div className="space-y-2 pt-2">
                    {[
                      { label: 'EMAIL', val: 'abrjayso114114@gmail.com', key: 'email' },
                      { label: 'WHATSAPP / PH', val: '+63 992 684 4654', key: 'p1' },
                      { label: 'ALT MOBILE', val: '+63 936 810 8850', key: 'p2' },
                    ].map((c) => (
                      <div
                        key={c.key}
                        className="px-4 py-2.5 rounded-xl bg-[#0E1C30] border border-[#27446E] flex items-center justify-between gap-2 text-xs"
                      >
                        <div className="truncate">
                          <span className="text-[10px] font-mono text-[#9AA6B8] mr-2">
                            {c.label}:
                          </span>
                          <span className="font-semibold text-[#F4F1EA]">{c.val}</span>
                        </div>
                        <button
                          type="button"
                          onClick={() => copyText(c.val, c.key)}
                          className="px-2.5 py-1 rounded bg-[#172D4D] border border-[#B58A45]/40 text-[10px] text-[#DFB874] cursor-pointer shrink-0"
                        >
                          {copiedField === c.key ? 'Copied!' : 'Copy'}
                        </button>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Right: Web3Forms Inquiry Box */}
                <div className="lg:col-span-7 p-6 sm:p-8 rounded-2xl bg-[#0E1C30] border border-[#27446E]">
                  <h3 className="text-lg font-bold text-[#F4F1EA]">
                    Send a Clinic or Billing Agency Inquiry
                  </h3>
                  <p className="text-xs text-[#9AA6B8] mt-1">
                    Share your EHR platform, daily claim volume, or target US shift hours.
                  </p>

                  {formSent ? (
                    <div className="mt-6 p-6 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-center space-y-2">
                      <CheckCircle2 className="w-8 h-8 text-emerald-400 mx-auto" />
                      <div className="text-sm font-bold text-[#F4F1EA]">
                        Inquiry Sent Successfully!
                      </div>
                      <p className="text-xs text-[#C5C9D3]">
                        Jayson will reply within 1 business day.
                      </p>
                      <button
                        type="button"
                        onClick={() => setFormSent(false)}
                        className="px-4 py-1.5 rounded-lg bg-[#0B1626] text-xs text-[#DFB874] border border-[#27446E] cursor-pointer"
                      >
                        Send Another Note
                      </button>
                    </div>
                  ) : (
                    <form onSubmit={handleInquirySubmit} className="mt-5 space-y-3">
                      <div className="grid sm:grid-cols-2 gap-3">
                        <input
                          name="name"
                          required
                          placeholder="Your Name *"
                          className="px-3.5 py-2.5 rounded-xl bg-[#0B1626] border border-[#27446E] text-sm text-[#F4F1EA] focus:outline-none focus:border-[#B58A45]"
                        />
                        <input
                          name="clinic"
                          required
                          placeholder="Clinic / Agency *"
                          className="px-3.5 py-2.5 rounded-xl bg-[#0B1626] border border-[#27446E] text-sm text-[#F4F1EA] focus:outline-none focus:border-[#B58A45]"
                        />
                      </div>
                      <input
                        name="email"
                        type="email"
                        required
                        placeholder="Work Email *"
                        className="w-full px-3.5 py-2.5 rounded-xl bg-[#0B1626] border border-[#27446E] text-sm text-[#F4F1EA] focus:outline-none focus:border-[#B58A45]"
                      />
                      <textarea
                        name="message"
                        rows={4}
                        placeholder="EHR platform, daily volume, or US shift hours..."
                        className="w-full px-3.5 py-2.5 rounded-xl bg-[#0B1626] border border-[#27446E] text-sm text-[#F4F1EA] focus:outline-none focus:border-[#B58A45]"
                      />
                      <button
                        type="submit"
                        className="w-full py-3 rounded-xl bg-[#B58A45] hover:bg-[#C89B52] text-[#0B1626] font-extrabold text-sm flex items-center justify-center gap-2 cursor-pointer"
                      >
                        <Send className="w-4 h-4" />
                        Send Inquiry to Jayson Abrio
                      </button>
                    </form>
                  )}
                </div>
              </div>

              <div className="pt-8 border-t border-[#27446E]/60 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs font-mono text-[#9AA6B8]">
                <span>© {new Date().getFullYear()} Jayson Abrio • VeriClaim RCM Partners</span>
                <span className="inline-flex items-center gap-1.5 text-[#DFB874]">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  HIPAA &amp; BAA Compliant Operations
                </span>
              </div>
            </div>
          </section>
        </main>
      ) : (
        /* ===================================================================
           MODE 2: INTERACTIVE 3D EXECUTIVE DOSSIER (TOGGLED FROM NAVBAR)
           =================================================================== */
        <div className="relative flex-1 flex flex-col justify-center">
          {/* Realistic Dark Walnut Executive Desk Background */}
          <div
            className="pointer-events-none fixed inset-0 bg-cover bg-center opacity-35"
            style={{ backgroundImage: `url(${DESK_BG})` }}
          />
          <div
            className="pointer-events-none fixed inset-0"
            style={{
              background:
                'radial-gradient(circle at 50% 42%, rgba(28, 42, 66, 0.35) 0%, rgba(9, 13, 22, 0.88) 72%, rgba(5, 8, 14, 0.98) 100%)',
            }}
          />

          <main className="relative z-10 flex-1 flex flex-col items-center justify-center py-5 px-3 sm:px-6">
          <div
              className={`w-full max-w-[1360px] flex items-center justify-center transition-transform duration-700 ease-out ${coverCenterClass}`}
            >
              <HTMLFlipBook
                ref={bookRef}
                width={620}
                height={700}
                size="stretch"
                minWidth={315}
                maxWidth={680}
                minHeight={540}
                maxHeight={760}
                maxShadowOpacity={0.55}
                showCover={true}
                mobileScrollSupport={true}
                usePortrait={true}
                drawShadow={true}
                flippingTime={900}
                onFlip={(e) => setCurrentPage(e.data)}
              >
                {/* 0: FRONT HARDCOVER */}
                <HardCoverPage>
                  <div className="relative w-full h-full bg-[#0B1626] border-2 border-[#B58A45]/75 p-7 sm:p-10 flex flex-col justify-between cursor-pointer group overflow-hidden">
                    <div
                      className="pointer-events-none absolute inset-0 bg-cover bg-center opacity-30"
                      style={{ backgroundImage: `url(${PAGE_BGS.cover})` }}
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-[#132542]/88 via-[#0B1626]/85 to-[#070E1A]/95" />
                    <div className="absolute inset-y-0 left-0 w-7 bg-gradient-to-r from-black/65 via-[#B58A45]/20 to-transparent border-r border-[#B58A45]/30" />
                    <div className="absolute inset-4 border border-[#B58A45]/35 rounded-xl pointer-events-none" />

                    <div className="relative z-10 pl-4 flex items-center justify-between">
                      <span className="px-3 py-1 rounded-full bg-[#172D4D]/90 border border-[#B58A45]/50 text-[10px] font-mono uppercase tracking-[0.22em] text-[#DFB874]">
                        EXECUTIVE PORTFOLIO • 2026 EDITION
                      </span>
                      <span className="text-[11px] font-mono text-[#9AA6B8]">16 PAGES</span>
                    </div>

                    <div className="relative z-10 pl-4 space-y-5 my-auto">
                      <div className="w-16 h-16 rounded-2xl bg-[#172D4D]/90 border-2 border-[#B58A45] flex items-center justify-center text-xl font-extrabold text-[#DFB874] shadow-lg">
                        JA
                      </div>
                      <div>
                        <div className="text-xs font-mono uppercase tracking-[0.25em] text-[#DFB874]">
                          US HEALTHCARE RCM OPERATIONS
                        </div>
                        <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-[#F4F1EA] mt-2 leading-[1.05]">
                          Jayson{' '}
                          <span className="font-serif italic font-normal text-[#DFB874]">
                            Abrio
                          </span>
                        </h1>
                        <p className="text-xs sm:text-sm text-[#C5C9D3] mt-3 max-w-md leading-relaxed">
                          RCM Subject Matter Expert (SME), Claims Team Leader &amp; Medical Virtual
                          Assistant — 7+ Years US Provider Operations &amp; 90% Commercial Payer
                          Fluency.
                        </p>
                      </div>

                      <div className="grid grid-cols-2 gap-3 max-w-sm pt-2">
                        <div className="p-3 rounded-xl bg-[#0E1C30]/85 backdrop-blur-sm border border-[#27446E]">
                          <div className="text-lg sm:text-xl font-extrabold text-[#DFB874]">
                            99.2%
                          </div>
                          <div className="text-[10px] font-mono text-[#9AA6B8]">
                            CLEAN CLAIM RATE
                          </div>
                        </div>
                        <div className="p-3 rounded-xl bg-[#0E1C30]/85 backdrop-blur-sm border border-[#27446E]">
                          <div className="text-lg sm:text-xl font-extrabold text-[#F4F1EA]">
                            Since 2014
                          </div>
                          <div className="text-[10px] font-mono text-[#9AA6B8]">
                            12+ YRS BPO TENURE
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="relative z-10 pl-4 flex items-center justify-between pt-4 border-t border-[#27446E]/80">
                      <span className="text-xs font-mono text-[#9AA6B8]">EST / PST ALIGNED</span>
                      <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#B58A45] group-hover:bg-[#C89B52] text-[#0B1626] font-bold text-xs transition shadow-lg">
                        <span>Peel Corner or Click</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </div>
                </HardCoverPage>

                {/* 1: TABLE OF CONTENTS */}
                <DossierPage
                  pageNum={1}
                  sectionLabel="TABLE OF CONTENTS"
                  side="left"
                  bgImage={PAGE_BGS.toc}
                >
                  <div className="flex-1 flex flex-col justify-between space-y-3">
                    <div>
                      <h2 className="text-2xl font-extrabold text-[#F4F1EA]">
                        Executive{' '}
                        <span className="font-serif italic font-normal text-[#DFB874]">
                          Contents
                        </span>
                      </h2>
                      <p className="text-xs text-[#9AA6B8] mt-1">
                        Click any chapter below to flip directly to that spread.
                      </p>
                    </div>

                    <div className="space-y-1.5">
                      {TOC_CHAPTERS.map((ch) => (
                        <button
                          key={ch.label}
                          type="button"
                          {...stopFlip}
                          onClick={() => flipTo(ch.pageIndex)}
                          className="w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl bg-[#172D4D]/75 hover:bg-[#172D4D] backdrop-blur-sm border border-[#27446E] hover:border-[#B58A45] text-left transition cursor-pointer group"
                        >
                          <span className="text-xs sm:text-[13px] font-semibold text-[#F4F1EA] group-hover:text-[#DFB874] transition">
                            {ch.label}
                          </span>
                          <span className="text-[10px] font-mono text-[#DFB874] shrink-0">
                            P. {ch.pages} →
                          </span>
                        </button>
                      ))}
                    </div>

                    <div className="grid grid-cols-2 gap-2.5 pt-1">
                      <button
                        type="button"
                        {...stopFlip}
                        onClick={() => setResumeOpen(true)}
                        className="py-2.5 px-3 rounded-xl bg-[#0B1626]/90 border border-[#B58A45]/50 hover:border-[#DFB874] text-xs font-semibold text-[#DFB874] inline-flex items-center justify-center gap-1.5 cursor-pointer"
                      >
                        <FileText className="w-3.5 h-3.5" />
                        Resume (PDF)
                      </button>
                      <button
                        type="button"
                        {...stopFlip}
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

                {/* 2: FULL-PAGE EXECUTIVE PORTRAIT */}
                <DossierPage
                  pageNum={2}
                  sectionLabel="01 / EXECUTIVE PROFILE"
                  side="right"
                  bgImage={PAGE_BGS.toc}
                >
                  <div className="relative flex-1 min-h-[440px] rounded-xl overflow-hidden bg-gradient-to-b from-[#172D4D]/90 via-[#0E1C30]/90 to-[#0B1626] border border-[#27446E] flex flex-col justify-end">
                    <img
                      src="/Confident Corporate Portrait in Black Suit.png"
                      alt="Jayson Abrio — Healthcare RCM Operations Specialist & Medical VA"
                      className="absolute inset-0 w-full h-full object-contain object-top pt-2 mix-blend-lighten opacity-95 pointer-events-none select-none"
                    />
                    <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[58%] bg-gradient-to-t from-[#0B1626] via-[#0B1626]/92 to-transparent" />

                    <div className="relative z-10 p-4 space-y-3">
                      <div>
                        <div className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#DFB874]">
                          RCM SME • CLAIMS TEAM LEADER • MEDICAL VA
                        </div>
                        <h2 className="text-xl sm:text-2xl font-extrabold text-[#F4F1EA] leading-tight mt-0.5">
                          Jayson{' '}
                          <span className="font-serif italic font-normal text-[#DFB874]">
                            Abrio
                          </span>
                        </h2>
                        <p className="text-[11px] sm:text-xs text-[#C5C9D3] leading-relaxed mt-1">
                          BPO veteran since <strong className="text-[#DFB874]">2014</strong> with{' '}
                          <strong className="text-[#F4F1EA]">7+ years</strong> on the US Healthcare
                          Provider side—leading{' '}
                          <strong className="text-[#DFB874]">10 Claims specialists</strong> across
                          90% of US commercial payers.
                        </p>
                      </div>

                      <div className="grid grid-cols-4 gap-1.5">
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
                            <div className="text-xs font-extrabold text-[#DFB874]">{k.v}</div>
                            <div className="text-[9px] font-mono text-[#C5C9D3]">{k.l}</div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </DossierPage>

                {/* 3: LOB 01 */}
                <DossierPage
                  pageNum={3}
                  sectionLabel="02 / HEALTHCARE LOB 01"
                  side="left"
                  bgImage={PAGE_BGS.claims}
                >
                  {(() => {
                    const lob = HEALTHCARE_LOBS[0];
                    return (
                      <div className="space-y-4">
                        <div className="flex items-center justify-between gap-2">
                          <span className="px-2.5 py-0.5 rounded bg-[#B58A45] text-[#0B1626] text-[10px] font-mono font-extrabold">
                            {lob.code}
                          </span>
                          <span className="text-xs font-mono font-bold text-[#DFB874]">
                            {lob.metric}
                          </span>
                        </div>
                        <h2 className="text-xl font-extrabold text-[#F4F1EA]">{lob.title}</h2>
                        <p className="text-xs sm:text-[13px] text-[#C5C9D3] leading-relaxed">
                          {lob.summary}
                        </p>
                        <div className="space-y-2">
                          {lob.deliverables.map((d, i) => (
                            <div key={i} className="flex items-start gap-2 text-xs text-[#F4F1EA]/90">
                              <CheckCircle2 className="w-3.5 h-3.5 text-[#DFB874] shrink-0 mt-0.5" />
                              <span>{d}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    );
                  })()}
                </DossierPage>

                {/* 4: LOB 02 & 03 */}
                <DossierPage
                  pageNum={4}
                  sectionLabel="02 / HEALTHCARE LOB 02 & 03"
                  side="right"
                  bgImage={PAGE_BGS.elig}
                >
                  <div className="space-y-4">
                    {[HEALTHCARE_LOBS[1], HEALTHCARE_LOBS[2]].map((lob) => (
                      <div
                        key={lob.id}
                        className="p-4 rounded-xl bg-[#172D4D]/80 backdrop-blur-sm border border-[#27446E] space-y-2"
                      >
                        <div className="flex items-center justify-between">
                          <span className="px-2 py-0.5 rounded bg-[#0B1626] text-[10px] font-mono text-[#DFB874]">
                            {lob.code}
                          </span>
                          <span className="text-[11px] font-mono font-bold text-[#DFB874]">
                            {lob.metric}
                          </span>
                        </div>
                        <h3 className="text-sm font-extrabold text-[#F4F1EA]">{lob.title}</h3>
                        <ul className="space-y-1.5">
                          {lob.deliverables.slice(0, 3).map((d, i) => (
                            <li key={i} className="flex items-start gap-2 text-[11px] text-[#C5C9D3]">
                              <CheckCircle2 className="w-3.5 h-3.5 text-[#DFB874] shrink-0 mt-0.5" />
                              <span>{d}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </DossierPage>

                {/* 5: LOB 04 */}
                <DossierPage
                  pageNum={5}
                  sectionLabel="03 / HEALTHCARE LOB 04"
                  side="left"
                  bgImage={PAGE_BGS.cash}
                >
                  {(() => {
                    const lob = HEALTHCARE_LOBS[3];
                    return (
                      <div className="space-y-4">
                        <div className="flex items-center justify-between">
                          <span className="px-2.5 py-0.5 rounded bg-[#B58A45] text-[#0B1626] text-[10px] font-mono font-extrabold">
                            {lob.code}
                          </span>
                          <span className="text-xs font-mono font-bold text-[#DFB874]">
                            {lob.metric}
                          </span>
                        </div>
                        <h2 className="text-xl font-extrabold text-[#F4F1EA]">{lob.title}</h2>
                        <p className="text-xs sm:text-[13px] text-[#C5C9D3] leading-relaxed">
                          {lob.summary}
                        </p>
                        <div className="space-y-2">
                          {lob.deliverables.map((d, i) => (
                            <div key={i} className="flex items-start gap-2 text-xs text-[#F4F1EA]/90">
                              <CheckCircle2 className="w-3.5 h-3.5 text-[#DFB874] shrink-0 mt-0.5" />
                              <span>{d}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    );
                  })()}
                </DossierPage>

                {/* 6: LOB 05 */}
                <DossierPage
                  pageNum={6}
                  sectionLabel="03 / HEALTHCARE LOB 05"
                  side="right"
                  bgImage={PAGE_BGS.vcc}
                >
                  {(() => {
                    const lob = HEALTHCARE_LOBS[4];
                    return (
                      <div className="space-y-4">
                        <div className="flex items-center justify-between">
                          <span className="px-2.5 py-0.5 rounded bg-[#B58A45] text-[#0B1626] text-[10px] font-mono font-extrabold">
                            {lob.code}
                          </span>
                          <span className="text-xs font-mono font-bold text-[#DFB874]">
                            {lob.metric}
                          </span>
                        </div>
                        <h2 className="text-xl font-extrabold text-[#F4F1EA]">{lob.title}</h2>
                        <p className="text-xs sm:text-[13px] text-[#C5C9D3] leading-relaxed">
                          {lob.summary}
                        </p>
                        <div className="space-y-2">
                          {lob.deliverables.map((d, i) => (
                            <div key={i} className="flex items-start gap-2 text-xs text-[#F4F1EA]/90">
                              <CheckCircle2 className="w-3.5 h-3.5 text-[#DFB874] shrink-0 mt-0.5" />
                              <span>{d}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    );
                  })()}
                </DossierPage>

                {/* 7: CASE STUDIES */}
                <DossierPage
                  pageNum={7}
                  sectionLabel="04 / PROVEN REVENUE IMPACT"
                  side="left"
                  bgImage={PAGE_BGS.wins}
                >
                  <div className="space-y-3">
                    <h2 className="text-lg font-extrabold text-[#F4F1EA]">
                      Quantified RCM Benchmarks &amp; Wins
                    </h2>
                    {CASE_STUDIES.map((cs) => (
                      <div
                        key={cs.title}
                        className="p-3 rounded-xl bg-[#172D4D]/80 border border-[#27446E] space-y-1"
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-[9px] font-mono text-[#9AA6B8]">{cs.tag}</span>
                          <span className="text-base font-extrabold text-[#DFB874]">
                            {cs.metric}
                          </span>
                        </div>
                        <div className="text-xs font-bold text-[#F4F1EA]">{cs.title}</div>
                        <p className="text-[11px] text-[#C5C9D3] leading-snug">{cs.detail}</p>
                      </div>
                    ))}
                  </div>
                </DossierPage>

                {/* 8: SYSTEMS MATRIX */}
                <DossierPage
                  pageNum={8}
                  sectionLabel="04 / INFRASTRUCTURE STACK"
                  side="right"
                  bgImage={PAGE_BGS.stack}
                >
                  <div className="space-y-3.5">
                    <h2 className="text-lg font-extrabold text-[#F4F1EA]">
                      EHR, Coding &amp; HIPAA Security Stack
                    </h2>
                    {SYSTEMS_MATRIX.map((group) => {
                      const Icon = group.icon;
                      return (
                        <div
                          key={group.category}
                          className="p-3.5 rounded-xl bg-[#172D4D]/80 border border-[#27446E] space-y-2"
                        >
                          <div className="flex items-center gap-2">
                            <Icon className="w-4 h-4 text-[#DFB874]" />
                            <h3 className="text-xs font-bold text-[#F4F1EA]">{group.category}</h3>
                          </div>
                          <div className="flex flex-wrap gap-1.5">
                            {group.items.map((item) => (
                              <span
                                key={item}
                                className="px-2 py-0.5 rounded bg-[#0B1626]/90 border border-[#27446E] text-[10px] font-mono text-[#C5C9D3]"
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

                {/* 9: CAREER TIMELINE */}
                <DossierPage
                  pageNum={9}
                  sectionLabel="05 / LEADERSHIP PEDIGREE"
                  side="left"
                  bgImage={PAGE_BGS.career}
                >
                  <div className="space-y-4">
                    <h2 className="text-lg font-extrabold text-[#F4F1EA]">
                      12+ Years in BPO. 7+ Years in US Healthcare RCM.
                    </h2>
                    <div className="space-y-4 border-l-2 border-[#B58A45]/50 pl-4 ml-1.5">
                      <div className="relative">
                        <span className="w-2.5 h-2.5 rounded-full bg-[#DFB874] absolute -left-[22px] top-1" />
                        <div className="text-[10px] font-mono text-[#DFB874]">
                          RCM SME &amp; CLAIMS TEAM LEADER
                        </div>
                        <h3 className="text-sm font-bold text-[#F4F1EA]">
                          Leading 10 Claims Specialists &amp; Escalations
                        </h3>
                        <p className="text-xs text-[#C5C9D3] mt-1">
                          Supervised daily production queues, coached 10 Claims experts, authored
                          SOP playbooks, and maintained 99%+ QA accuracy.
                        </p>
                      </div>
                      <div className="relative">
                        <span className="w-2.5 h-2.5 rounded-full bg-[#B58A45] absolute -left-[22px] top-1" />
                        <div className="text-[10px] font-mono text-[#DFB874]">
                          7+ YEARS • US HEALTHCARE PROVIDER OPERATIONS
                        </div>
                        <h3 className="text-sm font-bold text-[#F4F1EA]">
                          End-to-End Revenue Cycle Mastery (90% Payers)
                        </h3>
                        <p className="text-xs text-[#C5C9D3] mt-1">
                          Eligibility, Prior Auths, Claims Submission, Denial Appeals, EOB/ERA/EDI
                          835 Cash Posting, and Stripe Virtual Card reconciliation.
                        </p>
                      </div>
                      <div className="relative">
                        <span className="w-2.5 h-2.5 rounded-full bg-[#27446E] absolute -left-[22px] top-1" />
                        <div className="text-[10px] font-mono text-[#9AA6B8]">
                          2014 – PRESENT • BPO FOUNDATION
                        </div>
                        <h3 className="text-sm font-bold text-[#F4F1EA]">
                          US-Shift Reliability &amp; KPI Reporting
                        </h3>
                        <p className="text-xs text-[#C5C9D3] mt-1">
                          Over a decade supporting American clinics and billing groups on US EST /
                          PST schedules.
                        </p>
                      </div>
                    </div>
                  </div>
                </DossierPage>

                {/* 10: OPERATIONAL TOOLKIT */}
                <DossierPage
                  pageNum={10}
                  sectionLabel="05 / OPERATIONAL TOOLKIT"
                  side="right"
                  bgImage={PAGE_BGS.career}
                >
                  <div className="space-y-4">
                    <h2 className="text-lg font-extrabold text-[#F4F1EA]">
                      All Your RCM &amp; Medical VA Needs
                    </h2>
                    <div className="flex flex-wrap gap-1.5">
                      {SKILL_PILLS.map((skill, idx) => (
                        <span
                          key={skill}
                          className={`px-2.5 py-1 rounded-full text-[11px] font-medium border ${
                            idx % 3 === 0
                              ? 'bg-[#B58A45]/25 border-[#B58A45]/60 text-[#DFB874]'
                              : 'bg-[#172D4D]/85 border-[#27446E] text-[#F4F1EA]'
                          }`}
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </DossierPage>

                {/* 11: LIVE WORKFLOW LAB PART 1 */}
                <DossierPage
                  pageNum={11}
                  sectionLabel="06 / LIVE WORKFLOW LAB (1/2)"
                  side="left"
                  bgImage={PAGE_BGS.lab}
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <h2 className="text-base font-extrabold text-[#F4F1EA]">
                        Remittance &amp; Stripe VCC Ledger
                      </h2>
                      <span className="text-[10px] font-mono text-emerald-400">
                        Variance: $0.00
                      </span>
                    </div>
                    <div className="flex flex-wrap gap-1.5" {...stopFlip}>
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
                          className={`px-2.5 py-1 rounded-lg text-[10px] font-mono cursor-pointer ${
                            remitFilter === tab.id
                              ? 'bg-[#B58A45] text-[#0B1626] font-bold'
                              : 'bg-[#172D4D]/90 text-[#C5C9D3] border border-[#27446E]'
                          }`}
                        >
                          {tab.label}
                        </button>
                      ))}
                    </div>
                    <div className="space-y-2">
                      {filteredBatches.map((row) => (
                        <div
                          key={row.id}
                          className="p-2.5 rounded-xl bg-[#0B1626]/90 border border-[#27446E] text-xs space-y-1"
                        >
                          <div className="flex items-center justify-between">
                            <span className="font-mono font-bold text-[#DFB874]">{row.id}</span>
                            <span className="text-[9px] text-emerald-400">{row.status}</span>
                          </div>
                          <div className="font-semibold text-[#F4F1EA]">{row.payer}</div>
                          <div className="flex justify-between text-[10px] font-mono text-[#9AA6B8]">
                            <span>Paid: {row.paid}</span>
                            <span>{row.adj}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </DossierPage>

                {/* 12: LIVE WORKFLOW LAB PART 2 */}
                <DossierPage
                  pageNum={12}
                  sectionLabel="06 / LIVE WORKFLOW LAB (2/2)"
                  side="right"
                  bgImage={PAGE_BGS.lab}
                >
                  <div className="space-y-3">
                    <h2 className="text-base font-extrabold text-[#F4F1EA]">
                      CARC Denial Resolution Engine
                    </h2>
                    <div className="grid grid-cols-2 gap-1.5" {...stopFlip}>
                      {DENIAL_CODES.map((item) => (
                        <button
                          key={item.code}
                          type="button"
                          onClick={() => setSelectedDenial(item)}
                          className={`p-2 rounded-xl border text-left cursor-pointer ${
                            selectedDenial.code === item.code
                              ? 'bg-[#172D4D] border-[#B58A45]'
                              : 'bg-[#0B1626]/90 border-[#27446E]'
                          }`}
                        >
                          <div className="font-mono text-xs font-bold text-[#DFB874]">
                            {item.code}
                          </div>
                          <div className="text-[10px] text-[#C5C9D3] truncate">{item.label}</div>
                        </button>
                      ))}
                    </div>
                    <div className="p-3.5 rounded-xl bg-[#172D4D]/90 border border-[#B58A45]/50 space-y-2.5">
                      <div className="text-xs font-bold text-[#F4F1EA]">
                        {selectedDenial.code} — {selectedDenial.label}
                      </div>
                      <p className="text-[11px] text-[#C5C9D3]">{selectedDenial.rootCause}</p>
                      <p className="text-[11px] text-[#DFB874]">{selectedDenial.resolution}</p>
                    </div>
                  </div>
                </DossierPage>

                {/* 13: ENGAGEMENT MODELS */}
                <DossierPage
                  pageNum={13}
                  sectionLabel="07 / PARTNERSHIP OPTIONS"
                  side="left"
                  bgImage={PAGE_BGS.models}
                >
                  <div className="space-y-3">
                    <h2 className="text-lg font-extrabold text-[#F4F1EA]">
                      Flexible VA &amp; RCM Engagement Models
                    </h2>
                    {ENGAGEMENT_MODELS.map((m) => (
                      <div
                        key={m.title}
                        className="p-3.5 rounded-xl bg-[#172D4D]/82 border border-[#27446E] space-y-1.5"
                      >
                        <div className="text-[9px] font-mono text-[#DFB874] font-bold">
                          {m.badge}
                        </div>
                        <div className="text-xs font-bold text-[#F4F1EA]">{m.title}</div>
                        <p className="text-[11px] text-[#C5C9D3] leading-snug">{m.description}</p>
                      </div>
                    ))}
                  </div>
                </DossierPage>

                {/* 14: ENDORSEMENTS */}
                <DossierPage
                  pageNum={14}
                  sectionLabel="07 / THE SME ADVANTAGE"
                  side="right"
                  bgImage={PAGE_BGS.models}
                >
                  <div className="space-y-3.5">
                    <h2 className="text-base font-extrabold text-[#F4F1EA]">
                      Leadership Endorsements
                    </h2>
                    {ENDORSEMENTS.map((e) => (
                      <div
                        key={e.author}
                        className="p-3.5 rounded-xl bg-[#172D4D]/82 border border-[#27446E] space-y-1.5"
                      >
                        <p className="text-xs italic text-[#C5C9D3] leading-relaxed">“{e.quote}”</p>
                        <div className="text-[10px] font-bold text-[#DFB874]">
                          — {e.author}, {e.role}
                        </div>
                      </div>
                    ))}
                  </div>
                </DossierPage>

                {/* 15: DIRECT CONTACT */}
                <DossierPage
                  pageNum={15}
                  sectionLabel="08 / DIRECT CONTACT"
                  side="left"
                  bgImage={PAGE_BGS.contact}
                >
                  <div className="space-y-3">
                    <h2 className="text-base font-extrabold text-[#F4F1EA]">
                      Send a Clinic or Billing Inquiry
                    </h2>
                    <div className="space-y-1.5" {...stopFlip}>
                      {[
                        { label: 'EMAIL', val: 'abrjayso114114@gmail.com', key: 'email' },
                        { label: 'WHATSAPP / PH', val: '+63 992 684 4654', key: 'p1' },
                      ].map((c) => (
                        <div
                          key={c.key}
                          className="px-3 py-2 rounded-xl bg-[#0B1626]/90 border border-[#27446E] flex items-center justify-between text-xs"
                        >
                          <span className="truncate font-semibold text-[#F4F1EA]">{c.val}</span>
                          <button
                            type="button"
                            onClick={() => copyText(c.val, c.key)}
                            className="px-2 py-0.5 rounded bg-[#172D4D] text-[10px] text-[#DFB874] cursor-pointer"
                          >
                            {copiedField === c.key ? 'Copied!' : 'Copy'}
                          </button>
                        </div>
                      ))}
                    </div>
                    <form {...stopFlip} onSubmit={handleInquirySubmit} className="space-y-2">
                      <input
                        name="name"
                        required
                        placeholder="Your Name *"
                        className="w-full px-3 py-2 rounded-lg bg-[#0B1626]/90 border border-[#27446E] text-xs text-[#F4F1EA]"
                      />
                      <input
                        name="email"
                        type="email"
                        required
                        placeholder="Work Email *"
                        className="w-full px-3 py-2 rounded-lg bg-[#0B1626]/90 border border-[#27446E] text-xs text-[#F4F1EA]"
                      />
                      <textarea
                        name="message"
                        rows={3}
                        placeholder="EHR platform or shift hours..."
                        className="w-full px-3 py-2 rounded-lg bg-[#0B1626]/90 border border-[#27446E] text-xs text-[#F4F1EA]"
                      />
                      <button
                        type="submit"
                        className="w-full py-2.5 rounded-xl bg-[#B58A45] text-[#0B1626] font-bold text-xs cursor-pointer"
                      >
                        Send Inquiry
                      </button>
                    </form>
                  </div>
                </DossierPage>

                {/* 16: DISCOVERY CALL DESK */}
                <DossierPage
                  pageNum={16}
                  sectionLabel="08 / DISCOVERY CALL DESK"
                  side="right"
                  bgImage={PAGE_BGS.contact}
                >
                  <div className="flex-1 flex flex-col justify-between space-y-4">
                    <div className="space-y-3">
                      <h2 className="text-2xl font-extrabold text-[#F4F1EA] leading-tight">
                        Let’s Streamline Your Clinic’s Revenue Cycle.
                      </h2>
                      <p className="text-xs text-[#C5C9D3]">
                        Book a complimentary 15-minute Zoom discovery call to review your EHR setup
                        or daily cash posting workflow.
                      </p>
                    </div>
                    <div className="space-y-2.5" {...stopFlip}>
                      <button
                        type="button"
                        onClick={() => {
                          setModalSent(false);
                          setBookingOpen(true);
                        }}
                        className="w-full py-3.5 px-4 rounded-xl bg-[#B58A45] text-[#0B1626] font-extrabold text-xs inline-flex items-center justify-center gap-2 cursor-pointer"
                      >
                        <Calendar className="w-4 h-4" />
                        <span>Book 15-Min Zoom Discovery Call</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => flipTo(0)}
                        className="w-full py-2.5 px-4 rounded-xl bg-[#0B1626]/90 border border-[#27446E] text-[#9AA6B8] text-xs font-mono cursor-pointer"
                      >
                        ↺ Close Dossier Back to Cover
                      </button>
                    </div>
                  </div>
                </DossierPage>

                {/* 17: BACK HARDCOVER */}
                <HardCoverPage>
                  <div className="relative w-full h-full bg-[#0B1626] border-2 border-[#B58A45]/75 p-10 flex flex-col items-center justify-center text-center space-y-5 cursor-pointer overflow-hidden">
                    <div className="w-16 h-16 rounded-2xl bg-[#172D4D] border-2 border-[#B58A45] flex items-center justify-center text-xl font-extrabold text-[#DFB874]">
                      JA
                    </div>
                    <div className="text-lg font-extrabold text-[#F4F1EA]">Jayson Abrio</div>
                    <button
                      type="button"
                      {...stopFlip}
                      onClick={() => flipTo(0)}
                      className="px-5 py-2 rounded-full bg-[#B58A45] text-[#0B1626] font-bold text-xs cursor-pointer"
                    >
                      ↺ Return to Front Cover
                    </button>
                  </div>
                </HardCoverPage>
              </HTMLFlipBook>
            </div>

            {/* 3D DOSSIER BOTTOM CONTROLS */}
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                disabled={currentPage === 0}
                onClick={flipPrev}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#172D4D]/90 border border-[#27446E] hover:border-[#B58A45] disabled:opacity-35 text-xs font-semibold text-[#F4F1EA] cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4 text-[#DFB874]" />
                Prev Page
              </button>

              <div className="hidden sm:flex items-center gap-1 px-2.5 py-1.5 rounded-full bg-[#0E1C30]/90 border border-[#27446E]">
                {[
                  { label: 'Cover', idx: 0, sp: 0 },
                  { label: '1-2', idx: 1, sp: 1 },
                  { label: '3-4', idx: 3, sp: 2 },
                  { label: '5-6', idx: 5, sp: 3 },
                  { label: '7-8', idx: 7, sp: 4 },
                  { label: '9-10', idx: 9, sp: 5 },
                  { label: '11-12', idx: 11, sp: 6 },
                  { label: '13-14', idx: 13, sp: 7 },
                  { label: '15-16', idx: 15, sp: 8 },
                ].map((item) => (
                  <button
                    key={item.label}
                    type="button"
                    onClick={() => flipTo(item.idx)}
                    className={`px-2.5 py-1 rounded-full text-[11px] font-mono transition cursor-pointer ${
                      activeSpread === item.sp
                        ? 'bg-[#B58A45] text-[#0B1626] font-bold'
                        : 'text-[#9AA6B8] hover:text-[#F4F1EA]'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>

              <button
                type="button"
                disabled={currentPage >= 17}
                onClick={flipNext}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#B58A45] hover:bg-[#C89B52] disabled:opacity-35 text-xs font-bold text-[#0B1626] cursor-pointer"
              >
                Next Page
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </main>
        </div>
      )}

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
                    <option value="Claims & Denial Management">
                      Claims &amp; Denial Management
                    </option>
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