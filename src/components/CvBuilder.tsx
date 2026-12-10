import { useEffect, useState } from 'react';
import {
  BadgeCheck,
  BriefcaseBusiness,
  Download,
  GraduationCap,
  Languages,
  Plus,
  Save,
  Sparkles,
  Star,
  Trash2,
  User,
} from 'lucide-react';
import html2canvas from 'html2canvas';
import { jsPDF } from 'jspdf';
import { supabase } from '@/lib/supabase';
import germanySkyline from '@/assets/images/germany_skyline_hero_1796409944653.jpg';

type EducationEntry = { id: string; school: string; degree: string; period: string; details: string };
type ExperienceEntry = { id: string; role: string; employer: string; period: string; details: string };
type LanguageEntry = { id: string; name: string; level: string; certificate: string };

type CvData = {
  fullName: string;
  jobTitle: string;
  email: string;
  phone: string;
  address: string;
  birthDate: string;
  nationality: string;
  summary: string;
  education: EducationEntry[];
  experience: ExperienceEntry[];
  languages: LanguageEntry[];
  skills: string;
  certificates: string;
  city: string;
};

const levelOptions = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2', 'Native'];

const emptyCv: CvData = {
  fullName: '',
  jobTitle: '',
  email: '',
  phone: '',
  address: '',
  birthDate: '',
  nationality: '',
  summary: '',
  education: [],
  experience: [],
  languages: [],
  skills: '',
  certificates: '',
  city: '',
};

const storageKey = 'lingo-in-cv-draft';

function loadDraft(): CvData {
  try {
    const raw = localStorage.getItem(storageKey);
    if (!raw) return emptyCv;
    return { ...emptyCv, ...(JSON.parse(raw) as Partial<CvData>) };
  } catch {
    return emptyCv;
  }
}

function uid() {
  return Math.random().toString(36).slice(2, 10);
}

function initials(name: string) {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return '?';
  return parts.slice(0, 2).map((part) => part[0]!.toUpperCase()).join('');
}

function splitList(value: string) {
  return value.split(/[,\n]/).map((item) => item.trim()).filter(Boolean);
}

function formatDate(iso: string) {
  if (!iso) return '';
  const [year, month, day] = iso.split('-');
  if (!year || !month || !day) return iso;
  return `${day}.${month}.${year}`;
}

function formatCvForEmail(cv: CvData): string {
  const sections: string[] = [];

  const personalLines = [
    `Full name: ${cv.fullName.trim()}`,
    cv.jobTitle.trim() ? `Target role / field: ${cv.jobTitle.trim()}` : '',
    cv.email.trim() ? `Email: ${cv.email.trim()}` : '',
    cv.phone.trim() ? `Phone / WhatsApp: ${cv.phone.trim()}` : '',
    cv.address.trim() ? `City & country: ${cv.address.trim()}` : '',
    cv.birthDate ? `Date of birth: ${formatDate(cv.birthDate)}` : '',
    cv.nationality.trim() ? `Nationality: ${cv.nationality.trim()}` : '',
    cv.city.trim() ? `Place (signature): ${cv.city.trim()}` : '',
  ].filter(Boolean);

  if (personalLines.length > 0) {
    sections.push(`PERSONAL DETAILS\n${personalLines.join('\n')}`);
  }

  if (cv.summary.trim()) {
    sections.push(`PROFILE SUMMARY\n${cv.summary.trim()}`);
  }

  const experienceLines = cv.experience
    .filter((entry) => entry.role.trim() || entry.employer.trim() || entry.period.trim() || entry.details.trim())
    .map((entry) => {
      const header = [
        entry.period.trim() ? `[${entry.period.trim()}]` : '',
        entry.role.trim() || 'Role',
        entry.employer.trim() ? `— ${entry.employer.trim()}` : '',
      ]
        .filter(Boolean)
        .join(' ');
      return entry.details.trim() ? `• ${header}\n  ${entry.details.trim()}` : `• ${header}`;
    });
  if (experienceLines.length > 0) {
    sections.push(`WORK EXPERIENCE\n${experienceLines.join('\n')}`);
  }

  const educationLines = cv.education
    .filter((entry) => entry.degree.trim() || entry.school.trim() || entry.period.trim() || entry.details.trim())
    .map((entry) => {
      const header = [
        entry.period.trim() ? `[${entry.period.trim()}]` : '',
        entry.degree.trim() || 'Degree',
        entry.school.trim() ? `— ${entry.school.trim()}` : '',
      ]
        .filter(Boolean)
        .join(' ');
      return entry.details.trim() ? `• ${header}\n  ${entry.details.trim()}` : `• ${header}`;
    });
  if (educationLines.length > 0) {
    sections.push(`EDUCATION\n${educationLines.join('\n')}`);
  }

  const languageLines = cv.languages
    .filter((entry) => entry.name.trim())
    .map((entry) => {
      const cert = entry.certificate.trim() ? ` (${entry.certificate.trim()})` : '';
      return `• ${entry.name.trim()}: ${entry.level}${cert}`;
    });
  if (languageLines.length > 0) {
    sections.push(`LANGUAGES\n${languageLines.join('\n')}`);
  }

  const skillItems = splitList(cv.skills);
  if (skillItems.length > 0) {
    sections.push(`SKILLS\n${skillItems.join(', ')}`);
  }

  const certificateItems = splitList(cv.certificates);
  if (certificateItems.length > 0) {
    sections.push(`CERTIFICATES\n${certificateItems.join(', ')}`);
  }

  return sections.join('\n\n') || 'New CV submitted via Lingoin CV Builder.';
}

