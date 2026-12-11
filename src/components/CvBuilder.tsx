import { type ChangeEvent, useEffect, useRef, useState } from 'react';
import {
  BadgeCheck,
  BriefcaseBusiness,
  Camera,
  Download,
  GraduationCap,
  Heart,
  Languages,
  Plus,
  Save,
  Star,
  Trash2,
  User,
  X,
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
  birthPlace: string;
  nationality: string;
  photoDataUrl: string;
  summary: string;
  education: EducationEntry[];
  experience: ExperienceEntry[];
  languages: LanguageEntry[];
  skills: string;
  certificates: string;
  hobbies: string;
  city: string;
};

const levelOptions = [
  'A1',
  'A2',
  'B1',
  'B2',
  'C1',
  'C2',
  'Muttersprache',
  'Verhandlungssicher',
  'Fließend',
  'Grundlagen',
  'Native',
];

const emptyCv: CvData = {
  fullName: '',
  jobTitle: '',
  email: '',
  phone: '',
  address: '',
  birthDate: '',
  birthPlace: '',
  nationality: '',
  photoDataUrl: '',
  summary: '',
  education: [],
  experience: [],
  languages: [],
  skills: '',
  certificates: '',
  hobbies: '',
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

function splitList(value: string) {
  return value.split(/[,\n]/).map((item) => item.trim()).filter(Boolean);
}

function formatDate(iso: string) {
  if (!iso) return '';
  const [year, month, day] = iso.split('-');
  if (!year || !month || !day) return iso;
  return `${day}.${month}.${year}`;
}

function hasAnyUserInput(cv: CvData): boolean {
  return Boolean(
    cv.fullName.trim() ||
      cv.address.trim() ||
      cv.phone.trim() ||
      cv.email.trim() ||
      cv.birthDate ||
      cv.birthPlace.trim() ||
      cv.nationality.trim() ||
      cv.photoDataUrl ||
      cv.education.length > 0 ||
      cv.experience.length > 0 ||
      cv.languages.length > 0 ||
      cv.skills.trim() ||
      cv.certificates.trim() ||
      cv.hobbies.trim() ||
      cv.city.trim(),
  );
}

function formatCvForEmail(cv: CvData): string {
  const sections: string[] = [];

  const birthCombined = [formatDate(cv.birthDate), cv.birthPlace.trim()].filter(Boolean).join(', ');
  const personalLines = [
    `Name: ${cv.fullName.trim()}`,
    cv.jobTitle.trim() ? `Target role / field: ${cv.jobTitle.trim()}` : '',
    cv.address.trim() ? `Anschrift: ${cv.address.trim()}` : '',
    cv.phone.trim() ? `Telefon / WhatsApp: ${cv.phone.trim()}` : '',
    cv.email.trim() ? `E-Mail: ${cv.email.trim()}` : '',
    birthCombined ? `Geburtsdatum, -ort: ${birthCombined}` : '',
    cv.nationality.trim() ? `Nationalität: ${cv.nationality.trim()}` : '',
    cv.city.trim() ? `Ort: ${cv.city.trim()}` : '',
  ].filter(Boolean);

  if (personalLines.length > 0) {
    sections.push(`PERSÖNLICHE DATEN\n${personalLines.join('\n')}`);
  }

  const educationLines = cv.education
    .filter((entry) => entry.degree.trim() || entry.school.trim() || entry.period.trim() || entry.details.trim())
    .map((entry) => {
      const header = [
        entry.period.trim() ? `[${entry.period.trim()}]` : '',
        entry.degree.trim() || 'Abschluss',
        entry.school.trim() ? `— ${entry.school.trim()}` : '',
      ]
        .filter(Boolean)
        .join(' ');
      return entry.details.trim() ? `• ${header}\n  ${entry.details.trim()}` : `• ${header}`;
    });
  if (educationLines.length > 0) {
    sections.push(`BILDUNGSWEG\n${educationLines.join('\n')}`);
  }

  const experienceLines = cv.experience
    .filter((entry) => entry.role.trim() || entry.employer.trim() || entry.period.trim() || entry.details.trim())
    .map((entry) => {
      const header = [
        entry.period.trim() ? `[${entry.period.trim()}]` : '',
        entry.role.trim() || 'Tätigkeit',
        entry.employer.trim() ? `bei ${entry.employer.trim()}` : '',
      ]
        .filter(Boolean)
        .join(' ');
      return entry.details.trim() ? `• ${header}\n  Aufgaben: ${entry.details.trim()}` : `• ${header}`;
    });
  if (experienceLines.length > 0) {
    sections.push(`PRAXISERFAHRUNG\n${experienceLines.join('\n')}`);
  }

  const languageLines = cv.languages
    .filter((entry) => entry.name.trim())
    .map((entry) => {
      const detail = [entry.level, entry.certificate.trim()].filter(Boolean).join(', ');
      return `• ${entry.name.trim()} (${detail})`;
    });
  if (languageLines.length > 0) {
    sections.push(`SPRACHKENNTNISSE\n${languageLines.join('\n')}`);
  }

  if (cv.skills.trim()) {
    sections.push(`COMPUTERKENNTNISSE\n${cv.skills.trim()}`);
  }

  if (cv.certificates.trim()) {
    sections.push(`SONSTIGES\n${cv.certificates.trim()}`);
  }

  if (cv.hobbies.trim()) {
    sections.push(`HOBBYS & INTERESSEN\n${cv.hobbies.trim()}`);
  }

  if (cv.summary.trim()) {
    sections.push(`ADDITIONAL NOTES\n${cv.summary.trim()}`);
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

async function resizePhotoFile(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Could not read image'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error('Invalid image file'));
      img.onload = () => {
        const maxW = 360;
        const maxH = 450;
        const scale = Math.min(maxW / img.width, maxH / img.height, 1);
        const w = Math.max(1, Math.round(img.width * scale));
        const h = Math.max(1, Math.round(img.height * scale));
        const canvas = document.createElement('canvas');
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(typeof reader.result === 'string' ? reader.result : '');
          return;
        }
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, w, h);
        ctx.drawImage(img, 0, 0, w, h);
        resolve(canvas.toDataURL('image/jpeg', 0.86));
      };
      img.src = typeof reader.result === 'string' ? reader.result : '';
    };
    reader.readAsDataURL(file);
  });
}

