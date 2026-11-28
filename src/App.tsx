import { useEffect, useMemo, useRef, useState, type FormEvent } from 'react';
import {
  ArrowUpLeft,
  Award,
  BookOpen,
  CalendarDays,
  Check,
  CheckCircle2,
  Clock3,
  Globe2,
  GraduationCap,
  Headphones,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  Play,
  Search,
  Sparkles,
  Target,
  Users,
  X,
  Youtube,
} from 'lucide-react';
import { supabase } from '@/lib/supabase';
import { GermanPlacementTest } from '@/components/GermanPlacementTest';
import { GermanPathway } from '@/components/GermanPathway';
import { copyByLanguage, languageLabels, languageNames, type Copy, type Language } from '@/lib/copy';

type CertificateRow = {
  certificate_id: string;
  student_name: string;
  language: string;
  level: string;
  course_name: string;
  issue_date: string;
  status: string;
};

type VerifyState =
  | { kind: 'idle' }
  | { kind: 'searching' }
  | { kind: 'valid'; data: CertificateRow }
  | { kind: 'revoked'; data: CertificateRow }
  | { kind: 'notFound' }
  | { kind: 'error' };

const WHATSAPP_URL = 'https://wa.me/4917686192579';

const articleCover: Record<string, string> = {
  navy: 'navy',
  teal: 'teal',
  cyan: 'cyan',
};

function Logo({ small }: { small?: boolean }) {
  return (
    <span className="flex items-center gap-3 text-start">
      <span className={`logo-mark ${small ? 'small' : ''}`} aria-hidden="true"><span className="logo-l" /></span>
      <span className="leading-none">
        <strong className="block font-sans text-[22px] font-extrabold tracking-tight">Lingo-In</strong>
        <small className="text-[10px] font-medium tracking-[.22em] text-[#14b8a6]">LANGUAGE CENTER</small>
      </span>
    </span>
  );
}

function LanguageSwitcher({ language, onChange, mobile }: { language: Language; onChange: (next: Language) => void; mobile?: boolean }) {
  return (
    <div className={`language-switcher ${mobile ? 'border-white/25' : ''}`}>
      {(Object.keys(languageLabels) as Language[]).map((code) => (
        <button
          key={code}
          type="button"
          title={languageNames[code]}
          onClick={() => onChange(code)}
          className={`language-option ${mobile ? 'mobile' : ''} ${language === code ? 'active' : ''}`}
        >
          {languageLabels[code]}
        </button>
      ))}
    </div>
  );
}

function App() {
  const [language, setLanguage] = useState<Language>('en');
  const [menuOpen, setMenuOpen] = useState(false);
  const [view, setView] = useState<'home' | 'test' | 'pathway'>('home');
  const [scrollProgress, setScrollProgress] = useState(0);
  const t: Copy = copyByLanguage[language];
  const rtl = t.direction === 'rtl';

  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = t.direction;
  }, [language, t.direction]);

  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(max > 0 ? (window.scrollY / max) * 100 : 0);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [view]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => entry.isIntersecting && entry.target.classList.add('revealed')),
      { threshold: 0.12 }
    );
    document.querySelectorAll('[data-reveal]').forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [view, language]);

  const goTo = (id: string) => {
    setMenuOpen(false);
    if (view !== 'home') {
      setView('home');
      requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }));
      return;
    }
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  if (view === 'test') {
    return (
      <GermanPlacementTest
        onExit={() => {
          setView('home');
          requestAnimationFrame(() => window.scrollTo({ top: 0 }));
        }}
      />
    );
  }

  if (view === 'pathway') {
    return (
      <GermanPathway
        onExit={() => {
          setView('home');
          requestAnimationFrame(() => window.scrollTo({ top: 0 }));
        }}
        onJoin={() => {
          setView('home');
          requestAnimationFrame(() => goTo('booking'));
        }}
      />
    );
  }

  return <HomePage t={t} language={language} onLanguageChange={setLanguage} menuOpen={menuOpen} setMenuOpen={setMenuOpen} goTo={goTo} setView={setView} scrollProgress={scrollProgress} rtl={rtl} />;
}