function buildCvPdfFilename(fullName: string): string {
  const safe = fullName
    .trim()
    .normalize('NFKD')
    .replace(/[^\w\s-]/g, '')
    .replace(/\s+/g, '_')
    .slice(0, 60);
  return `Lebenslauf_${safe || 'Lingoin'}.pdf`;
}

function arrayBufferToBase64(buffer: ArrayBuffer): string {
  const bytes = new Uint8Array(buffer);
  const chunkSize = 0x8000;
  let binary = '';
  for (let i = 0; i < bytes.length; i += chunkSize) {
    binary += String.fromCharCode(...bytes.subarray(i, i + chunkSize));
  }
  return btoa(binary);
}

async function generateCvPdf(cv: CvData): Promise<{ pdf: jsPDF; filename: string }> {
  const filename = buildCvPdfFilename(cv.fullName);
  const element = document.getElementById('cv-print-area');
  const pdf = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4', compress: true });

  if (element) {
    try {
      const canvas = await html2canvas(element, {
        scale: 2,
        useCORS: true,
        backgroundColor: '#ffffff',
        width: 794,
        windowWidth: 1200,
        onclone: (clonedDoc) => {
          const clonedArea = clonedDoc.getElementById('cv-print-area');
          if (clonedArea) {
            clonedArea.style.width = '794px';
            clonedArea.style.maxWidth = 'none';
            clonedArea.style.borderRadius = '0';
            clonedArea.style.border = 'none';
            clonedArea.style.boxShadow = 'none';
            clonedArea.style.margin = '0';
          }
        },
      });

      const imgData = canvas.toDataURL('image/jpeg', 0.9);
      const pageWidth = pdf.internal.pageSize.getWidth();
      const pageHeight = pdf.internal.pageSize.getHeight();
      const imgWidth = pageWidth;
      const imgHeight = (canvas.height * imgWidth) / canvas.width;

      let heightLeft = imgHeight;
      let position = 0;
      pdf.addImage(imgData, 'JPEG', 0, position, imgWidth, imgHeight, undefined, 'FAST');
      heightLeft -= pageHeight;

      while (heightLeft > 2) {
        position = heightLeft - imgHeight;
        pdf.addPage();
        pdf.addImage(imgData, 'JPEG', 0, position, imgWidth, imgHeight, undefined, 'FAST');
        heightLeft -= pageHeight;
      }

      return { pdf, filename };
    } catch {
      // Fall back to text-based PDF if DOM capture fails
    }
  }

  pdf.setFont('helvetica', 'bold');
  pdf.setFontSize(18);
  pdf.text(cv.fullName.trim() || 'Lebenslauf', 20, 22);
  pdf.setFont('helvetica', 'normal');
  pdf.setFontSize(10.5);
  const lines = pdf.splitTextToSize(formatCvForEmail(cv), 170) as string[];
  let y = 34;
  for (const line of lines) {
    if (y > 278) {
      pdf.addPage();
      y = 20;
    }
    pdf.text(line, 20, y);
    y += 5.5;
  }

  return { pdf, filename };
}

type CvBuilderProps = {
  onExit: () => void;
};

