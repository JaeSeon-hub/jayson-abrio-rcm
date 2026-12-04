import React, { useState, useEffect } from 'react';
import {
  CheckCircle2,
  Calendar,
  Send,
  ChevronLeft,
  ChevronRight,
  BookOpen,
  X,
  FileText,
  Download,
  FlaskConical,
  Mail,
} from 'lucide-react';
import Book3D from './Book3D';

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

export default function App() {
  // 0 = Front Cover, 1..8 = Spreads (Pages 1-16), 9 = Back Cover
  const [spread, setSpread] = useState(0);

  // Modals
  const [labOpen, setLabOpen] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [bookingOpen, setBookingOpen] = useState(false);

  // Interactive Lab & Forms
  const [remitFilter, setRemitFilter] = useState('ALL');
  const [selectedDenial, setSelectedDenial] = useState(DENIAL_CODES[0]);
  const [copiedField, setCopiedField] = useState('');
  const [formSent, setFormSent] = useState(false);
  const [modalSent, setModalSent] = useState(false);

  // Booking State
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
      if (bookingOpen || resumeOpen || labOpen || contactOpen) return;
      if (e.key === 'ArrowRight') setSpread((s) => Math.min(9, s + 1));
      if (e.key === 'ArrowLeft') setSpread((s) => Math.max(0, s - 1));
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [bookingOpen, resumeOpen, labOpen, contactOpen]);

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

  return (
    <div
      className="min-h-screen bg-[#070E1A] text-[#F4F1EA] flex flex-col justify-between selection:bg-[#B58A45] selection:text-[#0B1626] overflow-x-hidden"
      style={{
        backgroundImage:
          'radial-gradient(circle at 50% 40%, rgba(23, 45, 77, 0.72), rgba(7, 14, 26, 1) 72%)',
      }}
    >
      {/* TOP EXECUTIVE BAR */}
      <header className="sticky top-0 z-40 bg-[#0B1626]/90 backdrop-blur-md border-b border-[#27446E]/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => setSpread(0)}
            className="flex items-center gap-2.5 cursor-pointer shrink-0"
          >
            <span className="w-8 h-8 rounded-full bg-[#172D4D] border border-[#B58A45] flex items-center justify-center text-xs font-extrabold text-[#DFB874]">
              JA
            </span>
            <span className="font-bold tracking-tight text-sm sm:text-base text-[#F4F1EA]">
              jayson<span className="text-[#DFB874]">.rcm</span>
            </span>
          </button>

          <div className="hidden lg:flex items-center gap-2 text-xs font-mono text-[#9AA6B8]">
            <BookOpen className="w-3.5 h-3.5 text-[#DFB874]" />
            <span>
              {spread === 0
                ? 'FRONT COVER • CLICK BOOK TO OPEN'
                : spread === 9
                ? 'BACK COVER • CLICK TO REOPEN'
                : `SPREAD ${spread} OF 8 • PAGES ${String(spread * 2 - 1).padStart(
                    2,
                    '0'
                  )}–${String(spread * 2).padStart(2, '0')}`}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setLabOpen(true)}
              className="hidden md:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#172D4D] border border-[#27446E] hover:border-[#B58A45] text-xs font-medium text-[#F4F1EA] cursor-pointer"
            >
              <FlaskConical className="w-3.5 h-3.5 text-[#DFB874]" />
              Workflow Lab
            </button>
            <button
              type="button"
              onClick={() => setContactOpen(true)}
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#172D4D] border border-[#27446E] hover:border-[#B58A45] text-xs font-medium text-[#F4F1EA] cursor-pointer"
            >
              <Mail className="w-3.5 h-3.5 text-[#DFB874]" />
              Inquiry
            </button>
            <button
              type="button"
              onClick={() => setResumeOpen(true)}
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#172D4D] border border-[#27446E] hover:border-[#B58A45] text-xs font-medium text-[#F4F1EA] cursor-pointer"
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
          3D CURVED WEBGL BOOK STAGE
          ===================================================================== */}
      <main className="flex-1 flex flex-col items-center justify-center px-2 py-2">
        <Book3D spread={spread} onSpreadChange={setSpread} />

        {/* BOTTOM NAVIGATION & CHAPTER BAR */}
        <div className="mt-2 pb-4 flex flex-wrap items-center justify-center gap-3 px-4">
          <button
            type="button"
            disabled={spread === 0}
            onClick={() => setSpread((s) => Math.max(0, s - 1))}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#172D4D] border border-[#27446E] hover:border-[#B58A45] disabled:opacity-35 text-xs font-semibold text-[#F4F1EA] cursor-pointer disabled:cursor-not-allowed"
          >
            <ChevronLeft className="w-4 h-4 text-[#DFB874]" />
            Prev
          </button>

          <div className="flex flex-wrap items-center justify-center gap-1 px-2.5 py-1.5 rounded-full bg-[#0E1C30]/95 border border-[#27446E]">
            {[
              { label: 'Cover', sp: 0 },
              { label: '1-2', sp: 1 },
              { label: '3-4', sp: 2 },
              { label: '5-6', sp: 3 },
              { label: '7-8', sp: 4 },
              { label: '9-10', sp: 5 },
              { label: '11-12', sp: 6 },
              { label: '13-14', sp: 7 },
              { label: '15-16', sp: 8 },
              { label: 'Back', sp: 9 },
            ].map((item) => (
              <button
                key={item.label}
                type="button"
                onClick={() => setSpread(item.sp)}
                className={`px-2.5 py-1 rounded-full text-[11px] font-mono transition cursor-pointer ${
                  spread === item.sp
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
            disabled={spread === 9}
            onClick={() => setSpread((s) => Math.min(9, s + 1))}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#B58A45] hover:bg-[#C89B52] disabled:opacity-35 text-xs font-bold text-[#0B1626] cursor-pointer disabled:cursor-not-allowed"
          >
            Next
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        <p className="text-[11px] font-mono text-[#9AA6B8]/80 pb-4 text-center px-4">
          Click any page to bend &amp; flip • Drag around the book to tilt in 3D • Scroll to zoom
        </p>
      </main>

      {/* =====================================================================
          MODAL 1: INTERACTIVE RCM WORKFLOW LAB
          ===================================================================== */}
      {labOpen && (
        <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
          <div className="w-full max-w-4xl rounded-2xl bg-[#0E1C30] border border-[#B58A45]/60 p-6 sm:p-7 relative shadow-2xl my-8">
            <div className="flex items-center justify-between pb-4 border-b border-[#27446E]">
              <div>
                <div className="text-[11px] font-mono text-[#DFB874]">
                  INTERACTIVE PROOF OF EXPERTISE (DE-IDENTIFIED)
                </div>
                <h3 className="text-xl font-bold text-[#F4F1EA]">
                  Live RCM Remittance &amp; CARC Denial Lab
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setLabOpen(false)}
                className="p-2 rounded-lg bg-[#172D4D] text-[#C5C9D3] hover:text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="grid lg:grid-cols-2 gap-6 mt-5">
              {/* Left: Remittance Filter */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-bold text-[#F4F1EA]">
                    Remittance &amp; Stripe VCC Ledger
                  </span>
                  <span className="text-xs font-mono text-emerald-400">Variance: $0.00</span>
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
                      className={`px-2.5 py-1 rounded-lg text-[11px] font-mono cursor-pointer ${
                        remitFilter === tab.id
                          ? 'bg-[#B58A45] text-[#0B1626] font-bold'
                          : 'bg-[#172D4D] text-[#C5C9D3] border border-[#27446E]'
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
                      className="p-3 rounded-xl bg-[#0B1626] border border-[#27446E] text-xs space-y-1"
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-mono font-bold text-[#DFB874]">{row.id}</span>
                        <span className="px-2 py-0.5 rounded-full text-[10px] bg-emerald-500/15 text-emerald-400">
                          {row.status}
                        </span>
                      </div>
                      <div className="font-semibold text-[#F4F1EA]">{row.payer}</div>
                      <div className="flex justify-between text-[11px] font-mono text-[#9AA6B8]">
                        <span>Paid: {row.paid}</span>
                        <span>{row.adj}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right: CARC Denial Engine */}
              <div className="space-y-3">
                <div className="text-sm font-bold text-[#F4F1EA]">
                  CARC Denial Resolution Engine
                </div>
                <div className="grid grid-cols-2 gap-2">
                  {DENIAL_CODES.map((item) => (
                    <button
                      key={item.code}
                      type="button"
                      onClick={() => setSelectedDenial(item)}
                      className={`p-2.5 rounded-xl border text-left cursor-pointer ${
                        selectedDenial.code === item.code
                          ? 'bg-[#172D4D] border-[#B58A45]'
                          : 'bg-[#0B1626] border-[#27446E]'
                      }`}
                    >
                      <div className="font-mono text-xs font-bold text-[#DFB874]">{item.code}</div>
                      <div className="text-[10px] text-[#C5C9D3] truncate">{item.label}</div>
                    </button>
                  ))}
                </div>
                <div className="p-4 rounded-xl bg-[#172D4D]/90 border border-[#B58A45]/50 space-y-3">
                  <div className="text-xs font-bold text-[#F4F1EA]">
                    {selectedDenial.code} — {selectedDenial.label}
                  </div>
                  <div className="p-3 rounded-lg bg-[#0B1626] border border-[#27446E]">
                    <div className="text-[10px] font-mono text-[#9AA6B8]">ROOT-CAUSE DIAGNOSIS</div>
                    <p className="text-xs text-[#C5C9D3] mt-1">{selectedDenial.rootCause}</p>
                  </div>
                  <div className="p-3 rounded-lg bg-[#B58A45]/15 border border-[#B58A45]/40">
                    <div className="text-[10px] font-mono text-[#DFB874]">
                      SME REBILLING &amp; APPEAL PROTOCOL
                    </div>
                    <p className="text-xs text-[#F4F1EA] mt-1">{selectedDenial.resolution}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* =====================================================================
          MODAL 2: DIRECT CONTACT & WEB3FORMS INQUIRY
          ===================================================================== */}
      {contactOpen && (
        <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
          <div className="w-full max-w-lg rounded-2xl bg-[#0E1C30] border border-[#B58A45]/60 p-6 sm:p-7 relative shadow-2xl my-8">
            <button
              type="button"
              onClick={() => setContactOpen(false)}
              className="absolute top-4 right-4 p-2 rounded-lg bg-[#172D4D] text-[#C5C9D3] hover:text-white cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
            <div className="text-[11px] font-mono text-[#DFB874]">DIRECT CONTACT</div>
            <h3 className="text-2xl font-bold text-[#F4F1EA] mt-1">Send a Clinic Inquiry</h3>

            <div className="space-y-2 mt-4">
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
                    <span className="text-[10px] font-mono text-[#9AA6B8] mr-2">{c.label}:</span>
                    <span className="font-semibold text-[#F4F1EA]">{c.val}</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => copyText(c.val, c.key)}
                    className="px-2.5 py-1 rounded bg-[#172D4D] border border-[#B58A45]/40 text-[10px] text-[#DFB874] cursor-pointer"
                  >
                    {copiedField === c.key ? 'Copied!' : 'Copy'}
                  </button>
                </div>
              ))}
            </div>

            {formSent ? (
              <div className="mt-5 p-5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-center space-y-2">
                <CheckCircle2 className="w-7 h-7 text-emerald-400 mx-auto" />
                <div className="text-sm font-bold text-[#F4F1EA]">Inquiry Sent Successfully!</div>
                <button
                  type="button"
                  onClick={() => setFormSent(false)}
                  className="px-3 py-1 rounded-lg bg-[#0B1626] text-xs text-[#DFB874] border border-[#27446E] cursor-pointer"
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
                  fd.append('from_name', 'Jayson RCM 3D Book');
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
                className="mt-4 space-y-3"
              >
                <div className="grid grid-cols-2 gap-2.5">
                  <input
                    name="name"
                    required
                    placeholder="Your Name *"
                    className="px-3 py-2.5 rounded-xl bg-[#0B1626] border border-[#27446E] text-xs text-[#F4F1EA] focus:outline-none focus:border-[#B58A45]"
                  />
                  <input
                    name="clinic"
                    required
                    placeholder="Clinic / Agency *"
                    className="px-3 py-2.5 rounded-xl bg-[#0B1626] border border-[#27446E] text-xs text-[#F4F1EA] focus:outline-none focus:border-[#B58A45]"
                  />
                </div>
                <input
                  name="email"
                  type="email"
                  required
                  placeholder="Work Email *"
                  className="w-full px-3 py-2.5 rounded-xl bg-[#0B1626] border border-[#27446E] text-xs text-[#F4F1EA] focus:outline-none focus:border-[#B58A45]"
                />
                <textarea
                  name="message"
                  rows={3}
                  placeholder="EHR platform, daily volume, or US shift hours..."
                  className="w-full px-3 py-2.5 rounded-xl bg-[#0B1626] border border-[#27446E] text-xs text-[#F4F1EA] focus:outline-none focus:border-[#B58A45]"
                />
                <button
                  type="submit"
                  className="w-full py-3 rounded-xl bg-[#B58A45] hover:bg-[#C89B52] text-[#0B1626] font-bold text-xs flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <Send className="w-3.5 h-3.5" />
                  Send Inquiry to Jayson Abrio
                </button>
              </form>
            )}
          </div>
        </div>
      )}

      {/* =====================================================================
          MODAL 3: EXECUTIVE RESUME / CV PREVIEW & PDF PRINT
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
          MODAL 4: INTERACTIVE DISCOVERY CALL BOOKING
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