import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  BadgeCheck,
  BriefcaseBusiness,
  Download,
  GraduationCap,
  Languages,
  Mail,
  MapPin,
  Phone,
  Plus,
  Save,
  Sparkles,
  Star,
  Trash2,
  User,
} from 'lucide-react';
import { supabase } from '@/lib/supabase';

type EducationEntry = { id: string; school: string; degree: string; period: string; details: string };
type ExperienceEntry = { id: string; role: string; employer: string; period: string; details: string };
type LanguageEntry = { id: string; name: string; level: string };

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

type CvBuilderProps = {
  onExit: () => void;
};

export function CvBuilder({ onExit }: CvBuilderProps) {
  const [cv, setCv] = useState<CvData>(loadDraft);
  const [savedAt, setSavedAt] = useState<string | null>(null);
  const [sendState, setSendState] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');

  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, []);

  const update = <K extends keyof CvData>(field: K, value: CvData[K]) => {
    setCv((current) => ({ ...current, [field]: value }));
    setSendState('idle');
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

  const handlePrint = () => {
    window.print();
  };

  const handleSend = async () => {
    if (!cv.fullName.trim()) {
      setSendState('error');
      return;
    }
    setSendState('sending');
    const { error } = await supabase.from('cv_submissions').insert({
      full_name: cv.fullName.trim(),
      email: cv.email.trim() || null,
      phone: cv.phone.trim() || null,
      cv_data: cv,
    });
    setSendState(error ? 'error' : 'sent');
  };

  const addEducation = () => update('education', [...cv.education, { id: uid(), school: '', degree: '', period: '', details: '' }]);
  const addExperience = () => update('experience', [...cv.experience, { id: uid(), role: '', employer: '', period: '', details: '' }]);
  const addLanguage = () => update('languages', [...cv.languages, { id: uid(), name: '', level: 'B1' }]);

  const skillList = splitList(cv.skills);
  const certificateList = splitList(cv.certificates);

  const fieldClass = 'min-h-[48px] w-full rounded-xl border border-[#dce3e8] bg-[#fbfcfd] px-4 text-sm outline-none transition placeholder:text-slate-400 focus:border-[#14b8a6]';
  const labelClass = 'mb-1.5 block text-xs font-extrabold uppercase tracking-wider text-slate-500';

  return (
    <div className="min-h-screen bg-[#f7fbfc] text-[#0b2d5b]">
      <header className="sticky top-0 z-30 border-b border-[#dcebef] bg-white/95 backdrop-blur print:hidden">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-5 py-4 lg:px-8">
          <button type="button" onClick={onExit} className="flex items-center gap-3 text-start">
            <span className="logo-mark" aria-hidden="true"><span className="logo-l" /></span>
            <span className="leading-none">
              <strong className="block font-sans text-[22px] font-extrabold tracking-tight">Lingo-In</strong>
              <small className="text-[10px] font-medium tracking-[.22em] text-[#14b8a6]">CV BUILDER · LEBENSLAUF</small>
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

      <main className="mx-auto max-w-7xl px-5 py-10 lg:px-8 print:max-w-none print:p-0">
        <div className="print:hidden">
          <span className="section-kicker">Free tool · Ausbildung & job applications</span>
          <h1 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">
            Build your German-style <span className="text-[#14b8a6]">Lebenslauf</span>
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-500">
            Fill in your details and watch the CV take shape next to you. When it looks right, download it as a PDF or send it to the Lingo-In team for a free review before you apply.
          </p>
          {savedAt && <p className="mt-2 text-xs font-semibold text-[#0d8e83]">Draft saved at {savedAt}</p>}
        </div>

        <div className="mt-8 grid items-start gap-8 lg:grid-cols-2 print:block print:mt-0">
          {/* Edit pane */}
          <div className="space-y-6 print:hidden">
            <section className="rounded-[1.75rem] border border-[#dcebef] bg-white p-6 shadow-sm">
              <h2 className="flex items-center gap-2 text-lg font-extrabold"><User size={20} className="text-[#14b8a6]" /> Personal details</h2>
              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <label className="block sm:col-span-2"><span className={labelClass}>Full name *</span><input value={cv.fullName} onChange={(e) => update('fullName', e.target.value)} className={fieldClass} placeholder="e.g. Sara El Amrani" /></label>
                <label className="block sm:col-span-2"><span className={labelClass}>Target role / field</span><input value={cv.jobTitle} onChange={(e) => update('jobTitle', e.target.value)} className={fieldClass} placeholder="e.g. Nursing candidate · Pflege" /></label>
                <label className="block"><span className={labelClass}>Email</span><input type="email" dir="ltr" value={cv.email} onChange={(e) => update('email', e.target.value)} className={fieldClass} placeholder="you@example.com" /></label>
                <label className="block"><span className={labelClass}>Phone / WhatsApp</span><input type="tel" dir="ltr" value={cv.phone} onChange={(e) => update('phone', e.target.value)} className={fieldClass} placeholder="+212 6 00 00 00 00" /></label>
                <label className="block"><span className={labelClass}>City & country</span><input value={cv.address} onChange={(e) => update('address', e.target.value)} className={fieldClass} placeholder="e.g. Rabat, Morocco" /></label>
                <label className="block"><span className={labelClass}>Date of birth</span><input type="date" value={cv.birthDate} onChange={(e) => update('birthDate', e.target.value)} className={fieldClass} /></label>
                <label className="block sm:col-span-2"><span className={labelClass}>Nationality</span><input value={cv.nationality} onChange={(e) => update('nationality', e.target.value)} className={fieldClass} placeholder="e.g. Moroccan" /></label>
              </div>
            </section>

            <section className="rounded-[1.75rem] border border-[#dcebef] bg-white p-6 shadow-sm">
              <h2 className="flex items-center gap-2 text-lg font-extrabold"><Sparkles size={20} className="text-[#14b8a6]" /> Profile summary</h2>
              <textarea value={cv.summary} onChange={(e) => update('summary', e.target.value)} rows={4} className={`mt-4 w-full resize-y rounded-xl border border-[#dce3e8] bg-[#fbfcfd] px-4 py-3 text-sm outline-none transition placeholder:text-slate-400 focus:border-[#14b8a6]`} placeholder="2–3 sentences about who you are, your level of German, and the role you are applying for." />
            </section>

            <section className="rounded-[1.75rem] border border-[#dcebef] bg-white p-6 shadow-sm">
              <div className="flex items-center justify-between">
                <h2 className="flex items-center gap-2 text-lg font-extrabold"><GraduationCap size={20} className="text-[#14b8a6]" /> Education</h2>
                <button type="button" onClick={addEducation} className="inline-flex items-center gap-1.5 rounded-full bg-[#edf8f8] px-3.5 py-2 text-xs font-extrabold text-[#0d8e83] transition hover:bg-[#14b8a6] hover:text-white"><Plus size={14} /> Add</button>
              </div>
              <div className="mt-5 space-y-4">
                {cv.education.length === 0 && <p className="text-sm text-slate-400">Add your school, diploma, or university — newest first.</p>}
                {cv.education.map((entry, index) => (
                  <div key={entry.id} className="rounded-2xl bg-[#f7fbfc] p-4">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-extrabold text-slate-400">#{index + 1}</span>
                      <button type="button" onClick={() => update('education', cv.education.filter((item) => item.id !== entry.id))} className="rounded-lg p-1.5 text-slate-400 transition hover:bg-red-50 hover:text-red-500" aria-label="Remove entry"><Trash2 size={15} /></button>
                    </div>
                    <div className="mt-2 grid gap-3 sm:grid-cols-2">
                      <input value={entry.degree} onChange={(e) => update('education', cv.education.map((item) => item.id === entry.id ? { ...item, degree: e.target.value } : item))} className={fieldClass} placeholder="Diploma or degree" />
                      <input value={entry.school} onChange={(e) => update('education', cv.education.map((item) => item.id === entry.id ? { ...item, school: e.target.value } : item))} className={fieldClass} placeholder="School / university" />
                      <input value={entry.period} onChange={(e) => update('education', cv.education.map((item) => item.id === entry.id ? { ...item, period: e.target.value } : item))} className={fieldClass} placeholder="e.g. 2020 – 2024" />
                      <input value={entry.details} onChange={(e) => update('education', cv.education.map((item) => item.id === entry.id ? { ...item, details: e.target.value } : item))} className={fieldClass} placeholder="Notes (optional)" />
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <section className="rounded-[1.75rem] border border-[#dcebef] bg-white p-6 shadow-sm">
              <div className="flex items-center justify-between">
                <h2 className="flex items-center gap-2 text-lg font-extrabold"><BriefcaseBusiness size={20} className="text-[#14b8a6]" /> Experience</h2>
                <button type="button" onClick={addExperience} className="inline-flex items-center gap-1.5 rounded-full bg-[#edf8f8] px-3.5 py-2 text-xs font-extrabold text-[#0d8e83] transition hover:bg-[#14b8a6] hover:text-white"><Plus size={14} /> Add</button>
              </div>
              <div className="mt-5 space-y-4">
                {cv.experience.length === 0 && <p className="text-sm text-slate-400">Add internships, jobs, or volunteering — newest first.</p>}
                {cv.experience.map((entry, index) => (
                  <div key={entry.id} className="rounded-2xl bg-[#f7fbfc] p-4">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-extrabold text-slate-400">#{index + 1}</span>
                      <button type="button" onClick={() => update('experience', cv.experience.filter((item) => item.id !== entry.id))} className="rounded-lg p-1.5 text-slate-400 transition hover:bg-red-50 hover:text-red-500" aria-label="Remove entry"><Trash2 size={15} /></button>
                    </div>
                    <div className="mt-2 grid gap-3 sm:grid-cols-2">
                      <input value={entry.role} onChange={(e) => update('experience', cv.experience.map((item) => item.id === entry.id ? { ...item, role: e.target.value } : item))} className={fieldClass} placeholder="Role or position" />
                      <input value={entry.employer} onChange={(e) => update('experience', cv.experience.map((item) => item.id === entry.id ? { ...item, employer: e.target.value } : item))} className={fieldClass} placeholder="Company / organization" />
                      <input value={entry.period} onChange={(e) => update('experience', cv.experience.map((item) => item.id === entry.id ? { ...item, period: e.target.value } : item))} className={fieldClass} placeholder="e.g. 2023 – 2025" />
                      <input value={entry.details} onChange={(e) => update('experience', cv.experience.map((item) => item.id === entry.id ? { ...item, details: e.target.value } : item))} className={fieldClass} placeholder="Main tasks (optional)" />
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <section className="rounded-[1.75rem] border border-[#dcebef] bg-white p-6 shadow-sm">
              <div className="flex items-center justify-between">
                <h2 className="flex items-center gap-2 text-lg font-extrabold"><Languages size={20} className="text-[#14b8a6]" /> Languages</h2>
                <button type="button" onClick={addLanguage} className="inline-flex items-center gap-1.5 rounded-full bg-[#edf8f8] px-3.5 py-2 text-xs font-extrabold text-[#0d8e83] transition hover:bg-[#14b8a6] hover:text-white"><Plus size={14} /> Add</button>
              </div>
              <div className="mt-5 space-y-3">
                {cv.languages.length === 0 && <p className="text-sm text-slate-400">German level matters most for Ausbildung applications — add it with your CEFR level.</p>}
                {cv.languages.map((entry) => (
                  <div key={entry.id} className="flex items-center gap-3">
                    <input value={entry.name} onChange={(e) => update('languages', cv.languages.map((item) => item.id === entry.id ? { ...item, name: e.target.value } : item))} className={fieldClass} placeholder="Language, e.g. German" />
                    <select value={entry.level} onChange={(e) => update('languages', cv.languages.map((item) => item.id === entry.id ? { ...item, level: e.target.value } : item))} className={`${fieldClass} max-w-[120px]`}>
                      {levelOptions.map((level) => <option key={level} value={level}>{level}</option>)}
                    </select>
                    <button type="button" onClick={() => update('languages', cv.languages.filter((item) => item.id !== entry.id))} className="rounded-lg p-2.5 text-slate-400 transition hover:bg-red-50 hover:text-red-500" aria-label="Remove language"><Trash2 size={15} /></button>
                  </div>
                ))}
              </div>
            </section>

            <section className="rounded-[1.75rem] border border-[#dcebef] bg-white p-6 shadow-sm">
              <h2 className="flex items-center gap-2 text-lg font-extrabold"><Star size={20} className="text-[#14b8a6]" /> Skills & certificates</h2>
              <div className="mt-5 space-y-4">
                <label className="block"><span className={labelClass}>Skills (separate with commas)</span><textarea value={cv.skills} onChange={(e) => update('skills', e.target.value)} rows={2} className="w-full resize-y rounded-xl border border-[#dce3e8] bg-[#fbfcfd] px-4 py-3 text-sm outline-none transition placeholder:text-slate-400 focus:border-[#14b8a6]" placeholder="e.g. Teamwork, Patient care, MS Office" /></label>
                <label className="block"><span className={labelClass}>Certificates (separate with commas)</span><textarea value={cv.certificates} onChange={(e) => update('certificates', e.target.value)} rows={2} className="w-full resize-y rounded-xl border border-[#dce3e8] bg-[#fbfcfd] px-4 py-3 text-sm outline-none transition placeholder:text-slate-400 focus:border-[#14b8a6]" placeholder="e.g. Goethe-Zertifikat B1, Baccalauréat 2022" /></label>
              </div>
            </section>

            <section className="rounded-[1.75rem] bg-[#0b2d5b] p-6 text-white">
              <h2 className="flex items-center gap-2 text-lg font-extrabold"><BadgeCheck size={20} className="text-[#8ff4e8]" /> Free CV review</h2>
              <p className="mt-2 text-sm leading-7 text-blue-100">Send your CV to the Lingo-In team and we will check it against German application standards — for free, before you apply.</p>
              <button type="button" onClick={handleSend} disabled={sendState === 'sending' || sendState === 'sent'} className="btn-shine relative mt-5 min-h-[52px] w-full overflow-hidden rounded-full bg-[#f59e0b] px-6 font-extrabold text-[#0b2d5b] transition hover:-translate-y-0.5 hover:bg-[#ffb41d] disabled:cursor-not-allowed disabled:opacity-70">
                {sendState === 'sending' ? 'Sending...' : sendState === 'sent' ? 'Sent — we will contact you' : 'Send my CV for review'}
              </button>
              {sendState === 'sent' && <p className="mt-3 text-center text-xs font-semibold text-[#8ff4e8]">Your CV was saved. Our team will reach out soon.</p>}
              {sendState === 'error' && <p className="mt-3 text-center text-xs font-semibold text-amber-300">{cv.fullName.trim() ? 'Sending failed. Please try again.' : 'Please enter your full name first.'}</p>}
            </section>
          </div>

          {/* Preview pane */}
          <div className="lg:sticky lg:top-24 print:static">
            <div className="mb-3 flex items-center justify-between text-xs font-extrabold uppercase tracking-wider text-slate-400 print:hidden">
              <span>Live preview</span>
              <span>A4 · German format</span>
            </div>
            <div id="cv-print-area" className="mx-auto w-full max-w-[820px] overflow-hidden rounded-[1.25rem] border border-[#dcebef] bg-white shadow-xl shadow-[#0b2d5b]/10 print:max-w-none print:rounded-none print:border-0 print:shadow-none">
              <div className="grid sm:grid-cols-[240px_1fr] print:grid-cols-[240px_1fr]">
                {/* Sidebar */}
                <div className="bg-[#0b2d5b] p-6 text-white [print-color-adjust:exact]">
                  <div className="mx-auto grid h-24 w-24 place-items-center rounded-full border-4 border-[#14b8a6] bg-white/10 text-2xl font-extrabold text-white">
                    {initials(cv.fullName)}
                  </div>
                  <div className="mt-6 space-y-5 text-[12px] leading-6">
                    <div>
                      <p className="text-[10px] font-extrabold uppercase tracking-[.16em] text-[#8ff4e8]">Contact</p>
                      <div className="mt-2 space-y-1.5 text-blue-100">
                        {cv.phone && <p className="flex items-start gap-2"><Phone size={13} className="mt-1 shrink-0 text-[#14b8a6]" /><span dir="ltr">{cv.phone}</span></p>}
                        {cv.email && <p className="flex items-start gap-2 break-all"><Mail size={13} className="mt-1 shrink-0 text-[#14b8a6]" /><span dir="ltr">{cv.email}</span></p>}
                        {cv.address && <p className="flex items-start gap-2"><MapPin size={13} className="mt-1 shrink-0 text-[#14b8a6]" />{cv.address}</p>}
                      </div>
                    </div>
                    {(cv.birthDate || cv.nationality) && (
                      <div>
                        <p className="text-[10px] font-extrabold uppercase tracking-[.16em] text-[#8ff4e8]">Personal</p>
                        <div className="mt-2 space-y-1.5 text-blue-100">
                          {cv.birthDate && <p>Date of birth: {cv.birthDate}</p>}
                          {cv.nationality && <p>Nationality: {cv.nationality}</p>}
                        </div>
                      </div>
                    )}
                    {cv.languages.length > 0 && (
                      <div>
                        <p className="text-[10px] font-extrabold uppercase tracking-[.16em] text-[#8ff4e8]">Languages</p>
                        <div className="mt-2 space-y-1.5 text-blue-100">
                          {cv.languages.filter((entry) => entry.name.trim()).map((entry) => (
                            <p key={entry.id} className="flex items-center justify-between gap-2"><span>{entry.name}</span><span className="rounded-full bg-white/10 px-2 py-0.5 text-[10px] font-extrabold text-[#8ff4e8]">{entry.level}</span></p>
                          ))}
                        </div>
                      </div>
                    )}
                    {skillList.length > 0 && (
                      <div>
                        <p className="text-[10px] font-extrabold uppercase tracking-[.16em] text-[#8ff4e8]">Skills</p>
                        <div className="mt-2 flex flex-wrap gap-1.5">
                          {skillList.map((skill) => <span key={skill} className="rounded-full bg-white/10 px-2.5 py-1 text-[11px] font-semibold text-cyan-50">{skill}</span>)}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
                {/* Main column */}
                <div className="p-6 sm:p-8">
                  <h1 className="text-2xl font-extrabold tracking-tight text-[#0b2d5b] sm:text-3xl">{cv.fullName.trim() || 'Your Name'}</h1>
                  {cv.jobTitle && <p className="mt-1 text-sm font-bold text-[#14b8a6]">{cv.jobTitle}</p>}
                  <div className="mt-3 h-1 w-16 rounded-full bg-[#f59e0b]" />
                  {cv.summary.trim() && (
                    <section className="mt-6">
                      <h2 className="text-[11px] font-extrabold uppercase tracking-[.16em] text-slate-400">Profile</h2>
                      <p className="mt-2 text-[13px] leading-6 text-slate-600">{cv.summary}</p>
                    </section>
                  )}
                  {cv.experience.some((entry) => entry.role.trim() || entry.employer.trim()) && (
                    <section className="mt-6">
                      <h2 className="text-[11px] font-extrabold uppercase tracking-[.16em] text-slate-400">Experience · Berufserfahrung</h2>
                      <div className="mt-3 space-y-4">
                        {cv.experience.filter((entry) => entry.role.trim() || entry.employer.trim()).map((entry) => (
                          <div key={entry.id} className="border-s-2 border-[#14b8a6]/40 ps-3">
                            <p className="text-[11px] font-extrabold text-[#14b8a6]">{entry.period}</p>
                            <p className="text-sm font-extrabold text-[#0b2d5b]">{entry.role || '—'}{entry.employer && <span className="font-semibold text-slate-500"> · {entry.employer}</span>}</p>
                            {entry.details && <p className="mt-0.5 text-[12px] leading-5 text-slate-600">{entry.details}</p>}
                          </div>
                        ))}
                      </div>
                    </section>
                  )}
                  {cv.education.some((entry) => entry.degree.trim() || entry.school.trim()) && (
                    <section className="mt-6">
                      <h2 className="text-[11px] font-extrabold uppercase tracking-[.16em] text-slate-400">Education · Ausbildung</h2>
                      <div className="mt-3 space-y-4">
                        {cv.education.filter((entry) => entry.degree.trim() || entry.school.trim()).map((entry) => (
                          <div key={entry.id} className="border-s-2 border-[#f59e0b]/50 ps-3">
                            <p className="text-[11px] font-extrabold text-[#b45309]">{entry.period}</p>
                            <p className="text-sm font-extrabold text-[#0b2d5b]">{entry.degree || '—'}{entry.school && <span className="font-semibold text-slate-500"> · {entry.school}</span>}</p>
                            {entry.details && <p className="mt-0.5 text-[12px] leading-5 text-slate-600">{entry.details}</p>}
                          </div>
                        ))}
                      </div>
                    </section>
                  )}
                  {certificateList.length > 0 && (
                    <section className="mt-6">
                      <h2 className="text-[11px] font-extrabold uppercase tracking-[.16em] text-slate-400">Certificates</h2>
                      <ul className="mt-3 space-y-1.5">
                        {certificateList.map((certificate) => (
                          <li key={certificate} className="flex items-start gap-2 text-[13px] text-slate-600"><span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#14b8a6]" />{certificate}</li>
                        ))}
                      </ul>
                    </section>
                  )}
                  <p className="mt-8 border-t border-slate-100 pt-4 text-[10px] text-slate-300">Lingo-In Language Center · CV Builder · lingo-in.com</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
