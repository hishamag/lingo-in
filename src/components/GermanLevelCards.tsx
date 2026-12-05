import { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  BookOpen,
  Check,
  ChevronLeft,
  ChevronRight,
  Clock3,
  Download,
  ExternalLink,
  FileText,
  GraduationCap,
  Headphones,
  Laptop,
  MessageCircle,
  PlayCircle,
  ShieldCheck,
  X,
} from 'lucide-react';
import {
  germanLevelData,
  levelExternalResources,
  type GermanLevelDetail,
  type LevelLang,
  type LevelResourceBundle,
  type SkillModuleDetail,
} from '@/data/germanLevelsData';

type GermanLevelCardsProps = {
  language: LevelLang;
  direction: 'ltr' | 'rtl';
  onSelectLevelForBooking: (
    levelIndex: number,
    courseValue: 'german_general' | 'german_cert' | 'german_ausbildung',
  ) => void;
};

function SkillIcon({ id }: { id: SkillModuleDetail['id'] }) {
  if (id === 'lesen') return <BookOpen size={18} />;
  if (id === 'hoeren') return <Headphones size={18} />;
  if (id === 'schreiben') return <FileText size={18} />;
  return <MessageCircle size={18} />;
}

const SHOW_C1_LEVEL = false;

export function GermanLevelCards({
  language,
  direction,
  onSelectLevelForBooking,
}: GermanLevelCardsProps) {
  const ui = germanLevelData[language];
  const visibleItems = ui.items.filter((item) => SHOW_C1_LEVEL || item.code !== 'C1');
  const [activeCode, setActiveCode] = useState<string | null>(null);
  const [carouselIndex, setCarouselIndex] = useState(0);
  const modalBodyRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLElement | null)[]>([]);
  const scrollLockUntilRef = useRef(0);
  const ForwardIcon = direction === 'rtl' ? ArrowLeft : ArrowRight;

  const scrollToCard = (index: number) => {
    const clamped = ((index % visibleItems.length) + visibleItems.length) % visibleItems.length;
    setCarouselIndex(clamped);
    scrollLockUntilRef.current = Date.now() + 500;
    const track = trackRef.current;
    const card = cardRefs.current[clamped];
    if (!track || !card) return;
    const trackRect = track.getBoundingClientRect();
    const cardRect = card.getBoundingClientRect();
    const delta =
      direction === 'rtl'
        ? cardRect.right - trackRect.right
        : cardRect.left - trackRect.left;
    track.scrollTo({
      left: track.scrollLeft + delta,
      behavior: 'smooth',
    });
  };

  const handleTrackScroll = () => {
    if (Date.now() < scrollLockUntilRef.current) return;
    const track = trackRef.current;
    if (!track) return;
    const trackRect = track.getBoundingClientRect();
    let closestIdx = 0;
    let smallestDist = Number.POSITIVE_INFINITY;

    cardRefs.current.forEach((card, idx) => {
      if (!card) return;
      const cardRect = card.getBoundingClientRect();
      const dist =
        direction === 'rtl'
          ? Math.abs(cardRect.right - trackRect.right)
          : Math.abs(cardRect.left - trackRect.left);
      if (dist < smallestDist) {
        smallestDist = dist;
        closestIdx = idx;
      }
    });
    setCarouselIndex(closestIdx);
  };

  const activeLevel: GermanLevelDetail | null =
    activeCode ? visibleItems.find((item) => item.code === activeCode) ?? null : null;
  const activeResources: LevelResourceBundle | null =
    activeLevel ? levelExternalResources[activeLevel.code] ?? null : null;

  useEffect(() => {
    if (!activeCode) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setActiveCode(null);
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [activeCode]);

  useEffect(() => {
    if (modalBodyRef.current) {
      modalBodyRef.current.scrollTop = 0;
    }
  }, [activeCode]);

  const getSkillLinks = (
    skillId: SkillModuleDetail['id'],
    res: LevelResourceBundle,
  ): { label: string; href: string; kind: 'download' | 'doc' | 'video' }[] => {
    if (skillId === 'lesen') {
      return [{ label: ui.moduleModelSet, href: res.lesenModelPdf, kind: 'download' }];
    }
    if (skillId === 'hoeren') {
      return [{ label: ui.moduleModelSet, href: res.hoerenModelZip, kind: 'download' }];
    }
    if (skillId === 'schreiben') {
      return [
        { label: ui.moduleModelSet, href: res.schreibenModelPdf, kind: 'download' },
        { label: ui.evaluationCriteria, href: res.schreibenCriteriaPdf, kind: 'doc' },
        { label: ui.digitalExamVideo, href: res.schreibenDigitalVideo, kind: 'video' },
      ];
    }
    const speakingLinks: { label: string; href: string; kind: 'download' | 'doc' | 'video' }[] = [
      { label: ui.moduleModelSet, href: res.sprechenModelPdf, kind: 'download' },
      { label: ui.evaluationCriteria, href: res.sprechenCriteriaPdf, kind: 'doc' },
      { label: ui.sampleSoloVideo, href: res.sprechenSoloVideo, kind: 'video' },
    ];
    if (res.sprechenPairVideo) {
      speakingLinks.push({ label: ui.samplePairVideo, href: res.sprechenPairVideo, kind: 'video' });
    }
    speakingLinks.push({ label: ui.digitalExamVideo, href: res.sprechenDigitalVideo, kind: 'video' });
    return speakingLinks;
  };

  return (
    <div className="mt-14 border-t border-[#dcebef] pt-12">
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <span className="section-kicker">{ui.kicker}</span>
          <h3 className="mt-2.5 text-2xl font-extrabold tracking-tight text-[#0b2d5b] sm:text-3xl">
            {ui.title} <span className="text-[#14b8a6]">{ui.accent}</span>
          </h3>
        </div>
        <p className="max-w-xl text-sm leading-7 text-slate-600">{ui.subtitle}</p>
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label={ui.kicker}>
          {visibleItems.map((item, idx) => {
            const isSelected = idx === carouselIndex;
            return (
              <button
                key={item.code}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => scrollToCard(idx)}
                className={`inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-extrabold transition ${
                  isSelected
                    ? 'border-[#0b2d5b] bg-[#0b2d5b] text-white shadow-sm'
                    : 'border-[#dcebef] bg-white text-[#0b2d5b] hover:border-[#14b8a6] hover:text-[#0d8e83]'
                }`}
              >
                <span className="tabular-nums">{item.badgeCode}</span>
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => scrollToCard(carouselIndex - 1)}
            aria-label={direction === 'rtl' ? 'Next level' : 'Previous level'}
            className="grid h-10 w-10 place-items-center rounded-full border border-[#dcebef] bg-white text-[#0b2d5b] shadow-sm transition hover:border-[#14b8a6] hover:bg-[#14b8a6] hover:text-white"
          >
            {direction === 'rtl' ? <ChevronRight size={18} /> : <ChevronLeft size={18} />}
          </button>
          <button
            type="button"
            onClick={() => scrollToCard(carouselIndex + 1)}
            aria-label={direction === 'rtl' ? 'Previous level' : 'Next level'}
            className="grid h-10 w-10 place-items-center rounded-full border border-[#dcebef] bg-white text-[#0b2d5b] shadow-sm transition hover:border-[#14b8a6] hover:bg-[#14b8a6] hover:text-white"
          >
            {direction === 'rtl' ? <ChevronLeft size={18} /> : <ChevronRight size={18} />}
          </button>
        </div>
      </div>

      <div
        ref={trackRef}
        onScroll={handleTrackScroll}
        className="mt-3 flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth pb-3 pt-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {visibleItems.map((item, idx) => {
          const emblemClass =
            item.accent === 'amber'
              ? 'bg-[#f59e0b] text-[#0b2d5b]'
              : item.accent === 'navy'
                ? 'bg-[#0b2d5b] text-white'
                : 'bg-[#14b8a6] text-white';

          return (
            <article
              key={item.code}
              ref={(el) => {
                cardRefs.current[idx] = el;
              }}
              className="level-card group flex w-[86%] shrink-0 snap-start flex-col rounded-3xl border border-[#dcebef] bg-white p-6 transition hover:-translate-y-1.5 hover:border-[#14b8a6] sm:w-[calc(50%-10px)] lg:w-[calc(38%-12px)]"
            >
              <div className="flex items-center justify-between gap-3">
                <div
                  className={`grid h-14 w-14 shrink-0 place-items-center rounded-2xl font-extrabold tracking-tight shadow-sm transition-transform duration-200 group-hover:scale-105 ${emblemClass}`}
                >
                  <span className="text-lg leading-none tabular-nums">{item.badgeCode}</span>
                </div>
                <div className="text-end text-xs font-semibold text-slate-500">
                  <span>{item.courseDuration}</span>
                  <span className="mx-1.5" aria-hidden="true">
                    ·
                  </span>
                  <span>{item.examAlignment}</span>
                </div>
              </div>

              <h4 className="mt-5 text-xl font-extrabold text-[#0b2d5b]">{item.title}</h4>
              <p className="mt-1 text-xs font-bold text-[#0d8e83]">{item.subtitle}</p>
              <p className="mt-3 flex-1 text-sm leading-7 text-slate-600">{item.cardDescription}</p>

              <div className="mt-6 border-t border-slate-100 pt-5">
                <button
                  type="button"
                  onClick={() => setActiveCode(item.code)}
                  className="inline-flex min-h-[44px] w-full items-center justify-between gap-2 whitespace-nowrap rounded-2xl border border-[#dcebef] bg-[#f7fbfc] px-5 py-2.5 text-sm font-bold text-[#0b2d5b] transition hover:border-[#14b8a6] hover:bg-[#14b8a6] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14b8a6]"
                >
                  <span>{ui.cta}</span>
                  <ForwardIcon
                    size={16}
                    className={`shrink-0 transition-transform ${
                      direction === 'rtl' ? 'group-hover:-translate-x-0.5' : 'group-hover:translate-x-0.5'
                    }`}
                  />
                </button>
              </div>
            </article>
          );
        })}
      </div>

      <div className="mt-3 flex items-center justify-center gap-2" aria-hidden="true">
        {visibleItems.map((item, idx) => (
          <button
            key={item.code}
            type="button"
            tabIndex={-1}
            onClick={() => scrollToCard(idx)}
            className={`h-2 rounded-full transition-all ${
              idx === carouselIndex ? 'w-7 bg-[#14b8a6]' : 'w-2 bg-[#dcebef] hover:bg-[#94a3b8]'
            }`}
          />
        ))}
      </div>

      {activeLevel && activeResources && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#061b38]/75 p-3 backdrop-blur-sm sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="level-modal-title"
          onClick={() => setActiveCode(null)}
        >
          <div
            dir={direction}
            className="flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-[2rem] border border-[#dcebef] bg-white text-[#0b2d5b] shadow-2xl"
            onClick={(event) => event.stopPropagation()}
          >
            {/* Header band with level switcher */}
            <div className="relative shrink-0 bg-[#0b2d5b] px-6 pb-5 pt-6 text-white sm:px-8">
              <button
                type="button"
                onClick={() => setActiveCode(null)}
                aria-label={ui.modalCloseLabel}
                className={`absolute top-5 grid h-10 w-10 place-items-center rounded-full border border-white/20 bg-white/10 text-white transition hover:bg-white hover:text-[#0b2d5b] ${
                  direction === 'rtl' ? 'left-5' : 'right-5'
                }`}
              >
                <X size={18} />
              </button>

              <div className={`flex flex-wrap items-center gap-4 ${direction === 'rtl' ? 'pl-12' : 'pr-12'}`}>
                <div className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-[#14b8a6] text-lg font-extrabold text-white shadow-lg shadow-[#14b8a6]/25">
                  {activeLevel.badgeCode}
                </div>
                <div className="min-w-0 flex-1">
                  <h4 id="level-modal-title" className="text-2xl font-extrabold text-white sm:text-3xl">
                    {activeLevel.title}
                  </h4>
                  <p className="mt-1 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-semibold text-blue-100">
                    <span>{activeLevel.subtitle}</span>
                    <span aria-hidden="true">·</span>
                    <span>{activeLevel.examFormat}</span>
                    <span aria-hidden="true">·</span>
                    <span className="text-[#8ff4e8]">{activeLevel.examAlignment}</span>
                  </p>
                </div>
              </div>

              {/* Level switcher tabs */}
              <div className="mt-5 flex flex-wrap gap-1.5 border-t border-white/15 pt-4">
                {visibleItems.map((tab) => {
                  const isActive = tab.code === activeLevel.code;
                  return (
                    <button
                      key={tab.code}
                      type="button"
                      onClick={() => setActiveCode(tab.code)}
                      className={`whitespace-nowrap rounded-xl px-3.5 py-2 text-xs font-extrabold transition ${
                        isActive
                          ? 'bg-[#f59e0b] text-[#0b2d5b]'
                          : 'bg-white/10 text-blue-100 hover:bg-white/20 hover:text-white'
                      }`}
                    >
                      {tab.code}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Scrollable body modeled on osd.at */}
            <div ref={modalBodyRef} className="flex-1 space-y-8 overflow-y-auto px-6 py-6 sm:px-8 sm:py-8">
              {/* 1. Prüfungsziel / Objective + Career Significance */}
              <div className="grid gap-6 lg:grid-cols-[1.15fr_.85fr]">
                <div>
                  <h5 className="flex items-center gap-2 text-lg font-extrabold text-[#0b2d5b]">
                    <GraduationCap size={20} className="text-[#14b8a6]" />
                    <span>{activeLevel.objectiveTitle}</span>
                  </h5>
                  <div className="mt-3 space-y-3 text-sm leading-7 text-slate-600">
                    {activeLevel.objectiveParagraphs.map((paragraph) => (
                      <p key={paragraph}>{paragraph}</p>
                    ))}
                  </div>
                </div>

                <div className="rounded-2xl border border-[#dcebef] bg-[#f7fbfc] p-5">
                  <h5 className="flex items-center gap-2 text-sm font-extrabold text-[#0b2d5b]">
                    <Award size={18} className="text-[#f59e0b]" />
                    <span>{ui.modalHighlightsHeading}</span>
                  </h5>
                  <ul className="mt-4 space-y-3">
                    {activeLevel.highlights.map((highlight) => (
                      <li key={highlight} className="flex items-start gap-2.5 text-sm text-[#0b2d5b]">
                        <span className="check-dot mt-0.5">
                          <Check size={14} />
                        </span>
                        <span className="leading-6">{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* 2. Vorbereitung / Downloads & External Preparation Resources */}
              <div className="border-t border-[#dcebef] pt-7">
                <div className="flex flex-wrap items-end justify-between gap-2">
                  <div>
                    <h5 className="text-lg font-extrabold text-[#0b2d5b]">{ui.resourcesHeading}</h5>
                    <p className="mt-1 text-xs leading-6 text-slate-500">{ui.resourcesSubtitle}</p>
                  </div>
                  <a
                    href={activeResources.officialPage}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="inline-flex items-center gap-1.5 whitespace-nowrap text-xs font-extrabold text-[#0d8e83] transition hover:text-[#0b2d5b]"
                  >
                    <span>{ui.officialOsdPage}</span>
                    <ExternalLink size={13} />
                  </a>
                </div>

                <div className="mt-4 grid gap-4 sm:grid-cols-2">
                  <a
                    href={activeResources.modelSetZip}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="group flex items-start gap-4 rounded-2xl border border-[#14b8a6]/35 bg-[#e8faf8]/70 p-4 transition hover:-translate-y-0.5 hover:border-[#14b8a6] hover:bg-[#e8faf8]"
                  >
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-[#14b8a6] text-white shadow-sm">
                      <Download size={20} />
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <strong className="text-sm font-extrabold text-[#0b2d5b]">
                          {ui.downloadModelSet}
                        </strong>
                        <ExternalLink size={14} className="shrink-0 text-[#0d8e83]" />
                      </div>
                      <p className="mt-1 text-xs leading-5 text-slate-600">{ui.downloadModelDesc}</p>
                    </div>
                  </a>

                  <a
                    href={activeResources.digitalTraining}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="group flex items-start gap-4 rounded-2xl border border-[#dcebef] bg-[#f7fbfc] p-4 transition hover:-translate-y-0.5 hover:border-[#0b2d5b]"
                  >
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-[#0b2d5b] text-white shadow-sm">
                      <Laptop size={20} />
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <strong className="text-sm font-extrabold text-[#0b2d5b]">
                          {ui.startDigitalTraining}
                        </strong>
                        <ExternalLink size={14} className="shrink-0 text-[#0b2d5b]" />
                      </div>
                      <p className="mt-1 text-xs leading-5 text-slate-600">{ui.startDigitalDesc}</p>
                    </div>
                  </a>
                </div>

                <div className="mt-3 flex flex-wrap items-center gap-3 text-xs font-bold">
                  <a
                    href={activeResources.prepShop}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="inline-flex min-h-[36px] items-center gap-1.5 rounded-xl border border-[#dcebef] bg-white px-3.5 py-2 text-[#0b2d5b] transition hover:border-[#14b8a6] hover:text-[#0d8e83]"
                  >
                    <BookOpen size={14} className="text-[#14b8a6]" />
                    <span>{ui.prepShop}</span>
                    <ExternalLink size={12} className="text-slate-400" />
                  </a>
                  <a
                    href={activeResources.mockExams}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="inline-flex min-h-[36px] items-center gap-1.5 rounded-xl border border-[#dcebef] bg-white px-3.5 py-2 text-[#0b2d5b] transition hover:border-[#14b8a6] hover:text-[#0d8e83]"
                  >
                    <GraduationCap size={14} className="text-[#f59e0b]" />
                    <span>{ui.mockExams}</span>
                    <ExternalLink size={12} className="text-slate-400" />
                  </a>
                </div>
              </div>

              {/* 3. Prüfungsmodule / Exam Modules (Lesen, Hören, Schreiben, Sprechen) */}
              <div className="border-t border-[#dcebef] pt-7">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h5 className="text-lg font-extrabold text-[#0b2d5b]">{ui.modalModulesHeading}</h5>
                  <span className="text-xs font-bold text-[#0d8e83]">{activeLevel.examFormat}</span>
                </div>

                <div className="mt-5 grid gap-4 sm:grid-cols-2">
                  {activeLevel.skills.map((skill) => {
                    const isOral = skill.id === 'sprechen';
                    const skillLinks = getSkillLinks(skill.id, activeResources);

                    return (
                      <div
                        key={skill.id}
                        className={`flex flex-col rounded-2xl border p-5 ${
                          isOral
                            ? 'border-[#0b2d5b]/15 bg-[#eaf6f7]/70'
                            : 'border-[#dcebef] bg-white'
                        }`}
                      >
                        <div className="flex flex-wrap items-start justify-between gap-x-3 gap-y-2">
                          <div className="flex items-center gap-3">
                            <span
                              className={`grid h-10 w-10 shrink-0 place-items-center rounded-xl ${
                                isOral
                                  ? 'bg-[#0b2d5b] text-white'
                                  : 'bg-[#e7faf8] text-[#0d8e83]'
                              }`}
                            >
                              <SkillIcon id={skill.id} />
                            </span>
                            <div>
                              <span className="block text-[11px] font-bold text-slate-500">
                                {skill.groupLabel}
                              </span>
                              <h6 className="text-base font-extrabold text-[#0b2d5b]">
                                {skill.name}
                              </h6>
                            </div>
                          </div>
                          <span className="inline-flex items-center gap-1 text-xs font-extrabold text-[#0b2d5b] tabular-nums">
                            <Clock3 size={13} className="shrink-0 text-[#14b8a6]" />
                            <span>{skill.duration}</span>
                          </span>
                        </div>

                        <p className="mt-3 flex-1 text-sm leading-6 text-slate-600">{skill.description}</p>

                        <div className="mt-4 flex flex-wrap gap-2 border-t border-slate-200/70 pt-3">
                          {skillLinks.map((link) => (
                            <a
                              key={link.label}
                              href={link.href}
                              target="_blank"
                              rel="noreferrer noopener"
                              className="inline-flex min-h-[32px] items-center gap-1.5 rounded-lg border border-[#dcebef] bg-white px-2.5 py-1 text-[11px] font-bold text-[#0b2d5b] transition hover:border-[#14b8a6] hover:text-[#0d8e83]"
                            >
                              {link.kind === 'download' ? (
                                <Download size={12} className="text-[#14b8a6]" />
                              ) : link.kind === 'video' ? (
                                <PlayCircle size={12} className="text-[#f59e0b]" />
                              ) : (
                                <FileText size={12} className="text-[#0b2d5b]" />
                              )}
                              <span>{link.label}</span>
                            </a>
                          ))}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* 4. Prüfungsdurchführung / Conduct, Regulations & Evaluation Sheets */}
              <div className="rounded-2xl border border-[#dcebef] bg-[#f7fbfc] p-5 sm:p-6">
                <h5 className="flex items-center gap-2 text-base font-extrabold text-[#0b2d5b]">
                  <ShieldCheck size={19} className="text-[#14b8a6]" />
                  <span>{activeLevel.conductTitle}</span>
                </h5>
                <div className="mt-3 space-y-2.5 text-sm leading-7 text-slate-600">
                  {activeLevel.conductParagraphs.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>

                <div className="mt-4 flex flex-wrap gap-2.5 border-t border-[#dcebef] pt-4 text-xs font-bold">
                  {activeResources.overallSheet && (
                    <a
                      href={activeResources.overallSheet}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="inline-flex min-h-[36px] items-center gap-1.5 rounded-xl border border-[#dcebef] bg-white px-3 py-1.5 text-[#0b2d5b] transition hover:border-[#14b8a6] hover:text-[#0d8e83]"
                    >
                      <FileText size={13} className="text-[#14b8a6]" />
                      <span>{ui.scoreSheet}</span>
                      <ExternalLink size={11} className="text-slate-400" />
                    </a>
                  )}
                  <a
                    href={activeResources.examRegulations}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="inline-flex min-h-[36px] items-center gap-1.5 rounded-xl border border-[#dcebef] bg-white px-3 py-1.5 text-[#0b2d5b] transition hover:border-[#14b8a6] hover:text-[#0d8e83]"
                  >
                    <ShieldCheck size={13} className="text-[#0b2d5b]" />
                    <span>{ui.examRegulations}</span>
                    <ExternalLink size={11} className="text-slate-400" />
                  </a>
                  <a
                    href={activeResources.guidelines}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="inline-flex min-h-[36px] items-center gap-1.5 rounded-xl border border-[#dcebef] bg-white px-3 py-1.5 text-[#0b2d5b] transition hover:border-[#14b8a6] hover:text-[#0d8e83]"
                  >
                    <FileText size={13} className="text-[#f59e0b]" />
                    <span>{ui.guidelines}</span>
                    <ExternalLink size={11} className="text-slate-400" />
                  </a>
                </div>
              </div>
            </div>

            {/* Footer bar with Book my session */}
            <div className="flex shrink-0 flex-col gap-3 border-t border-[#dcebef] bg-white px-6 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-8">
              <div className="text-xs font-semibold text-slate-500">
                <strong className="text-[#0b2d5b]">{activeLevel.title}</strong>
                <span className="mx-2" aria-hidden="true">
                  ·
                </span>
                <span>{activeLevel.courseDuration}</span>
                <span className="mx-2" aria-hidden="true">
                  ·
                </span>
                <span>{activeLevel.examAlignment}</span>
              </div>
              <button
                type="button"
                onClick={() => {
                  const chosen = activeLevel;
                  setActiveCode(null);
                  onSelectLevelForBooking(chosen.bookingLevelIndex, chosen.bookingCourseValue);
                }}
                className="btn-shine relative inline-flex min-h-[48px] items-center justify-center gap-2 whitespace-nowrap rounded-full bg-[#14b8a6] px-7 py-3 text-sm font-extrabold text-white shadow-lg shadow-[#14b8a6]/25 transition hover:-translate-y-0.5 hover:bg-[#0da599]"
              >
                <span>{ui.modalBookCta}</span>
                <ForwardIcon size={16} />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