async function generateCvPdf(cv: CvData): Promise<{ pdf: jsPDF; filename: string }> {
  const filename = buildCvPdfFilename(cv.fullName);
  const element = document.getElementById('cv-print-area');
  const pdf = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4', compress: true });
  const removePlaceholders = hasAnyUserInput(cv);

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
            if (removePlaceholders) {
              clonedArea.querySelectorAll('[data-cv-placeholder="true"], [data-cv-empty-section="true"]').forEach((node) => {
                node.remove();
              });
            }
          }
        },
      });

      const imgData = canvas.toDataURL('image/jpeg', 0.92);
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
  pdf.text(cv.fullName.trim() || 'LEBENSLAUF', 20, 22);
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
  const [photoError, setPhotoError] = useState<string | null>(null);
  const photoInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, []);

  const update = <K extends keyof CvData>(field: K, value: CvData[K]) => {
    setCv((current) => ({ ...current, [field]: value }));
    setSendState('idle');
    setSendError(null);
  };

  const handlePhotoChange = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setPhotoError('Please choose a valid image file (JPG, PNG, or WebP).');
      return;
    }
    setPhotoError(null);
    try {
      const dataUrl = await resizePhotoFile(file);
      update('photoDataUrl', dataUrl);
    } catch {
      setPhotoError('Could not load that image. Please try another photo.');
    }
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
        language: 'CV Builder · Lebenslauf',
        packageName: cv.jobTitle.trim() || 'German CV Review',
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

  const filledEducation = cv.education.filter((e) => e.degree.trim() || e.school.trim() || e.period.trim() || e.details.trim());
  const filledExperience = cv.experience.filter((e) => e.role.trim() || e.employer.trim() || e.period.trim() || e.details.trim());
  const filledLanguages = cv.languages.filter((e) => e.name.trim());
  const computerSkillsItems = splitList(cv.skills);
  const otherItems = splitList(cv.certificates);
  const hasComputerSkills = computerSkillsItems.length > 0;
  const hasOtherSkills = otherItems.length > 0;
  const hasAnySkillsRow = filledLanguages.length > 0 || hasComputerSkills || hasOtherSkills;
  const anyUserInput = hasAnyUserInput(cv);

  const birthCombined = [formatDate(cv.birthDate), cv.birthPlace.trim()].filter(Boolean).join(', ');
  const todayDe = new Date().toLocaleDateString('de-DE', { day: '2-digit', month: '2-digit', year: 'numeric' });

  const fieldClass = 'min-h-[48px] w-full rounded-xl border border-[#dce3e8] bg-[#fbfcfd] px-4 text-sm outline-none transition placeholder:text-slate-400 focus:border-[#14b8a6]';
  const labelClass = 'mb-1.5 block text-xs font-extrabold uppercase tracking-wider text-slate-500';
  const addButtonClass = 'inline-flex items-center gap-1.5 rounded-full bg-[#edf8f8] px-3.5 py-2 text-xs font-extrabold text-[#0d8e83] transition hover:bg-[#14b8a6] hover:text-white whitespace-nowrap shrink-0';

  const templateSectionHeading = 'text-[13.5px] font-bold text-[#111111]';
  const templateRule = 'mt-1 h-[1px] w-full bg-[#111111]';

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#f7fbfc] text-[#0b2d5b] print:overflow-visible print:bg-white">
      <div className="theme-skyline-mask pointer-events-none fixed inset-x-0 bottom-0 z-0 h-[360px] overflow-hidden sm:h-[450px] lg:h-[520px] print:hidden" aria-hidden="true">
        <img src={germanySkyline} alt="" className="h-full w-full object-cover object-bottom opacity-[0.28] saturate-[0.95]" />
        <div className="absolute inset-0 bg-gradient-to-t from-transparent via-[#f7fbfc]/15 to-[#f7fbfc]/90" />
      </div>
      <header className="sticky top-0 z-30 border-b border-[#dcebef] bg-white/95 backdrop-blur print:hidden">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-5 py-4 lg:px-8">
          <button type="button" onClick={onExit} className="flex items-center gap-3 text-start">
            <img src="/assets/aistudio/lingoin_logo_3d_e8849b28.png" alt="Lingoin" className="h-14 w-auto object-contain sm:h-16 lg:h-[4.25rem] transition-transform duration-200 hover:scale-[1.02] filter drop-shadow-[0_1px_2px_rgba(11,45,91,0.06)]" />
            <span className="leading-none">
              <small className="text-[10px] font-medium tracking-[.22em] text-[#14b8a6]">CV BUILDER · LEBENSLAUF</small>
            </span>
          </button>
          <div className="flex flex-wrap items-center gap-2">
            <button type="button" onClick={saveDraft} className="inline-flex items-center gap-2 rounded-full border border-[#0b2d5b]/15 px-4 py-2.5 text-sm font-bold text-[#0b2d5b] transition hover:border-[#14b8a6] hover:text-[#14b8a6] whitespace-nowrap shrink-0">
              <Save size={16} /> Save
            </button>
            <button type="button" onClick={handlePrint} className="btn-shine relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-[#0b2d5b] px-5 py-2.5 text-sm font-extrabold text-white transition hover:bg-[#08254b] whitespace-nowrap shrink-0">
              <Download size={16} /> Download PDF
            </button>
          </div>
        </div>
      </header>

      <main className="relative z-10 mx-auto max-w-7xl px-5 py-10 lg:px-8 print:max-w-none print:p-0">
        <div className="print:hidden">
          <span className="section-kicker">Free tool · Ausbildung & job applications</span>
          <h1 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">
            Your <span className="text-[#14b8a6]">German Lebenslauf</span> template
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-500">
            German employers and Ausbildung companies expect a clear, structured tabular Lebenslauf. Fill in your details below and watch the official template update in real time — download the PDF when ready, or send it to us for a free review.
          </p>
          {savedAt && <p className="mt-2 text-xs font-semibold text-[#0d8e83]">Draft saved at {savedAt}</p>}
        </div>

        <div className="mt-8 grid items-start gap-8 lg:grid-cols-2 print:mt-0 print:block">
          {/* Edit pane */}
          <div className="space-y-6 print:hidden">
            <section className="rounded-[1.75rem] border border-[#dcebef] bg-white p-6 shadow-sm">
              <h2 className="flex items-center gap-2 text-lg font-extrabold"><User size={20} className="text-[#14b8a6]" /> Personal details (Persönliche Daten)</h2>
              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <label className="block sm:col-span-2"><span className={labelClass}>Name *</span><input value={cv.fullName} onChange={(e) => update('fullName', e.target.value)} className={fieldClass} placeholder="First and last name" /></label>
                <label className="block sm:col-span-2"><span className={labelClass}>Address (Anschrift)</span><input value={cv.address} onChange={(e) => update('address', e.target.value)} className={fieldClass} placeholder="Street, postal code, city, country" /></label>
                <label className="block"><span className={labelClass}>Phone / WhatsApp (Telefon)</span><input type="tel" dir="ltr" value={cv.phone} onChange={(e) => update('phone', e.target.value)} className={fieldClass} placeholder="+212 600 000 000" /></label>
                <label className="block"><span className={labelClass}>Email (E-Mail)</span><input type="email" dir="ltr" value={cv.email} onChange={(e) => update('email', e.target.value)} className={fieldClass} placeholder="you@example.com" /></label>
                <label className="block"><span className={labelClass}>Date of birth (Geburtsdatum)</span><input type="date" value={cv.birthDate} onChange={(e) => update('birthDate', e.target.value)} className={fieldClass} /></label>
                <label className="block"><span className={labelClass}>Place of birth (Geburtsort)</span><input value={cv.birthPlace} onChange={(e) => update('birthPlace', e.target.value)} className={fieldClass} placeholder="e.g. Casablanca" /></label>
                <label className="block"><span className={labelClass}>Target role / field (optional)</span><input value={cv.jobTitle} onChange={(e) => update('jobTitle', e.target.value)} className={fieldClass} placeholder="e.g. Pflege · Ausbildung" /></label>
                <label className="block"><span className={labelClass}>Place for signature (Ort)</span><input value={cv.city} onChange={(e) => update('city', e.target.value)} className={fieldClass} placeholder="City shown at the bottom" /></label>

                <div className="sm:col-span-2 pt-1">
                  <span className={labelClass}>Photo (Foto)</span>
                  <div className="flex flex-wrap items-center gap-3">
                    <input
                      ref={photoInputRef}
                      type="file"
                      accept="image/*"
                      onChange={handlePhotoChange}
                      className="sr-only"
                    />
                    <button
                      type="button"
                      onClick={() => photoInputRef.current?.click()}
                      className="inline-flex min-h-[42px] items-center gap-2 rounded-xl border border-[#dce3e8] bg-[#fbfcfd] px-4 py-2 text-xs font-extrabold text-[#0b2d5b] transition hover:border-[#14b8a6] hover:text-[#0d8e83]"
                    >
                      <Camera size={15} className="text-[#14b8a6]" />
                      <span>{cv.photoDataUrl ? 'Change photo' : 'Upload photo'}</span>
                    </button>
                    {cv.photoDataUrl && (
                      <button
                        type="button"
                        onClick={() => update('photoDataUrl', '')}
                        className="inline-flex min-h-[42px] items-center gap-1.5 rounded-xl border border-red-200 bg-red-50/60 px-3.5 py-2 text-xs font-bold text-red-600 transition hover:bg-red-100"
                      >
                        <X size={14} />
                        <span>Remove photo</span>
                      </button>
                    )}
                    <span className="text-xs text-slate-400">Optional portrait photo shown in the top-right Foto frame.</span>
                  </div>
                  {photoError && <p className="mt-1.5 text-xs font-semibold text-red-600">{photoError}</p>}
                </div>
              </div>
            </section>

            <section className="rounded-[1.75rem] border border-[#dcebef] bg-white p-6 shadow-sm">
              <div className="flex items-center justify-between gap-3">
                <h2 className="flex items-center gap-2 text-lg font-extrabold"><GraduationCap size={20} className="text-[#14b8a6]" /> Education (Bildungsweg)</h2>
                <button type="button" onClick={addEducation} className={addButtonClass}><Plus size={14} /> Add</button>
              </div>
              <div className="mt-5 space-y-4">
                {cv.education.length === 0 && <p className="text-sm text-slate-400">Schools, diplomas, and expected graduation — newest first (e.g. MM/YYYY or MM/YYYY – MM/YYYY).</p>}
                {cv.education.map((entry, index) => (
                  <div key={entry.id} className="rounded-2xl bg-[#f7fbfc] p-4">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-extrabold text-slate-400">#{index + 1}</span>
                      <button type="button" onClick={() => update('education', cv.education.filter((item) => item.id !== entry.id))} className="rounded-lg p-1.5 text-slate-400 transition hover:bg-red-50 hover:text-red-500" aria-label="Remove education entry"><Trash2 size={15} /></button>
                    </div>
                    <div className="mt-2 grid gap-3 sm:grid-cols-2">
                      <input value={entry.period} onChange={(e) => update('education', cv.education.map((item) => item.id === entry.id ? { ...item, period: e.target.value } : item))} className={fieldClass} placeholder="Period (e.g. 09/2020 – 06/2024)" dir="ltr" />
                      <input value={entry.degree} onChange={(e) => update('education', cv.education.map((item) => item.id === entry.id ? { ...item, degree: e.target.value } : item))} className={fieldClass} placeholder="Degree or school level" />
                      <input value={entry.school} onChange={(e) => update('education', cv.education.map((item) => item.id === entry.id ? { ...item, school: e.target.value } : item))} className={fieldClass} placeholder="School / university, city (optional)" />
                      <input value={entry.details} onChange={(e) => update('education', cv.education.map((item) => item.id === entry.id ? { ...item, details: e.target.value } : item))} className={fieldClass} placeholder="Grade or focus (optional)" />
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <section className="rounded-[1.75rem] border border-[#dcebef] bg-white p-6 shadow-sm">
              <div className="flex items-center justify-between gap-3">
                <h2 className="flex items-center gap-2 text-lg font-extrabold"><BriefcaseBusiness size={20} className="text-[#14b8a6]" /> Practical experience (Praxiserfahrung)</h2>
                <button type="button" onClick={addExperience} className={addButtonClass}><Plus size={14} /> Add</button>
              </div>
              <div className="mt-5 space-y-4">
                {cv.experience.length === 0 && <p className="text-sm text-slate-400">Internships, jobs, clinical placements, and volunteering — newest first.</p>}
                {cv.experience.map((entry, index) => (
                  <div key={entry.id} className="rounded-2xl bg-[#f7fbfc] p-4">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-extrabold text-slate-400">#{index + 1}</span>
                      <button type="button" onClick={() => update('experience', cv.experience.filter((item) => item.id !== entry.id))} className="rounded-lg p-1.5 text-slate-400 transition hover:bg-red-50 hover:text-red-500" aria-label="Remove experience entry"><Trash2 size={15} /></button>
                    </div>
                    <div className="mt-2 grid gap-3 sm:grid-cols-2">
                      <input value={entry.period} onChange={(e) => update('experience', cv.experience.map((item) => item.id === entry.id ? { ...item, period: e.target.value } : item))} className={fieldClass} placeholder="Period (e.g. 07/2023 – 05/2025)" dir="ltr" />
                      <input value={entry.role} onChange={(e) => update('experience', cv.experience.map((item) => item.id === entry.id ? { ...item, role: e.target.value } : item))} className={fieldClass} placeholder="Internship / role (e.g. Praktikum)" />
                      <input value={entry.employer} onChange={(e) => update('experience', cv.experience.map((item) => item.id === entry.id ? { ...item, employer: e.target.value } : item))} className={fieldClass} placeholder="Company / hospital, city" />
                      <input value={entry.details} onChange={(e) => update('experience', cv.experience.map((item) => item.id === entry.id ? { ...item, details: e.target.value } : item))} className={fieldClass} placeholder="Tasks / Aufgaben (optional)" />
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <section className="rounded-[1.75rem] border border-[#dcebef] bg-white p-6 shadow-sm">
              <div className="flex items-center justify-between gap-3">
                <h2 className="flex items-center gap-2 text-lg font-extrabold"><Languages size={20} className="text-[#14b8a6]" /> Languages (Sprachkenntnisse)</h2>
                <button type="button" onClick={addLanguage} className={addButtonClass}><Plus size={14} /> Add</button>
              </div>
              <div className="mt-5 space-y-3">
                {cv.languages.length === 0 && <p className="text-sm text-slate-400">List your languages and levels (e.g. Deutsch B1/B2, Englisch, Französisch, Arabisch Muttersprache).</p>}
                {cv.languages.map((entry) => (
                  <div key={entry.id} className="grid gap-3 sm:grid-cols-[1fr_140px_1fr_auto]">
                    <input value={entry.name} onChange={(e) => update('languages', cv.languages.map((item) => item.id === entry.id ? { ...item, name: e.target.value } : item))} className={fieldClass} placeholder="Language" />
                    <select value={entry.level} onChange={(e) => update('languages', cv.languages.map((item) => item.id === entry.id ? { ...item, level: e.target.value } : item))} className={fieldClass}>
                      {levelOptions.map((level) => <option key={level} value={level}>{level}</option>)}
                    </select>
                    <input value={entry.certificate} onChange={(e) => update('languages', cv.languages.map((item) => item.id === entry.id ? { ...item, certificate: e.target.value } : item))} className={fieldClass} placeholder="Note / certificate (optional)" />
                    <button type="button" onClick={() => update('languages', cv.languages.filter((item) => item.id !== entry.id))} className="rounded-lg p-3 text-slate-400 transition hover:bg-red-50 hover:text-red-500" aria-label="Remove language"><Trash2 size={15} /></button>
                  </div>
                ))}
              </div>
            </section>

            <section className="rounded-[1.75rem] border border-[#dcebef] bg-white p-6 shadow-sm">
              <h2 className="flex items-center gap-2 text-lg font-extrabold"><Star size={20} className="text-[#14b8a6]" /> Computer skills & other (Kenntnisse)</h2>
              <div className="mt-5 space-y-4">
                <label className="block">
                  <span className={labelClass}>Computerkenntnisse (separate with commas)</span>
                  <textarea value={cv.skills} onChange={(e) => update('skills', e.target.value)} rows={2} className="w-full resize-y rounded-xl border border-[#dce3e8] bg-[#fbfcfd] px-4 py-3 text-sm outline-none transition placeholder:text-slate-400 focus:border-[#14b8a6]" placeholder="e.g. Microsoft Office (gute Kenntnisse in Word, Excel, PowerPoint)" />
                </label>
                <label className="block">
                  <span className={labelClass}>Sonstiges — Certificates, driving license & other</span>
                  <textarea value={cv.certificates} onChange={(e) => update('certificates', e.target.value)} rows={2} className="w-full resize-y rounded-xl border border-[#dce3e8] bg-[#fbfcfd] px-4 py-3 text-sm outline-none transition placeholder:text-slate-400 focus:border-[#14b8a6]" placeholder="e.g. Führerschein der Klasse B, Goethe-Zertifikat B1 (2025)" />
                </label>
              </div>
            </section>

            <section className="rounded-[1.75rem] border border-[#dcebef] bg-white p-6 shadow-sm">
              <h2 className="flex items-center gap-2 text-lg font-extrabold"><Heart size={20} className="text-[#14b8a6]" /> Hobbies & interests (Hobbys & Interessen)</h2>
              <div className="mt-5">
                <label className="block">
                  <span className={labelClass}>Hobbys & Interessen</span>
                  <input value={cv.hobbies} onChange={(e) => update('hobbies', e.target.value)} className={fieldClass} placeholder="e.g. Lesen, Filme, Reisen, Sport" />
                </label>
              </div>
            </section>

            <section className="rounded-[1.75rem] bg-[#0b2d5b] p-6 text-white">
              <h2 className="flex items-center gap-2 text-lg font-extrabold"><BadgeCheck size={20} className="text-[#8ff4e8]" /> Free CV review</h2>
              <p className="mt-2 text-sm leading-7 text-blue-100">Send your CV to the Lingoin team and we will check it against German application standards — free, before you apply.</p>
              <button type="button" onClick={handleSend} disabled={sendState === 'sending' || sendState === 'sent'} className="btn-shine relative mt-5 min-h-[52px] w-full overflow-hidden rounded-full bg-[#f59e0b] px-6 font-extrabold text-[#0b2d5b] transition hover:-translate-y-0.5 hover:bg-[#ffb41d] disabled:cursor-not-allowed disabled:opacity-70">
                {sendState === 'sending' ? 'Sending...' : sendState === 'sent' ? 'Sent — we will contact you' : 'Send my CV for review'}
              </button>
              {sendState === 'sent' && <p className="mt-3 text-center text-xs font-semibold text-[#8ff4e8]">Your full CV PDF has been sent to our team. We will reach out soon.</p>}
              {sendState === 'error' && <p className="mt-3 text-center text-xs font-semibold text-amber-300">{sendError || 'Sending failed. Please try again.'}</p>}
            </section>
          </div>

          {/* Preview pane — matching uploaded German Lebenslauf template */}
          <div className="lg:sticky lg:top-24 print:static">
            <div className="mb-3 flex items-center justify-between text-xs font-extrabold uppercase tracking-wider text-slate-400 print:hidden">
              <span>Live preview</span>
              <span>A4 · Lebenslauf</span>
            </div>
            <div id="cv-print-area" className="mx-auto w-full max-w-[820px] overflow-hidden rounded-[1.25rem] border border-[#dcebef] bg-white shadow-xl shadow-[#0b2d5b]/10 print:max-w-none print:rounded-none print:border-0 print:shadow-none">
              <div
                className="min-h-[1040px] bg-white px-7 py-10 text-[#111111] sm:px-14 sm:py-14 print:px-14 print:py-14"
                style={{ fontFamily: 'Arial, Helvetica, sans-serif' }}
              >
                {/* Title */}
                <h1 className="text-[28px] font-bold uppercase leading-none tracking-[0.01em] text-[#111111] sm:text-[31px]">
                  LEBENSLAUF
                </h1>

                {/* Persönliche Daten (left) + Foto (right) */}
                <div className="mt-6 flex items-start justify-between gap-7 sm:gap-10">
                  <div className="min-w-0 flex-1">
                    <h2 className={templateSectionHeading}>Persönliche Daten:</h2>
                    <div className={templateRule} />
                    <div className="mt-3 space-y-2.5 text-[13px] leading-[1.45]">
                      <p className={cv.fullName.trim() ? 'text-[#111111]' : 'text-[#737373]'}>
                        {cv.fullName.trim() || 'Name'}
                      </p>
                      <p className={cv.address.trim() ? 'text-[#111111]' : 'text-[#737373]'}>
                        {cv.address.trim() || 'Anschrift'}
                      </p>
                      <p className={cv.phone.trim() ? 'text-[#111111]' : 'text-[#737373]'} dir="ltr">
                        {cv.phone.trim() || 'Telefon'}
                      </p>
                      <p className={`${cv.email.trim() ? 'text-[#111111]' : 'text-[#737373]'} break-all`} dir="ltr">
                        {cv.email.trim() || 'E-Mail'}
                      </p>
                      <p className={birthCombined ? 'text-[#111111]' : 'text-[#737373]'}>
                        {birthCombined || 'Geburtsdatum, -ort'}
                      </p>
                    </div>
                  </div>

                  {/* Rounded Foto placeholder matching template */}
                  <div className="grid h-[132px] w-[106px] shrink-0 place-items-center overflow-hidden rounded-[16px] bg-[#ededed] sm:h-[148px] sm:w-[118px]">
                    {cv.photoDataUrl ? (
                      <img
                        src={cv.photoDataUrl}
                        alt={cv.fullName.trim() || 'Foto'}
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <span className="text-[12.5px] font-normal text-[#111111]">Foto</span>
                    )}
                  </div>
                </div>

                {/* Bildungsweg */}
                <section
                  data-cv-empty-section={anyUserInput && filledEducation.length === 0 ? 'true' : undefined}
                  className={`mt-7 ${anyUserInput && filledEducation.length === 0 ? 'print:hidden' : ''}`}
                >
                  <h2 className={templateSectionHeading}>Bildungsweg:</h2>
                  <div className={templateRule} />
                  <table className="mt-3 w-full border-collapse text-[13px] leading-[1.45]">
                    <tbody>
                      {filledEducation.length > 0 ? (
                        filledEducation.map((entry) => {
                          const titleParts = [entry.degree.trim(), entry.school.trim()].filter(Boolean).join(' · ');
                          return (
                            <tr key={entry.id} className="align-top">
                              <td className="w-32 py-1.5 pe-4 tabular-nums text-[#111111] sm:w-44" dir="ltr">
                                {entry.period.trim() || 'MM/JJJJ'}
                              </td>
                              <td className="py-1.5 text-[#111111]">
                                <div>{titleParts || '—'}</div>
                                {entry.details.trim() && (
                                  <div className="text-[#333333]">{entry.details.trim()}</div>
                                )}
                              </td>
                            </tr>
                          );
                        })
                      ) : (
                        <>
                          <tr data-cv-placeholder="true" className="align-top text-[#737373]">
                            <td className="w-32 py-1.5 pe-4 tabular-nums sm:w-44" dir="ltr">MM/JJJJ</td>
                            <td className="py-1.5">voraussichtlich: Realschulabschluss mit gutem Erfolg</td>
                          </tr>
                          <tr data-cv-placeholder="true" className="align-top text-[#737373]">
                            <td className="w-32 py-1.5 pe-4 tabular-nums sm:w-44" dir="ltr">MM/JJJJ – MM/JJJJ</td>
                            <td className="py-1.5">Besuch der Realschule</td>
                          </tr>
                          <tr data-cv-placeholder="true" className="align-top text-[#737373]">
                            <td className="w-32 py-1.5 pe-4 tabular-nums sm:w-44" dir="ltr">MM/JJJJ – MM/JJJJ</td>
                            <td className="py-1.5">Besuch der Grundschule</td>
                          </tr>
                        </>
                      )}
                    </tbody>
                  </table>
                </section>

                {/* Praxiserfahrung */}
                <section
                  data-cv-empty-section={anyUserInput && filledExperience.length === 0 ? 'true' : undefined}
                  className={`mt-7 ${anyUserInput && filledExperience.length === 0 ? 'print:hidden' : ''}`}
                >
                  <h2 className={templateSectionHeading}>Praxiserfahrung:</h2>
                  <div className={templateRule} />
                  <table className="mt-3 w-full border-collapse text-[13px] leading-[1.45]">
                    <tbody>
                      {filledExperience.length > 0 ? (
                        filledExperience.map((entry) => {
                          const roleLine =
                            entry.role.trim() && entry.employer.trim()
                              ? `${entry.role.trim()} bei ${entry.employer.trim()}`
                              : entry.role.trim() || entry.employer.trim() || '—';
                          return (
                            <tr key={entry.id} className="align-top">
                              <td className="w-32 py-1.5 pe-4 tabular-nums text-[#111111] sm:w-44" dir="ltr">
                                {entry.period.trim() || 'MM/JJJJ'}
                              </td>
                              <td className="py-1.5 text-[#111111]">
                                <div>{roleLine}</div>
                                {entry.details.trim() && (
                                  <div className="mt-0.5 text-[#111111]">Aufgaben: {entry.details.trim()}</div>
                                )}
                              </td>
                            </tr>
                          );
                        })
                      ) : (
                        <>
                          <tr data-cv-placeholder="true" className="align-top text-[#737373]">
                            <td className="w-32 py-1.5 pe-4 tabular-nums sm:w-44" dir="ltr">MM/JJJJ – MM/JJJJ</td>
                            <td className="py-1.5">
                              <div>Praktikum bei …</div>
                              <div className="mt-0.5">Aufgaben:</div>
                            </td>
                          </tr>
                          <tr data-cv-placeholder="true" className="align-top text-[#737373]">
                            <td className="w-32 py-1.5 pe-4 tabular-nums sm:w-44" dir="ltr">MM/JJJJ</td>
                            <td className="py-1.5">Schulpraktikum …</td>
                          </tr>
                        </>
                      )}
                    </tbody>
                  </table>
                </section>

                {/* Kenntnisse & Fähigkeiten */}
                <section
                  data-cv-empty-section={anyUserInput && !hasAnySkillsRow ? 'true' : undefined}
                  className={`mt-7 ${anyUserInput && !hasAnySkillsRow ? 'print:hidden' : ''}`}
                >
                  <h2 className={templateSectionHeading}>Kenntnisse &amp; Fähigkeiten:</h2>
                  <div className={templateRule} />
                  <table className="mt-3 w-full border-collapse text-[13px] leading-[1.45]">
                    <tbody>
                      {/* Sprachkenntnisse */}
                      {(filledLanguages.length > 0 || !anyUserInput) && (
                        <tr
                          data-cv-placeholder={filledLanguages.length === 0 ? 'true' : undefined}
                          className={`align-top ${filledLanguages.length > 0 ? 'text-[#111111]' : 'text-[#737373]'}`}
                        >
                          <td className="w-32 py-1.5 pe-4 sm:w-44">Sprachkenntnisse</td>
                          <td className="py-1.5">
                            {filledLanguages.length > 0 ? (
                              <div className="space-y-0.5">
                                {filledLanguages.map((entry) => {
                                  const detail = [entry.level, entry.certificate.trim()].filter(Boolean).join(', ');
                                  return (
                                    <div key={entry.id}>
                                      {entry.name.trim()} ({detail})
                                    </div>
                                  );
                                })}
                              </div>
                            ) : (
                              <div className="space-y-0.5">
                                <div>Deutsch und Russisch (Muttersprache)</div>
                                <div>Englisch (verhandlungssicher)</div>
                                <div>Französisch und Spanisch (Grundlagen)</div>
                              </div>
                            )}
                          </td>
                        </tr>
                      )}

                      {/* Computerkenntnisse */}
                      {(hasComputerSkills || !anyUserInput) && (
                        <tr
                          data-cv-placeholder={!hasComputerSkills ? 'true' : undefined}
                          className={`align-top ${hasComputerSkills ? 'text-[#111111]' : 'text-[#737373]'}`}
                        >
                          <td className="w-32 py-1.5 pe-4 sm:w-44">Computerkenntnisse</td>
                          <td className="py-1.5">
                            {hasComputerSkills
                              ? cv.skills.trim()
                              : 'Microsoft Office (gute Kenntnisse in Word, Excel, Power Point)'}
                          </td>
                        </tr>
                      )}

                      {/* Sonstiges */}
                      {(hasOtherSkills || !anyUserInput) && (
                        <tr
                          data-cv-placeholder={!hasOtherSkills ? 'true' : undefined}
                          className={`align-top ${hasOtherSkills ? 'text-[#111111]' : 'text-[#737373]'}`}
                        >
                          <td className="w-32 py-1.5 pe-4 sm:w-44">Sonstiges</td>
                          <td className="py-1.5">
                            {hasOtherSkills ? cv.certificates.trim() : 'Führerschein der Klasse A1'}
                          </td>
                        </tr>
                      )}

                      {anyUserInput && !hasAnySkillsRow && (
                        <tr data-cv-placeholder="true" className="align-top text-[#737373]">
                          <td className="w-32 py-1.5 pe-4 sm:w-44">Sprachkenntnisse</td>
                          <td className="py-1.5">Noch keine Angaben</td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </section>

                {/* Hobbys & Interessen */}
                <section
                  data-cv-empty-section={anyUserInput && !cv.hobbies.trim() ? 'true' : undefined}
                  className={`mt-7 ${anyUserInput && !cv.hobbies.trim() ? 'print:hidden' : ''}`}
                >
                  <h2 className={templateSectionHeading}>Hobbys &amp; Interessen:</h2>
                  <div className={templateRule} />
                  <p
                    data-cv-placeholder={!cv.hobbies.trim() ? 'true' : undefined}
                    className={`mt-3 text-[13px] leading-[1.45] ${cv.hobbies.trim() ? 'text-[#111111]' : 'text-[#737373]'}`}
                  >
                    {cv.hobbies.trim() || 'Hobbys Lesen, Filme, Reisen'}
                  </p>
                </section>

                {/* Footer: Ort, aktuelles Datum | Unterschrift */}
                <div className="mt-14 flex items-baseline text-[13px] leading-[1.45] text-[#111111]">
                  <div className={`w-32 shrink-0 pe-4 sm:w-44 ${cv.city.trim() ? 'text-[#111111]' : 'text-[#737373]'}`}>
                    {cv.city.trim() ? `${cv.city.trim()}, ${todayDe}` : 'Ort, aktuelles Datum'}
                  </div>
                  <div className="text-[#111111]">Unterschrift</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