function HomePage({
  t,
  language,
  onLanguageChange,
  menuOpen,
  setMenuOpen,
  goTo,
  setView,
  scrollProgress,
  rtl,
}: {
  t: Copy;
  language: Language;
  onLanguageChange: (next: Language) => void;
  menuOpen: boolean;
  setMenuOpen: (open: boolean) => void;
  goTo: (id: string) => void;
  setView: (view: 'home' | 'test' | 'pathway') => void;
  scrollProgress: number;
  rtl: boolean;
}) {
  const [selectedPackage, setSelectedPackage] = useState(1);
  const [bookingState, setBookingState] = useState<'idle' | 'sending' | 'success' | 'error' | 'missing'>('idle');
  const [contactState, setContactState] = useState<'idle' | 'sending' | 'success' | 'error' | 'missing'>('idle');
  const [verifyState, setVerifyState] = useState<VerifyState>({ kind: 'idle' });
  const [certificateId, setCertificateId] = useState('');
  const verifyInputRef = useRef<HTMLInputElement>(null);

  const navItems = useMemo(
    () => [
      { id: 'programs', label: t.nav.programs },
      { id: 'method', label: t.nav.method },
      { id: 'about', label: t.nav.about },
      { id: 'packages', label: t.nav.packages },
      { id: 'articles', label: t.nav.guides },
      { id: 'contact', label: t.nav.contact },
    ],
    [t]
  );

  const submitBooking = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const name = String(data.get('name') || '').trim();
    const phone = String(data.get('phone') || '').trim();
    const chosenLanguage = String(data.get('language') || 'de');
    if (!name || !phone) {
      setBookingState('missing');
      return;
    }
    setBookingState('sending');
    const packageName = t.booking.packages[selectedPackage]?.name ?? '';
    const insertRow = {
      name,
      phone,
      email: String(data.get('email') || '').trim() || null,
      language: chosenLanguage,
      message: String(data.get('notes') || '').trim(),
      package_name: selectedPackage === 3 ? 'ielts' : selectedPackage === 2 ? 'intensive' : selectedPackage === 1 ? 'small_group' : 'essential',
      current_level: String(data.get('level') || '') || null,
      class_time: String(data.get('time') || '') || null,
    };
    const { error } = await supabase.from('join_us_submissions').insert(insertRow);
    if (error) {
      setBookingState('error');
      return;
    }
    setBookingState('success');
    form.reset();
    void fetch(`${import.meta.env.VITE_SUPABASE_URL}/functions/v1/send-booking-email`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${import.meta.env.VITE_SUPABASE_ANON_KEY}`,
        apikey: import.meta.env.VITE_SUPABASE_ANON_KEY,
      },
      body: JSON.stringify({
        ...insertRow,
        email: insertRow.email ?? '',
        packageName,
      }),
    }).catch(() => undefined);
  };

  const submitContact = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const name = String(data.get('name') || '').trim();
    const phone = String(data.get('phone') || '').trim();
    const message = String(data.get('message') || '').trim();
    if (!name || !phone || !message) {
      setContactState('missing');
      return;
    }
    setContactState('sending');
    const { error } = await supabase.from('join_us_submissions').insert({
      name,
      phone,
      email: String(data.get('email') || '').trim() || null,
      language: String(data.get('language') || 'de'),
      message,
      package_name: 'essential',
    });
    if (error) {
      setContactState('error');
      return;
    }
    setContactState('success');
    form.reset();
  };

  const runVerify = async () => {
    const query = certificateId.trim();
    if (!query) return;
    setVerifyState({ kind: 'searching' });
    const { data, error } = await supabase
      .from('certificates')
      .select('certificate_id, student_name, language, level, course_name, issue_date, status')
      .ilike('certificate_id', query);
    if (error) {
      setVerifyState({ kind: 'error' });
      return;
    }
    const row = data?.[0];
    if (!row) {
      setVerifyState({ kind: 'notFound' });
      return;
    }
    setVerifyState(row.status === 'revoked' ? { kind: 'revoked', data: row } : { kind: 'valid', data: row });
  };

  return (
    <div dir={t.direction} className="min-h-screen bg-[#f7fbfc] text-[#0b2d5b]">
      <div className="scroll-progress">
        <div className="scroll-progress-bar" style={{ width: `${scrollProgress}%` }} />
      </div>

      <header className="sticky top-0 z-40 border-b border-[#dcebef] bg-white/90 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-4 lg:px-8">
          <button type="button" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} aria-label="Lingo-In home">
            <Logo />
          </button>
          <nav className="hidden items-center gap-7 lg:flex">
            {navItems.map((item) => (
              <button key={item.id} type="button" onClick={() => goTo(item.id)} className="nav-link text-sm font-bold text-[#0b2d5b]">
                {item.label}
              </button>
            ))}
            <button type="button" onClick={() => setView('pathway')} className="nav-link text-sm font-bold text-[#0b2d5b]">
              Ausbildung
            </button>
            <button type="button" onClick={() => setView('test')} className="nav-link text-sm font-bold text-[#0b2d5b]">
              {language === 'de' ? 'Einstufungstest' : 'Placement test'}
            </button>
          </nav>
          <div className="hidden items-center gap-3 lg:flex">
            <LanguageSwitcher language={language} onChange={onLanguageChange} />
            <button
              type="button"
              onClick={() => goTo('booking')}
              className="btn-shine relative overflow-hidden rounded-full bg-[#f59e0b] px-6 py-3 text-sm font-extrabold text-[#0b2d5b] shadow-lg shadow-[#f59e0b]/20 transition hover:-translate-y-0.5 hover:bg-[#ffb41d]"
            >
              {t.nav.start}
            </button>
          </div>
          <div className="flex items-center gap-3 lg:hidden">
            <LanguageSwitcher language={language} onChange={onLanguageChange} />
            <button
              type="button"
              aria-label={t.nav.menu}
              onClick={() => setMenuOpen(!menuOpen)}
              className="grid h-11 w-11 place-items-center rounded-xl border border-[#dcebef] bg-white text-[#0b2d5b]"
            >
              {menuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
        {menuOpen && (
          <div className="border-t border-[#dcebef] bg-[#0b2d5b] px-5 py-5 lg:hidden">
            <div className="flex flex-col gap-4">
              {[...navItems, { id: 'pathway', label: 'Ausbildung' }, { id: 'test', label: language === 'de' ? 'Einstufungstest' : 'Placement test' }].map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => (item.id === 'pathway' || item.id === 'test' ? (setMenuOpen(false), setView(item.id as 'test' | 'pathway')) : goTo(item.id))}
                  className="text-start text-base font-bold text-white"
                >
                  {item.label}
                </button>
              ))}
              <button
                type="button"
                onClick={() => goTo('booking')}
                className="mt-2 rounded-full bg-[#f59e0b] px-6 py-3 text-sm font-extrabold text-[#0b2d5b]"
              >
                {t.nav.start}
              </button>
            </div>
          </div>
        )}
      </header>

      <main>
        {/* Hero */}
        <section className="hero-grid relative overflow-hidden bg-[#0b2d5b] py-16 text-white lg:py-24">
          <div className="hero-orb orb-one" />
          <div className="hero-orb orb-two" />
          <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 lg:grid-cols-[1.05fr_.95fr] lg:px-8">
            <div>
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-teal-300/30 bg-teal-300/10 px-4 py-2 text-xs font-bold text-teal-200">
                <Sparkles size={14} /> {t.hero.eyebrow}
              </div>
              <h1 className="max-w-2xl text-4xl font-extrabold leading-[1.15] tracking-tight sm:text-5xl lg:text-[3.6rem]">
                {t.hero.titleBefore} <span className="text-[#14b8a6]">{t.hero.titleAccent}</span> {t.hero.titleAfter}
              </h1>
              <p className="mt-6 max-w-xl text-base leading-8 text-blue-100 sm:text-lg">{t.hero.description}</p>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <button
                  type="button"
                  onClick={() => goTo('programs')}
                  className="group inline-flex items-center justify-center gap-3 rounded-full bg-[#f59e0b] px-7 py-4 font-bold text-[#0b2d5b] shadow-xl shadow-[#f59e0b]/20 transition hover:-translate-y-1 hover:bg-[#ffb41d]"
                >
                  {t.hero.programs}
                  <ArrowUpLeft size={18} className={`transition group-hover:-translate-y-0.5 ${rtl ? '' : 'group-hover:-translate-x-0.5'}`} />
                </button>
                <button
                  type="button"
                  onClick={() => goTo('method')}
                  className="inline-flex items-center justify-center gap-3 rounded-full border border-white/30 px-7 py-4 font-bold text-white transition hover:bg-white/10"
                >
                  <Play size={16} /> {t.hero.method}
                </button>
              </div>
              <div className="mt-12 grid max-w-lg grid-cols-3 gap-6 border-t border-white/10 pt-8">
                {[
                  { value: '12+', label: t.hero.years },
                  { value: '1,400+', label: t.hero.learners },
                  { value: '4.9 ★', label: t.hero.rating },
                ].map((stat) => (
                  <div key={stat.label}>
                    <strong className="block text-2xl font-extrabold text-white sm:text-3xl">{stat.value}</strong>
                    <span className="mt-1 block text-xs font-semibold text-blue-200">{stat.label}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative mx-auto w-full max-w-[460px]">
              <div className="rounded-[2rem] border border-white/10 bg-white/5 p-6 backdrop-blur">
                <div className="flex items-center justify-between text-xs font-bold text-blue-100">
                  <span>{t.hero.journey}</span>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#14b8a6]/20 px-3 py-1 text-[#8ff4e8]">
                    <span className="live-pulse" /> {t.hero.active}
                  </span>
                </div>
                <div className="mt-6 space-y-5">
                  {[
                    { label: t.hero.progress, value: '68%', icon: BookOpen },
                    { label: t.hero.speaking, value: '72%', icon: Headphones },
                    { label: t.hero.vocabulary, value: `1,240 ${t.hero.words}`, icon: Globe2 },
                    { label: t.hero.fluency, value: t.hero.level, icon: Target },
                  ].map((row) => {
                    const Icon = row.icon;
                    return (
                      <div key={row.label} className="flex items-center gap-4">
                        <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[#14b8a6]/15 text-[#8ff4e8]"><Icon size={18} /></span>
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center justify-between text-xs font-bold text-blue-100">
                            <span>{row.label}</span><span>{row.value}</span>
                          </div>
                          <div className="mt-2 h-2 rounded-full bg-white/10">
                            <div className="h-2 rounded-full bg-gradient-to-r from-[#14b8a6] to-[#8ff4e8]" style={{ width: row.value.includes('%') ? row.value : '62%' }} />
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
              <div className="hero-card-live mt-5 rounded-[1.5rem] bg-white p-5 text-[#0b2d5b] shadow-2xl shadow-[#061b38]/30">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-[10px] font-extrabold uppercase tracking-[.16em] text-[#14b8a6]">{t.hero.cardLive}</p>
                    <p className="mt-1 font-extrabold">{t.hero.sessionTopic}</p>
                    <p className="text-xs text-slate-500">{t.hero.cardOnline}</p>
                  </div>
                  <span className="grid h-12 w-12 place-items-center rounded-2xl bg-[#eaf6f7] text-[#14b8a6]"><MessageCircle size={22} /></span>
                </div>
                <div className="mt-4 flex items-center justify-between rounded-xl bg-[#f1f8fa] px-4 py-3 text-xs font-bold text-slate-600">
                  <span className="inline-flex items-center gap-2"><Clock3 size={14} className="text-[#14b8a6]" /> {t.hero.nextClass}: 18:30</span>
                  <span className="inline-flex items-center gap-2 text-[#14b8a6]"><Users size={14} /> {t.hero.groupClass}</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Programs */}
        <section id="programs" className="bg-white py-20 lg:py-28">
          <div className="mx-auto max-w-7xl px-5 lg:px-8" data-reveal>
            <div className="text-center">
              <span className="section-kicker">{t.programs.kicker}</span>
              <h2 className="mt-3 text-3xl font-extrabold sm:text-4xl">
                {t.programs.title} <span className="text-[#14b8a6]">{t.programs.accent}</span>
              </h2>
            </div>
            <div className="mt-12 grid gap-6 md:grid-cols-3">
              {t.programs.courses.map((course) => {
                const Icon = course.icon;
                return (
                  <article key={course.title} className="course-card group relative overflow-hidden rounded-[2rem] border border-[#dcebef] bg-[#f7fbfc] p-7 transition hover:-translate-y-1.5 hover:shadow-xl hover:shadow-[#0b2d5b]/8">
                    <div className="flex items-start justify-between">
                      <span className={`icon-box ${course.accent}`}><Icon size={26} className={course.accent === 'amber' ? 'text-[#0b2d5b]' : 'text-white'} /></span>
                      <span className="rounded-full bg-white px-3 py-1.5 text-[10px] font-extrabold text-[#0d8e83] shadow-sm">{course.tag}</span>
                    </div>
                    <h3 className="mt-6 text-2xl font-extrabold">{course.title}</h3>
                    <p className="mt-1 text-xs font-bold uppercase tracking-wider text-slate-400">{course.level}</p>
                    <p className="mt-4 text-sm leading-7 text-slate-600">{course.description}</p>
                    <button type="button" onClick={() => goTo('booking')} className="mt-6 inline-flex items-center gap-2 text-sm font-extrabold text-[#0d8e83] transition hover:gap-3">
                      {t.programs.explore} <ArrowUpLeft size={16} className={rtl ? '' : '-rotate-45'} />
                    </button>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* Method */}
        <section id="method" className="bg-[#f7fbfc] py-20 lg:py-28">
          <div className="mx-auto grid max-w-7xl gap-14 px-5 lg:grid-cols-2 lg:items-center lg:px-8" data-reveal>
            <div>
              <span className="section-kicker">{t.method.kicker}</span>
              <h2 className="mt-3 text-3xl font-extrabold sm:text-4xl">
                {t.method.title} <span className="text-[#14b8a6]">{t.method.accent}</span> {t.method.titleAfter}
              </h2>
              <p className="mt-5 max-w-xl text-base leading-8 text-slate-600">{t.method.description}</p>
              <div className="mt-9 grid gap-5 sm:grid-cols-2">
                {t.method.items.map((item) => (
                  <div key={item.title} className="rounded-2xl border border-[#dcebef] bg-white p-5">
                    <span className="check-dot"><Check size={14} /></span>
                    <h3 className="mt-3 font-extrabold">{item.title}</h3>
                    <p className="mt-2 text-sm leading-6 text-slate-600">{item.body}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="method-art">
              <span className="method-letter">A</span>
              <div className="method-circle circle-back" />
              <div className="method-circle circle-front">
                <div className="text-center">
                  <strong className="block text-4xl font-extrabold">B1</strong>
                  <span className="text-xs font-bold text-blue-100">in 6 months</span>
                </div>
              </div>
              <div className="floating-note note-one"><Sparkles size={16} /> {t.method.practical}</div>
              <div className="floating-note note-two"><Target size={16} /> {t.method.confidence}</div>
            </div>
          </div>
        </section>

        {/* Booking */}
        <section id="booking" className="bg-white py-20 lg:py-28">
          <div className="mx-auto grid max-w-7xl gap-12 px-5 lg:grid-cols-[.9fr_1.1fr] lg:px-8" data-reveal>
            <div>
              <span className="section-kicker">{t.booking.kicker}</span>
              <h2 className="mt-3 text-3xl font-extrabold sm:text-4xl">{t.booking.title}</h2>
              <p className="mt-4 max-w-md text-sm leading-7 text-slate-600">{t.booking.subtitle}</p>
              <div className="mt-8 space-y-3">
                {t.booking.packages.map((pack, index) => {
                  const active = selectedPackage === index;
                  return (
                    <button
                      key={pack.name}
                      type="button"
                      onClick={() => setSelectedPackage(index)}
                      className={`flex w-full items-center justify-between gap-4 rounded-2xl border p-4 text-start transition ${active ? 'border-[#14b8a6] bg-[#e8faf8] shadow-sm' : 'border-[#dcebef] bg-white hover:border-[#14b8a6]'}`}
                    >
                      <span>
                        <span className="flex items-center gap-2 font-extrabold">
                          {pack.name}
                          {pack.badge && <span className="rounded-full bg-[#f59e0b] px-2 py-0.5 text-[10px] font-extrabold text-[#0b2d5b]">{pack.badge}</span>}
                        </span>
                        <span className="text-xs text-slate-500">{pack.duration}</span>
                      </span>
                      <span className="text-lg font-extrabold text-[#0d8e83]">{pack.price}</span>
                    </button>
                  );
                })}
              </div>
              <p className="mt-5 flex items-center gap-2 text-xs font-semibold text-slate-500">
                <CalendarDays size={15} className="text-[#14b8a6]" /> {t.booking.cohort}
              </p>
            </div>

            <form onSubmit={submitBooking} className="rounded-[2rem] border border-[#dcebef] bg-[#f7fbfc] p-6 shadow-xl shadow-[#0b2d5b]/5 sm:p-8">
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="block sm:col-span-2">
                  <span className="text-xs font-extrabold">{t.booking.fullName}</span>
                  <input name="name" required className="mt-1.5 w-full rounded-xl border border-[#dcebef] bg-white px-4 py-3 text-sm outline-none transition focus:border-[#14b8a6]" />
                </label>
                <label className="block">
                  <span className="text-xs font-extrabold">{t.booking.phone}</span>
                  <input name="phone" required dir="ltr" className="mt-1.5 w-full rounded-xl border border-[#dcebef] bg-white px-4 py-3 text-sm outline-none transition focus:border-[#14b8a6]" />
                </label>
                <label className="block">
                  <span className="text-xs font-extrabold">{t.booking.email}</span>
                  <input name="email" type="email" dir="ltr" className="mt-1.5 w-full rounded-xl border border-[#dcebef] bg-white px-4 py-3 text-sm outline-none transition focus:border-[#14b8a6]" />
                </label>
                <label className="block">
                  <span className="text-xs font-extrabold">{t.booking.language}</span>
                  <select name="language" defaultValue="de" className="mt-1.5 w-full rounded-xl border border-[#dcebef] bg-white px-4 py-3 text-sm outline-none transition focus:border-[#14b8a6]">
                    {(['de', 'en', 'fr'] as Language[]).map((code) => (
                      <option key={code} value={code}>{languageNames[code]}</option>
                    ))}
                  </select>
                </label>
                <label className="block">
                  <span className="text-xs font-extrabold">{t.booking.level}</span>
                  <select name="level" className="mt-1.5 w-full rounded-xl border border-[#dcebef] bg-white px-4 py-3 text-sm outline-none transition focus:border-[#14b8a6]">
                    {t.booking.levels.map((level) => <option key={level} value={level}>{level}</option>)}
                  </select>
                </label>
                <label className="block sm:col-span-2">
                  <span className="text-xs font-extrabold">{t.booking.time}</span>
                  <select name="time" className="mt-1.5 w-full rounded-xl border border-[#dcebef] bg-white px-4 py-3 text-sm outline-none transition focus:border-[#14b8a6]">
                    {t.booking.times.map((time) => <option key={time} value={time}>{time}</option>)}
                  </select>
                </label>
                <label className="block sm:col-span-2">
                  <span className="text-xs font-extrabold">{t.booking.notes}</span>
                  <textarea name="notes" rows={3} placeholder={t.booking.notePlaceholder} className="mt-1.5 w-full rounded-xl border border-[#dcebef] bg-white px-4 py-3 text-sm outline-none transition focus:border-[#14b8a6]" />
                </label>
              </div>
              {bookingState === 'missing' && <p className="mt-4 rounded-xl bg-amber-50 px-4 py-3 text-xs font-bold text-amber-700">{t.booking.missing}</p>}
              {bookingState === 'error' && <p className="mt-4 rounded-xl bg-red-50 px-4 py-3 text-xs font-bold text-red-600">{t.booking.error}</p>}
              {bookingState === 'success' && <p className="mt-4 rounded-xl bg-emerald-50 px-4 py-3 text-xs font-bold text-emerald-700">{t.booking.success}</p>}
              <button
                type="submit"
                disabled={bookingState === 'sending'}
                className="btn-shine relative mt-6 w-full overflow-hidden rounded-full bg-[#0b2d5b] px-6 py-4 text-sm font-extrabold text-white transition hover:bg-[#08254b] disabled:opacity-50"
              >
                {bookingState === 'sending' ? '…' : t.booking.submit}
              </button>
              <p className="mt-4 text-center text-xs text-slate-500">
                {t.booking.or}{' '}
                <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="font-extrabold text-[#25d366]">{t.booking.whatsapp}</a>
              </p>
            </form>
          </div>
        </section>

        {/* Proof / pathways */}
        <section className="bg-[#0b2d5b] py-20 text-white lg:py-28">
          <div className="mx-auto max-w-7xl px-5 lg:px-8" data-reveal>
            <div className="max-w-2xl">
              <span className="text-xs font-extrabold uppercase tracking-[.08em] text-[#14b8a6]">{t.proof.kicker}</span>
              <h2 className="mt-3 text-3xl font-extrabold sm:text-4xl">
                {t.proof.title} <span className="text-[#14b8a6]">{t.proof.accent}</span>
              </h2>
              <p className="mt-4 text-sm leading-7 text-blue-100">{t.proof.body}</p>
            </div>
            <div className="mt-12 grid gap-5 md:grid-cols-3">
              {t.proof.benefits.map((benefit) => (
                <div key={benefit.title} className="rounded-[2rem] border border-white/10 bg-white/5 p-6 backdrop-blur">
                  <CheckCircle2 size={24} className="text-[#14b8a6]" />
                  <h3 className="mt-4 font-extrabold">{benefit.title}</h3>
                  <p className="mt-2 text-sm leading-7 text-blue-100">{benefit.body}</p>
                </div>
              ))}
            </div>
            <div className="mt-14 rounded-[2rem] bg-white p-6 text-[#0b2d5b] sm:p-10">
              <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
                <h3 className="text-2xl font-extrabold">{t.proof.pathwaysTitle}</h3>
                <span className="text-xs font-bold text-[#14b8a6]">{t.proof.pathwaysAccent}</span>
              </div>
              <div className="mt-8 grid gap-5 md:grid-cols-3">
                {t.proof.pathways.map((pathway) => {
                  const Icon = pathway.icon;
                  return (
                    <div key={pathway.title} className="rounded-2xl border border-[#dcebef] bg-[#f7fbfc] p-5 transition hover:-translate-y-1 hover:shadow-lg">
                      <span className="icon-box teal"><Icon size={24} /></span>
                      <h4 className="mt-4 font-extrabold">{pathway.title}</h4>
                      <p className="mt-2 text-sm leading-6 text-slate-600">{pathway.body}</p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* About */}
        <section id="about" className="bg-white py-20 lg:py-28">
          <div className="mx-auto grid max-w-7xl gap-12 px-5 lg:grid-cols-[1.1fr_.9fr] lg:items-center lg:px-8" data-reveal>
            <div>
              <span className="section-kicker">{t.about.kicker}</span>
              <h2 className="mt-3 text-3xl font-extrabold sm:text-4xl">
                {t.about.titleBefore} <span className="text-[#14b8a6]">{t.about.titleAccent}</span>
              </h2>
              <p className="mt-5 max-w-xl text-base leading-8 text-slate-600">{t.about.body}</p>
              <div className="mt-7 flex flex-wrap gap-2">
                {t.about.badges.map((badge) => (
                  <span key={badge} className="rounded-full bg-[#eaf6f7] px-4 py-2 text-xs font-extrabold text-[#0d8e83]">{badge}</span>
                ))}
              </div>
              <div className="mt-8 grid gap-5 sm:grid-cols-2">
                <div className="rounded-2xl bg-[#f7fbfc] p-5">
                  <h3 className="font-extrabold">{t.about.missionTitle}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">{t.about.missionBody}</p>
                </div>
                <div className="rounded-2xl bg-[#f7fbfc] p-5">
                  <h3 className="font-extrabold">{t.about.directorTitle}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">{t.about.directorBody}</p>
                </div>
              </div>
            </div>
            <div className="profile-frame rounded-[2rem] p-6 sm:p-8">
              <div className="profile-rings" />
              <div className="profile-photo-wrap">
                <div className="profile-photo-shell">
                  <img src="/images/1794254144541.jfif" alt="Academic director" className="profile-photo" loading="lazy" />
                </div>
                <span className="profile-seal gold-seal">
                  <Award size={18} />
                  <span>BAMF</span>
                  <span className="text-[7px] normal-case tracking-normal">certified</span>
                </span>
              </div>
              <div className="relative mt-6 space-y-2 text-center">
                <h3 className="text-lg font-extrabold">{t.proof.teacherTitle}</h3>
                <p className="text-sm leading-6 text-slate-600">{t.proof.teacherBody}</p>
                <div className="flex flex-wrap justify-center gap-2 pt-2">
                  {t.proof.teacherBadges.map((badge) => (
                    <span key={badge} className="rounded-full bg-white px-3 py-1.5 text-[10px] font-extrabold text-[#0d8e83] shadow-sm">{badge}</span>
                  ))}
                </div>
              </div>
            </div>
          </div>
          <div className="mx-auto mt-12 grid max-w-7xl gap-4 px-5 sm:grid-cols-3 lg:px-8">
            {[
              { icon: MapPin, value: t.about.address },
              { icon: Phone, value: t.about.phone },
              { icon: Clock3, value: t.about.hours },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.value} className="flex items-center gap-3 rounded-2xl border border-[#dcebef] bg-[#f7fbfc] px-5 py-4">
                  <Icon size={18} className="shrink-0 text-[#14b8a6]" />
                  <span className="text-sm font-bold" dir="ltr">{item.value}</span>
                </div>
              );
            })}
          </div>
        </section>

        {/* Certificate showcase + verify */}
        <section id="certificate" className="bg-[#f7fbfc] py-20 lg:py-28">
          <div className="mx-auto grid max-w-7xl gap-12 px-5 lg:grid-cols-[1.05fr_.95fr] lg:items-center lg:px-8" data-reveal>
            <div>
              <span className="section-kicker">{t.certificate.kicker}</span>
              <h2 className="mt-3 text-3xl font-extrabold sm:text-4xl">
                {t.certificate.title} <span className="text-[#14b8a6]">{t.certificate.accent}</span>
              </h2>
              <p className="mt-4 max-w-lg text-sm leading-7 text-slate-600">{t.certificate.body}</p>
              <div className="mt-8 grid gap-4 sm:grid-cols-3">
                {t.certificate.features.map((feature) => (
                  <div key={feature.title} className="rounded-2xl border border-[#dcebef] bg-white p-4">
                    <CheckCircle2 size={18} className="text-[#14b8a6]" />
                    <h3 className="mt-2 text-sm font-extrabold">{feature.title}</h3>
                    <p className="mt-1 text-xs leading-5 text-slate-500">{feature.body}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <div className="certificate-card relative rounded-[1.5rem] bg-gradient-to-br from-white to-[#f0f9fa] p-7 shadow-2xl shadow-[#0b2d5b]/10">
                <div className="certificate-border-inner" />
                <div className="relative text-center">
                  <span className="grid h-14 w-14 place-items-center rounded-2xl bg-[#0b2d5b] text-[#14b8a6] mx-auto"><GraduationCap size={28} /></span>
                  <h3 className="mt-4 text-xl font-extrabold">{t.certificate.certTitle}</h3>
                  <p className="mx-auto mt-2 max-w-sm text-[11px] leading-5 text-slate-500">{t.certificate.certSubtitle}</p>
                  <div className="mt-6 rounded-2xl bg-white p-5 shadow-sm">
                    <p className="text-[10px] font-extrabold uppercase tracking-[.14em] text-slate-400">{t.certificate.certPresented}</p>
                    <p className="mt-1 text-lg font-extrabold">{t.certificate.certStudent}</p>
                    <div className="mt-4 grid grid-cols-3 gap-3 text-center text-xs">
                      <div><p className="text-[10px] font-bold text-slate-400">{t.certificate.certLevel}</p><p className="font-extrabold text-[#0d8e83]">B1</p></div>
                      <div><p className="text-[10px] font-bold text-slate-400">{t.certificate.certDate}</p><p className="font-extrabold" dir="ltr">15.03.2026</p></div>
                      <div><p className="text-[10px] font-bold text-slate-400">{t.verify.idLabel}</p><p className="font-extrabold" dir="ltr">{t.certificate.certId}</p></div>
                    </div>
                  </div>
                  <div className="mt-6 flex items-center justify-between text-start">
                    <div>
                      <p className="font-sans text-lg font-extrabold italic" style={{ fontFamily: 'Manrope, sans-serif' }}>{t.certificate.certSign}</p>
                      <p className="text-[10px] font-bold text-slate-400">{t.certificate.certSignTitle}</p>
                    </div>
                    <span className="gold-seal certificate-result-seal !h-16 !w-16 text-[8px]"><Award size={15} /><span>Lingo-In</span></span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Verify tool */}
          <div className="mx-auto mt-16 max-w-3xl px-5 lg:px-8">
            <div className="rounded-[2rem] bg-[#0b2d5b] p-6 text-white sm:p-10">
              <div className="text-center">
                <span className="text-xs font-extrabold uppercase tracking-[.08em] text-[#14b8a6]">{t.verify.kicker}</span>
                <h3 className="mt-2 text-2xl font-extrabold">{t.verify.title}</h3>
                <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-blue-100">{t.verify.subtitle}</p>
              </div>
              <div className="mx-auto mt-6 flex max-w-xl flex-col gap-3 sm:flex-row">
                <input
                  ref={verifyInputRef}
                  value={certificateId}
                  onChange={(event) => setCertificateId(event.target.value)}
                  onKeyDown={(event) => event.key === 'Enter' && runVerify()}
                  placeholder={t.verify.placeholder}
                  dir="ltr"
                  className="w-full rounded-full border border-white/15 bg-white/10 px-5 py-3.5 text-sm font-bold text-white placeholder-blue-200/60 outline-none transition focus:border-[#14b8a6]"
                />
                <button
                  type="button"
                  onClick={runVerify}
                  disabled={verifyState.kind === 'searching'}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#f59e0b] px-7 py-3.5 text-sm font-extrabold text-[#0b2d5b] transition hover:bg-[#ffb41d] disabled:opacity-50"
                >
                  <Search size={16} /> {verifyState.kind === 'searching' ? t.verify.searching : t.verify.button}
                </button>
              </div>
              <p className="mt-3 text-center text-[11px] text-blue-200/70">{t.verify.hint}</p>

              {verifyState.kind === 'valid' && (
                <div className="certificate-result mx-auto mt-6 max-w-xl rounded-2xl p-6 text-center">
                  <span className="inline-flex items-center gap-2 rounded-full bg-emerald-400/20 px-4 py-1.5 text-xs font-extrabold text-emerald-300">
                    <CheckCircle2 size={15} /> {t.verify.validBadge}
                  </span>
                  <h4 className="mt-3 text-xl font-extrabold">{t.verify.validTitle}</h4>
                  <div className="mt-4 grid gap-3 text-start text-sm sm:grid-cols-2">
                    {[
                      [t.verify.studentLabel, verifyState.data.student_name],
                      [t.verify.languageLabel, verifyState.data.language],
                      [t.verify.levelLabel, verifyState.data.level],
                      [t.verify.courseLabel, verifyState.data.course_name],
                      [t.verify.dateLabel, verifyState.data.issue_date],
                      [t.verify.idLabel, verifyState.data.certificate_id],
                    ].map(([label, value]) => (
                      <div key={label} className="rounded-xl bg-white/10 px-4 py-2.5">
                        <p className="text-[10px] font-bold text-blue-200">{label}</p>
                        <p className="font-extrabold" dir="ltr">{value}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
              {verifyState.kind === 'revoked' && (
                <div className="mx-auto mt-6 max-w-xl rounded-2xl bg-red-500/15 p-6 text-center">
                  <h4 className="text-lg font-extrabold text-red-300">{t.verify.revokedTitle}</h4>
                  <p className="mt-2 text-sm text-blue-100">{t.verify.revokedBody}</p>
                </div>
              )}
              {verifyState.kind === 'notFound' && (
                <div className="mx-auto mt-6 max-w-xl rounded-2xl bg-amber-400/10 p-6 text-center">
                  <h4 className="text-lg font-extrabold text-amber-200">{t.verify.notFoundTitle}</h4>
                  <p className="mt-2 text-sm text-blue-100">{t.verify.notFoundBody}</p>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* Packages */}
        <section id="packages" className="bg-white py-20 lg:py-28">
          <div className="mx-auto max-w-7xl px-5 lg:px-8" data-reveal>
            <div className="text-center">
              <span className="section-kicker">{t.packages.kicker}</span>
              <h2 className="mt-3 text-3xl font-extrabold sm:text-4xl">
                {t.packages.title} <span className="text-[#14b8a6]">{t.packages.accent}</span>
              </h2>
              <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-slate-500">{t.packages.subtitle}</p>
            </div>
            <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
              {t.packages.items.map((pack, index) => {
                const featured = index === 1;
                return (
                  <div key={pack.name} className={`relative flex flex-col rounded-[2rem] p-7 transition hover:-translate-y-1.5 ${featured ? 'bg-[#0b2d5b] text-white shadow-2xl shadow-[#0b2d5b]/25' : 'border border-[#dcebef] bg-[#f7fbfc]'}`}>
                    {pack.badge && (
                      <span className="absolute -top-3 start-1/2 -translate-x-1/2 rtl:translate-x-1/2 whitespace-nowrap rounded-full bg-[#f59e0b] px-4 py-1 text-[10px] font-extrabold text-[#0b2d5b]">
                        {featured ? t.packages.popular : pack.badge}
                      </span>
                    )}
                    <h3 className="text-lg font-extrabold">{pack.name}</h3>
                    <div className="mt-3 flex items-end gap-2">
                      <strong className="text-3xl font-extrabold">{pack.price}</strong>
                      <span className={`pb-1 text-xs font-semibold ${featured ? 'text-blue-200' : 'text-slate-500'}`}>{t.packages.perStudent}</span>
                    </div>
                    <ul className={`mt-6 flex-1 space-y-3 text-sm ${featured ? 'text-blue-100' : 'text-slate-600'}`}>
                      {pack.features.map((feature) => (
                        <li key={feature} className="flex items-start gap-2.5">
                          <Check size={16} className="mt-0.5 shrink-0 text-[#14b8a6]" strokeWidth={3} />
                          {feature}
                        </li>
                      ))}
                    </ul>
                    <button
                      type="button"
                      onClick={() => { setSelectedPackage(index); goTo('booking'); }}
                      className={`mt-7 rounded-full px-5 py-3 text-sm font-extrabold transition ${featured ? 'bg-[#f59e0b] text-[#0b2d5b] hover:bg-[#ffb41d]' : 'border border-[#0b2d5b] text-[#0b2d5b] hover:bg-[#0b2d5b] hover:text-white'}`}
                    >
                      {t.packages.cta}
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Articles */}
        <section id="articles" className="bg-[#f7fbfc] py-20 lg:py-28">
          <div className="mx-auto max-w-7xl px-5 lg:px-8" data-reveal>
            <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <span className="section-kicker">{t.articles.kicker}</span>
                <h2 className="mt-3 text-3xl font-extrabold sm:text-4xl">
                  {t.articles.title} <span className="text-[#14b8a6]">{t.articles.accent}</span>
                </h2>
              </div>
              <span className="text-sm font-extrabold text-[#0d8e83]">{t.articles.all}</span>
            </div>
            <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {t.articles.items.map((article) => (
                <article key={article.title} className="article-card overflow-hidden rounded-[1.75rem] border border-[#dcebef] bg-white">
                  <div className={`article-cover ${articleCover[article.color]}`}>
                    <span className="rounded-full bg-white/15 px-3 py-1 text-[10px] font-extrabold backdrop-blur">{article.category}</span>
                  </div>
                  <div className="p-5">
                    <h3 className="text-sm font-extrabold leading-6">{article.title}</h3>
                    <p className="mt-3 flex items-center gap-2 text-xs font-semibold text-slate-400">
                      <Clock3 size={13} /> {article.read} {t.articles.read}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="bg-white py-20 lg:py-28">
          <div className="mx-auto grid max-w-7xl gap-12 px-5 lg:grid-cols-2 lg:px-8" data-reveal>
            <div>
              <span className="section-kicker">{t.contact.kicker}</span>
              <h2 className="mt-3 text-3xl font-extrabold sm:text-4xl">
                {t.contact.title} <span className="text-[#14b8a6]">{t.contact.accent}</span>
              </h2>
              <p className="mt-4 max-w-md text-sm leading-7 text-slate-600">{t.contact.description}</p>
              <div className="mt-8 space-y-3">
                {[
                  { icon: Mail, value: t.footer.email, href: `mailto:${t.footer.email}` },
                  { icon: Phone, value: t.about.phone, href: `tel:${t.about.phone.replace(/\s/g, '')}` },
                  { icon: MessageCircle, value: t.contact.whatsapp, href: WHATSAPP_URL },
                ].map((item) => {
                  const Icon = item.icon;
                  return (
                    <a key={item.value} href={item.href} target={item.href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer" className="flex items-center gap-3 rounded-2xl border border-[#dcebef] bg-[#f7fbfc] px-5 py-4 transition hover:border-[#14b8a6]">
                      <span className="grid h-10 w-10 place-items-center rounded-xl bg-[#eaf6f7] text-[#14b8a6]"><Icon size={18} /></span>
                      <span className="text-sm font-bold" dir="ltr">{item.value}</span>
                    </a>
                  );
                })}
              </div>
            </div>
            <form onSubmit={submitContact} className="rounded-[2rem] border border-[#dcebef] bg-[#f7fbfc] p-6 sm:p-8">
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="block">
                  <span className="text-xs font-extrabold">{t.contact.name}</span>
                  <input name="name" required className="mt-1.5 w-full rounded-xl border border-[#dcebef] bg-white px-4 py-3 text-sm outline-none transition focus:border-[#14b8a6]" />
                </label>
                <label className="block">
                  <span className="text-xs font-extrabold">{t.contact.phone}</span>
                  <input name="phone" required dir="ltr" className="mt-1.5 w-full rounded-xl border border-[#dcebef] bg-white px-4 py-3 text-sm outline-none transition focus:border-[#14b8a6]" />
                </label>
                <label className="block">
                  <span className="text-xs font-extrabold">{t.contact.email}</span>
                  <input name="email" type="email" dir="ltr" className="mt-1.5 w-full rounded-xl border border-[#dcebef] bg-white px-4 py-3 text-sm outline-none transition focus:border-[#14b8a6]" />
                </label>
                <label className="block">
                  <span className="text-xs font-extrabold">{t.contact.language}</span>
                  <select name="language" defaultValue="de" className="mt-1.5 w-full rounded-xl border border-[#dcebef] bg-white px-4 py-3 text-sm outline-none transition focus:border-[#14b8a6]">
                    {(['de', 'en', 'fr', 'ar'] as Language[]).map((code) => (
                      <option key={code} value={code}>{t.contact.languageOptions[code]}</option>
                    ))}
                  </select>
                </label>
                <label className="block sm:col-span-2">
                  <span className="text-xs font-extrabold">{t.contact.message}</span>
                  <textarea name="message" rows={4} required placeholder={t.contact.placeholder} className="mt-1.5 w-full rounded-xl border border-[#dcebef] bg-white px-4 py-3 text-sm outline-none transition focus:border-[#14b8a6]" />
                </label>
              </div>
              {contactState === 'missing' && <p className="mt-4 rounded-xl bg-amber-50 px-4 py-3 text-xs font-bold text-amber-700">{t.contact.required}</p>}
              {contactState === 'error' && <p className="mt-4 rounded-xl bg-red-50 px-4 py-3 text-xs font-bold text-red-600">{t.contact.error}</p>}
              {contactState === 'success' && <p className="mt-4 rounded-xl bg-emerald-50 px-4 py-3 text-xs font-bold text-emerald-700">{t.contact.success}</p>}
              <button
                type="submit"
                disabled={contactState === 'sending'}
                className="btn-shine relative mt-6 w-full overflow-hidden rounded-full bg-[#f59e0b] px-6 py-4 text-sm font-extrabold text-[#0b2d5b] transition hover:bg-[#ffb41d] disabled:opacity-50"
              >
                {contactState === 'sending' ? '…' : t.contact.button}
              </button>
            </form>
          </div>
        </section>

        {/* CTA band */}
        <section className="relative overflow-hidden bg-[#0b2d5b] py-16 text-center text-white">
          <div className="cta-orb" style={{ top: 'auto', bottom: '-210px' }} />
          <div className="relative mx-auto max-w-3xl px-5">
            <h2 className="text-3xl font-extrabold leading-tight sm:text-4xl">{t.contact.join}</h2>
            <p className="mx-auto mt-3 max-w-xl text-sm leading-7 text-blue-100">{t.contact.description}</p>
            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <button type="button" onClick={() => goTo('booking')} className="inline-flex min-h-[52px] items-center justify-center rounded-full bg-[#f59e0b] px-8 font-bold text-[#0b2d5b] transition hover:-translate-y-0.5 hover:bg-[#ffb41d]">
                {t.nav.start}
              </button>
              <button type="button" onClick={() => setView('test')} className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-full border border-white/30 px-8 font-bold text-white transition hover:bg-white/10">
                <GraduationCap size={18} /> {language === 'de' ? 'Einstufungstest' : 'Placement test'}
              </button>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-[#dcebef] bg-white pt-14">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 pb-12 lg:grid-cols-4 lg:px-8">
          <div>
            <Logo />
            <p className="mt-4 max-w-xs text-sm leading-6 text-slate-500">{t.footer.description}</p>
            <div className="mt-5 flex gap-2">
              {[Instagram, Youtube, Linkedin].map((Icon, index) => (
                <a key={index} href="#" aria-label="Social media" className="social"><Icon size={16} /></a>
              ))}
            </div>
          </div>
          <div>
            <h3 className="text-sm font-extrabold uppercase tracking-wider text-slate-400">{t.footer.quick}</h3>
            <ul className="mt-4 space-y-2.5 text-sm font-semibold text-slate-600">
              {t.footer.nav.map((item, index) => (
                <li key={item}><button type="button" onClick={() => goTo(navItems[index]?.id ?? 'contact')} className="transition hover:text-[#14b8a6]">{item}</button></li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-extrabold uppercase tracking-wider text-slate-400">{t.footer.programs}</h3>
            <ul className="mt-4 space-y-2.5 text-sm font-semibold text-slate-600">
              {t.footer.courseNames.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-extrabold uppercase tracking-wider text-slate-400">{t.footer.contact}</h3>
            <ul className="mt-4 space-y-2.5 text-sm font-semibold text-slate-600" dir="ltr">
              <li className="flex items-center gap-2"><Mail size={15} className="text-[#14b8a6]" /> {t.footer.email}</li>
              <li className="flex items-center gap-2"><Phone size={15} className="text-[#14b8a6]" /> {t.about.phone}</li>
              {t.footer.locations.map((location) => (
                <li key={location} className="flex items-center gap-2"><MapPin size={15} className="text-[#14b8a6]" /> {location}</li>
              ))}
            </ul>
          </div>
        </div>
        <div className="border-t border-[#dcebef] py-5 text-center text-xs text-slate-400">
          {t.footer.copyright}
        </div>
      </footer>
    </div>
  );
}

export default App;