export function CvBuilder({ onExit }: CvBuilderProps) {
  const [cv, setCv] = useState<CvData>(loadDraft);
  const [savedAt, setSavedAt] = useState<string | null>(null);
  const [sendState, setSendState] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const [sendError, setSendError] = useState<string | null>(null);

  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, []);

  const update = <K extends keyof CvData>(field: K, value: CvData[K]) => {
    setCv((current) => ({ ...current, [field]: value }));
    setSendState('idle');
    setSendError(null);
  };

  const saveDraft = () => {
    try {
      localStorage.setItem(storageKey, JSON.stringify(cv));
      const now = new Date();
      setSavedAt(now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));
    } catch {
      setSavedAt(null);
    }
  };

  const handlePrint = async () => {
    try {
      const { pdf, filename } = await generateCvPdf(cv);
      pdf.save(filename);
    } catch {
      window.print();
    }
  };

  const handleSend = async () => {
    const trimmedName = cv.fullName.trim();
    const trimmedEmail = cv.email.trim();
    const trimmedPhone = cv.phone.trim();
    const hasValidEmail = trimmedEmail.length >= 5 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail);
    const hasValidPhone = trimmedPhone.replace(/\D/g, '').length >= 6;

    if (!trimmedName) {
      setSendError('Please enter your full name first.');
      setSendState('error');
      return;
    }

    if (trimmedEmail && !hasValidEmail && !hasValidPhone) {
      setSendError('Please enter a valid email address or phone / WhatsApp number.');
      setSendState('error');
      return;
    }

    if (!hasValidEmail && !hasValidPhone) {
      setSendError('Please enter your email or phone / WhatsApp number so we can reply to you.');
      setSendState('error');
      return;
    }

    setSendError(null);
    setSendState('sending');

    try {
      const { pdf, filename } = await generateCvPdf(cv);
      const pdfBase64 = arrayBufferToBase64(pdf.output('arraybuffer'));

      let dbError: unknown = null;
      try {
        const insertRes = await supabase.from('cv_submissions').insert({
          full_name: trimmedName,
          email: hasValidEmail ? trimmedEmail : null,
          phone: trimmedPhone || null,
          cv_data: cv,
        });
        dbError = insertRes.error;
      } catch (err) {
        dbError = err;
      }

      const languageLevels = cv.languages
        .filter((entry) => entry.name.trim())
        .map((entry) => `${entry.name.trim()}: ${entry.level}`)
        .join(', ');

      const emailPayload = JSON.stringify({
        name: trimmedName,
        email: hasValidEmail ? trimmedEmail : null,
        phone: trimmedPhone || null,
        language: 'CV Builder · Lebenslauf DIN 5008',
        packageName: cv.jobTitle.trim() || 'DIN 5008 CV Review',
        currentLevel: languageLevels || null,
        heading: 'New CV Review Request',
        subject: `New CV review request from ${trimmedName}${cv.jobTitle.trim() ? ` — ${cv.jobTitle.trim()}` : ''}`,
        message: formatCvForEmail(cv),
        attachments: [{ filename, content: pdfBase64 }],
      });

      const localRes = await fetch('/api/send-booking-email', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: emailPayload,
      }).catch(() => null);

      const localIsJson = localRes?.headers.get('content-type')?.includes('application/json') ?? false;
      const localBody = localIsJson ? (await localRes!.json().catch(() => null)) as { success?: boolean } | null : null;
      let emailDelivered = Boolean(localRes?.ok && localBody?.success);

      const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
      const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;
      let edgeAttempted = false;
      if (!emailDelivered && supabaseUrl && supabaseAnonKey) {
        edgeAttempted = true;
        const edgeRes = await fetch(`${supabaseUrl}/functions/v1/send-booking-email`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            apikey: supabaseAnonKey,
            Authorization: `Bearer ${supabaseAnonKey}`,
          },
          body: emailPayload,
        }).catch(() => null);
        const edgeBody = edgeRes ? (await edgeRes.json().catch(() => null)) as { success?: boolean } | null : null;
        emailDelivered = Boolean(edgeRes?.ok && (edgeBody?.success ?? true));
      }

      const emailEndpointResponded = localIsJson || edgeAttempted;
      const failedInProduction = import.meta.env.PROD && !emailDelivered;
      if ((emailEndpointResponded && !emailDelivered) || failedInProduction || (dbError && !emailDelivered)) {
        setSendError('Sending failed. Please check your details and try again.');
        setSendState('error');
        return;
      }

      setSendState('sent');
    } catch {
      setSendError('Sending failed. Please try again.');
      setSendState('error');
    }
  };

  const addEducation = () => update('education', [...cv.education, { id: uid(), school: '', degree: '', period: '', details: '' }]);
  const addExperience = () => update('experience', [...cv.experience, { id: uid(), role: '', employer: '', period: '', details: '' }]);
  const addLanguage = () => update('languages', [...cv.languages, { id: uid(), name: '', level: 'B1', certificate: '' }]);

  const skillList = splitList(cv.skills);
  const certificateList = splitList(cv.certificates);
  const hasPersonalData = Boolean(cv.birthDate || cv.nationality);

  const fieldClass = 'min-h-[48px] w-full rounded-xl border border-[#dce3e8] bg-[#fbfcfd] px-4 text-sm outline-none transition placeholder:text-slate-400 focus:border-[#14b8a6]';
  const labelClass = 'mb-1.5 block text-xs font-extrabold uppercase tracking-wider text-slate-500';
  const addButtonClass = 'inline-flex items-center gap-1.5 rounded-full bg-[#edf8f8] px-3.5 py-2 text-xs font-extrabold text-[#0d8e83] transition hover:bg-[#14b8a6] hover:text-white';

  // DIN 5008 section heading: small caps, letter-spaced, thin rule
  const dinSectionTitle = 'text-[10px] font-extrabold uppercase tracking-[.2em] text-[#1a1a1a]';

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#f7fbfc] text-[#0b2d5b] print:overflow-visible print:bg-white">
      <div className="theme-skyline-mask pointer-events-none fixed inset-x-0 bottom-0 z-0 h-[360px] overflow-hidden sm:h-[450px] lg:h-[520px] print:hidden" aria-hidden="true">
        <img src={germanySkyline} alt="" className="h-full w-full object-cover object-bottom opacity-[0.28] saturate-[0.95]" />
        <div className="absolute inset-0 bg-gradient-to-t from-transparent via-[#f7fbfc]/15 to-[#f7fbfc]/90" />
      </div>
      <header className="sticky top-0 z-30 border-b border-[#dcebef] bg-white/95 backdrop-blur print:hidden">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-5 py-4 lg:px-8">
          <button type="button" onClick={onExit} className="flex items-center gap-3 text-start">
            <img src="/assets/aistudio/lingoin_logo_3d_e8849b28.png" alt="Lingoin" className="h-12 w-auto object-contain sm:h-14" />
            <span className="leading-none">
              <small className="text-[10px] font-medium tracking-[.22em] text-[#14b8a6]">CV BUILDER · LEBENSLAUF DIN 5008</small>
            </span>
          </button>
          <div className="flex flex-wrap items-center gap-2">
            <button type="button" onClick={saveDraft} className="inline-flex items-center gap-2 rounded-full border border-[#0b2d5b]/15 px-4 py-2.5 text-sm font-bold text-[#0b2d5b] transition hover:border-[#14b8a6] hover:text-[#14b8a6]">
              <Save size={16} /> Save
            </button>
            <button type="button" onClick={handlePrint} className="btn-shine relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-[#0b2d5b] px-5 py-2.5 text-sm font-extrabold text-white transition hover:bg-[#08254b]">
              <Download size={16} /> Download PDF
            </button>
          </div>
        </div>
      </header>

      <main className="relative z-10 mx-auto max-w-7xl px-5 py-10 lg:px-8 print:max-w-none print:p-0">
        <div className="print:hidden">
          <span className="section-kicker">Free tool · Ausbildung & job applications</span>
          <h1 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">
            Your <span className="text-[#14b8a6]">tabular Lebenslauf</span> to DIN 5008
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-500">
            German employers expect a strict, plain, tabular CV — not a colorful design. Fill in your details in any language; the preview arranges everything into the official DIN 5008 format. Download the PDF when it is ready, or send it to us for a free review.
          </p>
          {savedAt && <p className="mt-2 text-xs font-semibold text-[#0d8e83]">Draft saved at {savedAt}</p>}
        </div>

        <div className="mt-8 grid items-start gap-8 lg:grid-cols-2 print:block print:mt-0">
          {/* Edit pane */}
          <div className="space-y-6 print:hidden">
            <section className="rounded-[1.75rem] border border-[#dcebef] bg-white p-6 shadow-sm">
              <h2 className="flex items-center gap-2 text-lg font-extrabold"><User size={20} className="text-[#14b8a6]" /> Personal details</h2>
              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <label className="block sm:col-span-2"><span className={labelClass}>Full name *</span><input value={cv.fullName} onChange={(e) => update('fullName', e.target.value)} className={fieldClass} placeholder="First and last name" /></label>
                <label className="block sm:col-span-2"><span className={labelClass}>Target role / field</span><input value={cv.jobTitle} onChange={(e) => update('jobTitle', e.target.value)} className={fieldClass} placeholder="e.g. Pflege · Nursing candidate" /></label>
                <label className="block"><span className={labelClass}>Email</span><input type="email" dir="ltr" value={cv.email} onChange={(e) => update('email', e.target.value)} className={fieldClass} placeholder="you@example.com" /></label>
                <label className="block"><span className={labelClass}>Phone / WhatsApp</span><input type="tel" dir="ltr" value={cv.phone} onChange={(e) => update('phone', e.target.value)} className={fieldClass} placeholder="+00 000 000 000" /></label>
                <label className="block"><span className={labelClass}>City & country</span><input value={cv.address} onChange={(e) => update('address', e.target.value)} className={fieldClass} placeholder="City, Country" /></label>
                <label className="block"><span className={labelClass}>Date of birth</span><input type="date" value={cv.birthDate} onChange={(e) => update('birthDate', e.target.value)} className={fieldClass} /></label>
                <label className="block"><span className={labelClass}>Nationality</span><input value={cv.nationality} onChange={(e) => update('nationality', e.target.value)} className={fieldClass} placeholder="e.g. Moroccan" /></label>
                <label className="block"><span className={labelClass}>Place (for signature)</span><input value={cv.city} onChange={(e) => update('city', e.target.value)} className={fieldClass} placeholder="City shown next to the date" /></label>
              </div>
            </section>

            <section className="rounded-[1.75rem] border border-[#dcebef] bg-white p-6 shadow-sm">
              <h2 className="flex items-center gap-2 text-lg font-extrabold"><Sparkles size={20} className="text-[#14b8a6]" /> Profile summary</h2>
              <textarea value={cv.summary} onChange={(e) => update('summary', e.target.value)} rows={4} className="mt-4 w-full resize-y rounded-xl border border-[#dce3e8] bg-[#fbfcfd] px-4 py-3 text-sm outline-none transition placeholder:text-slate-400 focus:border-[#14b8a6]" placeholder="2–3 short sentences: who you are, your German level, and the role you are applying for." />
            </section>

            <section className="rounded-[1.75rem] border border-[#dcebef] bg-white p-6 shadow-sm">
              <div className="flex items-center justify-between">
                <h2 className="flex items-center gap-2 text-lg font-extrabold"><GraduationCap size={20} className="text-[#14b8a6]" /> Education</h2>
                <button type="button" onClick={addEducation} className={addButtonClass}><Plus size={14} /> Add</button>
              </div>
              <div className="mt-5 space-y-4">
                {cv.education.length === 0 && <p className="text-sm text-slate-400">Schools, diplomas, and degrees — newest first. Leave empty spaces for gaps if needed.</p>}
                {cv.education.map((entry, index) => (
                  <div key={entry.id} className="rounded-2xl bg-[#f7fbfc] p-4">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-extrabold text-slate-400">#{index + 1}</span>
                      <button type="button" onClick={() => update('education', cv.education.filter((item) => item.id !== entry.id))} className="rounded-lg p-1.5 text-slate-400 transition hover:bg-red-50 hover:text-red-500" aria-label="Remove entry"><Trash2 size={15} /></button>
                    </div>
                    <div className="mt-2 grid gap-3 sm:grid-cols-2">
                      <input value={entry.degree} onChange={(e) => update('education', cv.education.map((item) => item.id === entry.id ? { ...item, degree: e.target.value } : item))} className={fieldClass} placeholder="Diploma or degree" />
                      <input value={entry.school} onChange={(e) => update('education', cv.education.map((item) => item.id === entry.id ? { ...item, school: e.target.value } : item))} className={fieldClass} placeholder="School / university, city" />
                      <input value={entry.period} onChange={(e) => update('education', cv.education.map((item) => item.id === entry.id ? { ...item, period: e.target.value } : item))} className={fieldClass} placeholder="e.g. 09/2020 – 06/2024" />
                      <input value={entry.details} onChange={(e) => update('education', cv.education.map((item) => item.id === entry.id ? { ...item, details: e.target.value } : item))} className={fieldClass} placeholder="Notes, grade, focus (optional)" />
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <section className="rounded-[1.75rem] border border-[#dcebef] bg-white p-6 shadow-sm">
              <div className="flex items-center justify-between">
                <h2 className="flex items-center gap-2 text-lg font-extrabold"><BriefcaseBusiness size={20} className="text-[#14b8a6]" /> Experience</h2>
                <button type="button" onClick={addExperience} className={addButtonClass}><Plus size={14} /> Add</button>
              </div>
              <div className="mt-5 space-y-4">
                {cv.experience.length === 0 && <p className="text-sm text-slate-400">Jobs, internships, and volunteering — newest first.</p>}
                {cv.experience.map((entry, index) => (
                  <div key={entry.id} className="rounded-2xl bg-[#f7fbfc] p-4">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-extrabold text-slate-400">#{index + 1}</span>
                      <button type="button" onClick={() => update('experience', cv.experience.filter((item) => item.id !== entry.id))} className="rounded-lg p-1.5 text-slate-400 transition hover:bg-red-50 hover:text-red-500" aria-label="Remove entry"><Trash2 size={15} /></button>
                    </div>
                    <div className="mt-2 grid gap-3 sm:grid-cols-2">
                      <input value={entry.role} onChange={(e) => update('experience', cv.experience.map((item) => item.id === entry.id ? { ...item, role: e.target.value } : item))} className={fieldClass} placeholder="Role or position" />
                      <input value={entry.employer} onChange={(e) => update('experience', cv.experience.map((item) => item.id === entry.id ? { ...item, employer: e.target.value } : item))} className={fieldClass} placeholder="Company / organization, city" />
                      <input value={entry.period} onChange={(e) => update('experience', cv.experience.map((item) => item.id === entry.id ? { ...item, period: e.target.value } : item))} className={fieldClass} placeholder="e.g. 07/2023 – 05/2025" />
                      <input value={entry.details} onChange={(e) => update('experience', cv.experience.map((item) => item.id === entry.id ? { ...item, details: e.target.value } : item))} className={fieldClass} placeholder="Main tasks (optional)" />
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <section className="rounded-[1.75rem] border border-[#dcebef] bg-white p-6 shadow-sm">
              <div className="flex items-center justify-between">
                <h2 className="flex items-center gap-2 text-lg font-extrabold"><Languages size={20} className="text-[#14b8a6]" /> Languages</h2>
                <button type="button" onClick={addLanguage} className={addButtonClass}><Plus size={14} /> Add</button>
              </div>
              <div className="mt-5 space-y-3">
                {cv.languages.length === 0 && <p className="text-sm text-slate-400">German level matters most for Ausbildung applications. Add the certificate name if you have one.</p>}
                {cv.languages.map((entry) => (
                  <div key={entry.id} className="grid gap-3 sm:grid-cols-[1fr_110px_1fr_auto]">
                    <input value={entry.name} onChange={(e) => update('languages', cv.languages.map((item) => item.id === entry.id ? { ...item, name: e.target.value } : item))} className={fieldClass} placeholder="Language" />
                    <select value={entry.level} onChange={(e) => update('languages', cv.languages.map((item) => item.id === entry.id ? { ...item, level: e.target.value } : item))} className={fieldClass}>
                      {levelOptions.map((level) => <option key={level} value={level}>{level}</option>)}
                    </select>
                    <input value={entry.certificate} onChange={(e) => update('languages', cv.languages.map((item) => item.id === entry.id ? { ...item, certificate: e.target.value } : item))} className={fieldClass} placeholder="Certificate (optional)" />
                    <button type="button" onClick={() => update('languages', cv.languages.filter((item) => item.id !== entry.id))} className="rounded-lg p-3 text-slate-400 transition hover:bg-red-50 hover:text-red-500" aria-label="Remove language"><Trash2 size={15} /></button>
                  </div>
                ))}
              </div>
            </section>

            <section className="rounded-[1.75rem] border border-[#dcebef] bg-white p-6 shadow-sm">
              <h2 className="flex items-center gap-2 text-lg font-extrabold"><Star size={20} className="text-[#14b8a6]" /> Skills & certificates</h2>
              <div className="mt-5 space-y-4">
                <label className="block"><span className={labelClass}>Skills (separate with commas)</span><textarea value={cv.skills} onChange={(e) => update('skills', e.target.value)} rows={2} className="w-full resize-y rounded-xl border border-[#dce3e8] bg-[#fbfcfd] px-4 py-3 text-sm outline-none transition placeholder:text-slate-400 focus:border-[#14b8a6]" placeholder="e.g. Teamwork, Patient care, MS Office" /></label>
                <label className="block"><span className={labelClass}>Certificates (separate with commas)</span><textarea value={cv.certificates} onChange={(e) => update('certificates', e.target.value)} rows={2} className="w-full resize-y rounded-xl border border-[#dce3e8] bg-[#fbfcfd] px-4 py-3 text-sm outline-none transition placeholder:text-slate-400 focus:border-[#14b8a6]" placeholder="e.g. Goethe-Zertifikat B1 (2025)" /></label>
              </div>
            </section>

            <section className="rounded-[1.75rem] bg-[#0b2d5b] p-6 text-white">
              <h2 className="flex items-center gap-2 text-lg font-extrabold"><BadgeCheck size={20} className="text-[#8ff4e8]" /> Free CV review</h2>
              <p className="mt-2 text-sm leading-7 text-blue-100">Send your CV to the Lingoin team and we will check it against DIN 5008 and German application standards — free, before you apply.</p>
              <button type="button" onClick={handleSend} disabled={sendState === 'sending' || sendState === 'sent'} className="btn-shine relative mt-5 min-h-[52px] w-full overflow-hidden rounded-full bg-[#f59e0b] px-6 font-extrabold text-[#0b2d5b] transition hover:-translate-y-0.5 hover:bg-[#ffb41d] disabled:cursor-not-allowed disabled:opacity-70">
                {sendState === 'sending' ? 'Sending...' : sendState === 'sent' ? 'Sent — we will contact you' : 'Send my CV for review'}
              </button>
              {sendState === 'sent' && <p className="mt-3 text-center text-xs font-semibold text-[#8ff4e8]">Your full CV PDF has been sent to our team. We will reach out soon.</p>}
              {sendState === 'error' && <p className="mt-3 text-center text-xs font-semibold text-amber-300">{sendError || 'Sending failed. Please try again.'}</p>}
            </section>
          </div>

          {/* Preview pane — strict DIN 5008 tabular Lebenslauf */}
          <div className="lg:sticky lg:top-24 print:static">
            <div className="mb-3 flex items-center justify-between text-xs font-extrabold uppercase tracking-wider text-slate-400 print:hidden">
              <span>Live preview</span>
              <span>A4 · DIN 5008</span>
            </div>
            <div id="cv-print-area" className="mx-auto w-full max-w-[820px] overflow-hidden rounded-[1.25rem] border border-[#dcebef] bg-white shadow-xl shadow-[#0b2d5b]/10 print:max-w-none print:rounded-none print:border-0 print:shadow-none">
              <div className="bg-white px-8 py-10 text-[#1a1a1a] sm:px-12 print:px-14">
                {/* Header: name + role + contact, photo box top right */}
                <div className="flex items-start justify-between gap-6">
                  <div className="min-w-0 flex-1 pt-2">
                    <h1 className="text-2xl font-extrabold uppercase leading-tight tracking-wide text-[#1a1a1a] sm:text-[28px]">{cv.fullName.trim() || 'Vor- und Nachname'}</h1>
                    {cv.jobTitle && <p className="mt-1 text-sm font-semibold text-[#4a4a4a]">{cv.jobTitle}</p>}
                    <div className="mt-4 flex flex-wrap gap-x-4 gap-y-1 text-[12px] text-[#4a4a4a]" dir="ltr">
                      {cv.phone && <span dir="ltr">{cv.phone}</span>}
                      {cv.email && <span dir="ltr" className="break-all">{cv.email}</span>}
                      {cv.address && <span>{cv.address}</span>}
                    </div>
                  </div>
                  {/* Photo placeholder — professional photo recommended (top right) */}
                  <div className="grid h-28 w-24 shrink-0 place-items-center border border-[#c9c9c9] bg-[#f5f5f5] text-[10px] font-semibold uppercase tracking-wider text-[#9a9a9a] sm:h-32 sm:w-26" aria-hidden="true">
                    {cv.fullName.trim() ? <span className="text-xl font-extrabold text-[#7a7a7a]">{initials(cv.fullName)}</span> : <span className="px-2 text-center leading-4">Photo<br />3.5 × 4.5</span>}
                  </div>
                </div>

                <div className="mt-5 h-px w-full bg-[#1a1a1a]" />

                {/* Persönliche Daten */}
                {hasPersonalData && (
                  <section className="mt-6">
                    <h2 className={dinSectionTitle}>Persönliche Daten · Personal details</h2>
                    <table className="mt-2 w-full text-[12.5px]">
                      <tbody>
                        {cv.birthDate && <tr><td className="w-40 py-1 align-top font-semibold text-[#4a4a4a]">Geburtsdatum</td><td className="py-1">{formatDate(cv.birthDate)}</td></tr>}
                        {cv.nationality && <tr><td className="py-1 align-top font-semibold text-[#4a4a4a]">Nationalität</td><td className="py-1">{cv.nationality}</td></tr>}
                      </tbody>
                    </table>
                  </section>
                )}

                {/* Profile summary */}
                {cv.summary.trim() && (
                  <section className="mt-6">
                    <h2 className={dinSectionTitle}>Profil · Profile</h2>
                    <p className="mt-2 text-[12.5px] leading-6 text-[#333333]">{cv.summary}</p>
                  </section>
                )}

                {/* Berufserfahrung — tabular: period left, content right */}
                {cv.experience.some((entry) => entry.role.trim() || entry.employer.trim()) && (
                  <section className="mt-6">
                    <h2 className={dinSectionTitle}>Berufserfahrung · Work experience</h2>
                    <table className="mt-2 w-full text-[12.5px]">
                      <tbody>
                        {cv.experience.filter((entry) => entry.role.trim() || entry.employer.trim()).map((entry) => (
                          <tr key={entry.id} className="align-top">
                            <td className="w-36 py-1.5 pe-4 font-semibold text-[#4a4a4a]" dir="ltr">{entry.period}</td>
                            <td className="py-1.5">
                              <span className="font-bold">{entry.role || '—'}</span>
                              {entry.employer && <span className="text-[#4a4a4a]"> · {entry.employer}</span>}
                              {entry.details && <span className="block text-[#4a4a4a]">{entry.details}</span>}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </section>
                )}

                {/* Ausbildung — tabular */}
                {cv.education.some((entry) => entry.degree.trim() || entry.school.trim()) && (
                  <section className="mt-6">
                    <h2 className={dinSectionTitle}>Ausbildung · Education</h2>
                    <table className="mt-2 w-full text-[12.5px]">
                      <tbody>
                        {cv.education.filter((entry) => entry.degree.trim() || entry.school.trim()).map((entry) => (
                          <tr key={entry.id} className="align-top">
                            <td className="w-36 py-1.5 pe-4 font-semibold text-[#4a4a4a]" dir="ltr">{entry.period}</td>
                            <td className="py-1.5">
                              <span className="font-bold">{entry.degree || '—'}</span>
                              {entry.school && <span className="text-[#4a4a4a]"> · {entry.school}</span>}
                              {entry.details && <span className="block text-[#4a4a4a]">{entry.details}</span>}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </section>
                )}

                {/* Sprachkenntnisse — tabular */}
                {cv.languages.some((entry) => entry.name.trim()) && (
                  <section className="mt-6">
                    <h2 className={dinSectionTitle}>Sprachkenntnisse · Languages</h2>
                    <table className="mt-2 w-full text-[12.5px]">
                      <tbody>
                        {cv.languages.filter((entry) => entry.name.trim()).map((entry) => (
                          <tr key={entry.id}>
                            <td className="w-36 py-1.5 pe-4 font-semibold">{entry.name}</td>
                            <td className="py-1.5">{entry.level}{entry.certificate.trim() && <span className="text-[#4a4a4a]"> ({entry.certificate})</span>}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </section>
                )}

                {/* Kenntnisse & Zertifikate */}
                {(skillList.length > 0 || certificateList.length > 0) && (
                  <section className="mt-6">
                    <h2 className={dinSectionTitle}>Kenntnisse & Zertifikate · Skills & certificates</h2>
                    <table className="mt-2 w-full text-[12.5px]">
                      <tbody>
                        {skillList.length > 0 && (
                          <tr className="align-top">
                            <td className="w-36 py-1.5 pe-4 font-semibold text-[#4a4a4a]">Kenntnisse</td>
                            <td className="py-1.5">{skillList.join(', ')}</td>
                          </tr>
                        )}
                        {certificateList.length > 0 && (
                          <tr className="align-top">
                            <td className="w-36 py-1.5 pe-4 font-semibold text-[#4a4a4a]">Zertifikate</td>
                            <td className="py-1.5">{certificateList.join(', ')}</td>
                          </tr>
                        )}
                      </tbody>
                    </table>
                  </section>
                )}

                {/* Ort, Datum + signature — the classic German closing */}
                <div className="mt-10 flex items-end justify-between gap-8 text-[12.5px]">
                  <p className="text-[#4a4a4a]">{cv.city.trim() || 'Ort'}, {new Date().toLocaleDateString('de-DE', { day: '2-digit', month: '2-digit', year: 'numeric' })}</p>
                  <div className="w-52 text-center">
                    <div className="h-10" />
                    <div className="border-t border-[#1a1a1a] pt-1 text-[11px] text-[#4a4a4a]">{cv.fullName.trim() ? `${cv.fullName.trim()} (Unterschrift)` : 'Unterschrift'}</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
