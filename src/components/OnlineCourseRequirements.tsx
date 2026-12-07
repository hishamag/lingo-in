import { CheckCircle2, Headphones, Laptop, PenTool, Wifi } from 'lucide-react';

type RequirementLang = 'en' | 'fr' | 'de' | 'ar';

type RequirementCard = {
  id: 'device' | 'internet' | 'focus' | 'notebook';
  badge?: string;
  title: string;
  body: string;
  footer: string;
};

type RequirementLocale = {
  kicker: string;
  titleBefore: string;
  titleAccent: string;
  titleAfter: string;
  subtitle: string;
  cards: RequirementCard[];
};

const requirementsCopy: Record<RequirementLang, RequirementLocale> = {
  en: {
    kicker: 'Online German Course',
    titleBefore: 'What you need for your',
    titleAccent: 'online German course',
    titleAfter: '',
    subtitle: 'Short and clear: the four essentials for your successful live participation.',
    cards: [
      {
        id: 'device',
        badge: 'Tech',
        title: 'Computer or Tablet',
        body: 'Large screen with a camera and microphone — ideal for live lessons and interactive exercises.',
        footer: 'Ready for live class',
      },
      {
        id: 'internet',
        title: 'Good Internet Connection',
        body: 'Stable connection for clear audio, sharp video, and uninterrupted conversations.',
        footer: 'Stable online',
      },
      {
        id: 'focus',
        badge: 'Focus',
        title: 'Quiet Place to Learn',
        body: 'An undisturbed environment helps you concentrate fully on listening and speaking.',
        footer: 'Full concentration',
      },
      {
        id: 'notebook',
        title: 'Notebook or Workbook',
        body: 'For writing down vocabulary, grammar notes, and your own sentences — perfect for review.',
        footer: 'Active note-taking',
      },
    ],
  },
  fr: {
    kicker: 'Cours d’allemand en ligne',
    titleBefore: 'Ce dont tu as besoin pour ton',
    titleAccent: 'cours d’allemand en ligne',
    titleAfter: '',
    subtitle: 'En bref : les quatre essentiels pour suivre tes séances en direct avec succès.',
    cards: [
      {
        id: 'device',
        badge: 'Équipement',
        title: 'Ordinateur ou tablette',
        body: 'Grand écran avec caméra et microphone — idéal pour les cours en direct et les exercices numériques.',
        footer: 'Prêt pour le direct',
      },
      {
        id: 'internet',
        title: 'Bonne connexion Internet',
        body: 'Connexion stable pour un son fluide, une image nette et des échanges sans coupure.',
        footer: 'Connexion stable',
      },
      {
        id: 'focus',
        badge: 'Focus',
        title: 'Un endroit calme pour apprendre',
        body: 'Un environnement sans distraction t’aide à rester pleinement concentré sur l’écoute et l’oral.',
        footer: 'Pleine concentration',
      },
      {
        id: 'notebook',
        title: 'Cahier ou carnet',
        body: 'Pour noter le vocabulaire, la grammaire et tes propres phrases — parfait pour réviser.',
        footer: 'Prise de notes active',
      },
    ],
  },
  de: {
    kicker: 'Online-Deutschkurs',
    titleBefore: 'Was du für den',
    titleAccent: 'Online-Deutschkurs',
    titleAfter: 'brauchst',
    subtitle: 'Kurz und kompakt: Die vier Grundlagen für deine erfolgreiche Teilnahme.',
    cards: [
      {
        id: 'device',
        badge: 'Technik',
        title: 'Computer oder Tablet',
        body: 'Großer Bildschirm mit Kamera und Mikrofon – ideal für Live-Unterricht und digitale Übungen.',
        footer: 'Bereit für Live-Kurs',
      },
      {
        id: 'internet',
        title: 'Gute Internetverbindung',
        body: 'Stabile Verbindung für flüssigen Ton, klares Bild und unterbrechungsfreie Gespräche.',
        footer: 'Stabil online',
      },
      {
        id: 'focus',
        badge: 'Fokus',
        title: 'Ruhiger Ort zum Lernen',
        body: 'Eine ungestörte Umgebung hilft dir, dich voll auf das Hören und Sprechen zu konzentrieren.',
        footer: 'Volle Konzentration',
      },
      {
        id: 'notebook',
        title: 'Notizbuch oder Heft',
        body: 'Zum Mitschreiben von Vokabeln, Grammatik und eigenen Sätzen – perfekt zum Wiederholen.',
        footer: 'Aktiv mitschreiben',
      },
    ],
  },
  ar: {
    kicker: 'دورة الألمانية أونلاين',
    titleBefore: 'ما تحتاجه لمتابعة',
    titleAccent: 'دورة الألمانية أونلاين',
    titleAfter: '',
    subtitle: 'باختصار ووضوح: الأساسيات الأربع لمشاركة ناجحة وفعّالة في الحصص المباشرة.',
    cards: [
      {
        id: 'device',
        badge: 'التقنية',
        title: 'حاسوب أو جهاز لوحي',
        body: 'شاشة كبيرة مع كاميرا وميكروفون — مثالية للحصص المباشرة والتمارين التفاعلية.',
        footer: 'جاهز للحصة المباشرة',
      },
      {
        id: 'internet',
        title: 'اتصال إنترنت جيد',
        body: 'اتصال مستقر لصوت واضح وصورة نقية ومحادثات دون انقطاع.',
        footer: 'اتصال مستقر',
      },
      {
        id: 'focus',
        badge: 'التركيز',
        title: 'مكان هادئ للدراسة',
        body: 'بيئة هادئة بعيدة عن الإزعاج تساعدك على التركيز الكامل في الاستماع والتحدث.',
        footer: 'تركيز كامل',
      },
      {
        id: 'notebook',
        title: 'دفتر ملاحظات أو كراسة',
        body: 'لتدوين المفردات وقواعد اللغة وجملك الخاصة — مثالي للمراجعة والتثبيت.',
        footer: 'تدوين فعّال',
      },
    ],
  },
};

function CardIllustration({ id }: { id: RequirementCard['id'] }) {
  if (id === 'device') {
    return (
      <div className="relative flex h-36 w-full items-center justify-center overflow-hidden rounded-2xl bg-[#071f3f]/70 px-4 ring-1 ring-white/10">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-8 -top-8 h-28 w-28 rounded-full bg-[#14b8a6]/25 blur-2xl"
        />
        <svg viewBox="0 0 240 130" className="relative z-10 h-full w-full max-w-[220px]" aria-hidden="true">
          {/* Laptop screen */}
          <rect x="26" y="18" width="128" height="80" rx="8" fill="#0f2f5c" stroke="#6ee7dc" strokeOpacity="0.45" strokeWidth="2" />
          <rect x="33" y="25" width="114" height="65" rx="4" fill="#f7fbfc" />
          {/* Live lesson interface inside laptop */}
          <rect x="38" y="30" width="66" height="40" rx="4" fill="#0b2d5b" />
          <circle cx="71" cy="46" r="10" fill="#14b8a6" fillOpacity="0.3" />
          <circle cx="71" cy="44" r="5" fill="#8ff4e8" />
          <path d="M61 58 C61 52, 81 52, 81 58" fill="#8ff4e8" />
          <rect x="108" y="30" width="34" height="18" rx="3" fill="#e6f7f5" />
          <rect x="108" y="52" width="34" height="18" rx="3" fill="#fff7e8" />
          <rect x="38" y="75" width="48" height="5" rx="2.5" fill="#14b8a6" />
          <rect x="90" y="75" width="52" height="5" rx="2.5" fill="#dcebef" />
          {/* Laptop base */}
          <path d="M16 100 L164 100 L156 109 L24 109 Z" fill="#cbd5e1" />
          <rect x="74" y="101" width="32" height="3" rx="1.5" fill="#94a3b8" />
          {/* Tablet on right */}
          <rect x="148" y="42" width="46" height="66" rx="7" fill="#0b2d5b" stroke="#94a3b8" strokeWidth="2" />
          <rect x="153" y="48" width="36" height="52" rx="3" fill="#ffffff" />
          <rect x="157" y="53" width="28" height="8" rx="2" fill="#14b8a6" fillOpacity="0.2" />
          <rect x="157" y="65" width="22" height="5" rx="2" fill="#cbd5e1" />
          <rect x="157" y="74" width="28" height="10" rx="3" fill="#0b2d5b" />
          <circle cx="171" cy="104" r="2" fill="#64748b" />
          {/* Headphones accent */}
          <path d="M188 94 C188 76, 218 76, 218 94" fill="none" stroke="#f59e0b" strokeWidth="4" strokeLinecap="round" />
          <rect x="183" y="90" width="9" height="16" rx="4.5" fill="#14b8a6" />
          <rect x="214" y="90" width="9" height="16" rx="4.5" fill="#14b8a6" />
        </svg>
      </div>
    );
  }

  if (id === 'internet') {
    return (
      <div className="relative flex h-36 w-full items-center justify-center overflow-hidden rounded-2xl border border-[#dcebef] bg-gradient-to-b from-[#f7fbfc] to-[#edf7f8] px-4">
        <svg viewBox="0 0 240 130" className="h-full w-full max-w-[220px]" aria-hidden="true">
          {/* Wi-Fi arcs */}
          <path d="M126 42 C142 26, 174 26, 190 42" fill="none" stroke="#14b8a6" strokeOpacity="0.35" strokeWidth="5" strokeLinecap="round" />
          <path d="M136 53 C148 41, 168 41, 180 53" fill="none" stroke="#14b8a6" strokeOpacity="0.65" strokeWidth="5" strokeLinecap="round" />
          <path d="M146 64 C153 57, 163 57, 170 64" fill="none" stroke="#0d8e83" strokeWidth="5" strokeLinecap="round" />
          <circle cx="158" cy="73" r="4.5" fill="#0d8e83" />
          {/* Router antennas */}
          <rect x="44" y="24" width="6" height="52" rx="3" fill="#0b2d5b" />
          <rect x="74" y="18" width="6" height="58" rx="3" fill="#0b2d5b" />
          <rect x="104" y="24" width="6" height="52" rx="3" fill="#0b2d5b" />
          {/* Router body */}
          <rect x="26" y="72" width="102" height="30" rx="8" fill="#0b2d5b" />
          <rect x="34" y="79" width="86" height="5" rx="2.5" fill="#134280" />
          {/* Router status LEDs */}
          <circle cx="42" cy="92" r="3" fill="#22c55e" />
          <circle cx="54" cy="92" r="3" fill="#14b8a6" />
          <circle cx="66" cy="92" r="3" fill="#8ff4e8" />
          <circle cx="78" cy="92" r="3" fill="#f59e0b" />
          {/* Ethernet port card */}
          <rect x="142" y="80" width="72" height="34" rx="8" fill="#ffffff" stroke="#cbd5e1" strokeWidth="2" />
          <path d="M166 88 H190 V102 H184 V107 H172 V102 H166 Z" fill="#0b2d5b" />
          <rect x="168" y="85" width="6" height="4" rx="1" fill="#22c55e" />
          <rect x="182" y="85" width="6" height="4" rx="1" fill="#f59e0b" />
        </svg>
      </div>
    );
  }

  if (id === 'focus') {
    return (
      <div className="relative flex h-36 w-full items-center justify-center overflow-hidden rounded-2xl border border-[#f59e0b]/20 bg-gradient-to-br from-[#fffaf0] via-[#f7fbfc] to-[#edf7f8] px-4">
        <svg viewBox="0 0 240 130" className="h-full w-full max-w-[220px]" aria-hidden="true">
          {/* Calm window light */}
          <rect x="18" y="14" width="204" height="82" rx="10" fill="#ffffff" stroke="#e2e8f0" strokeWidth="1.5" />
          <rect x="150" y="22" width="58" height="46" rx="4" fill="#e8faf8" />
          <circle cx="179" cy="40" r="10" fill="#fde68a" />
          {/* Desk surface */}
          <rect x="12" y="92" width="216" height="22" rx="6" fill="#d9b382" />
          <rect x="12" y="92" width="216" height="5" rx="2.5" fill="#e6c89e" />
          {/* Plant */}
          <path d="M40 72 L62 72 L58 92 L44 92 Z" fill="#14b8a6" />
          <path d="M51 72 C42 62, 34 54, 42 46 C48 52, 51 62, 51 72 Z" fill="#0d8e83" />
          <path d="M51 72 C60 60, 70 54, 62 44 C56 50, 52 62, 51 72 Z" fill="#14b8a6" />
          <path d="M51 72 C48 58, 50 44, 53 38 C56 46, 55 60, 51 72 Z" fill="#0f766e" />
          {/* Warm tea/coffee mug */}
          <rect x="86" y="70" width="24" height="22" rx="5" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.5" />
          <path d="M110 75 C117 75, 117 86, 110 86" fill="none" stroke="#cbd5e1" strokeWidth="2.5" />
          <path d="M94 64 Q97 58 94 53" fill="none" stroke="#f59e0b" strokeOpacity="0.65" strokeWidth="2" strokeLinecap="round" />
          <path d="M102 64 Q105 58 102 53" fill="none" stroke="#f59e0b" strokeOpacity="0.65" strokeWidth="2" strokeLinecap="round" />
          {/* Headphones resting calmly */}
          <path d="M138 82 C138 56, 184 56, 184 82" fill="none" stroke="#0b2d5b" strokeWidth="5" strokeLinecap="round" />
          <rect x="132" y="74" width="12" height="18" rx="6" fill="#0b2d5b" />
          <rect x="178" y="74" width="12" height="18" rx="6" fill="#0b2d5b" />
          <rect x="135" y="77" width="4" height="12" rx="2" fill="#14b8a6" />
          <rect x="183" y="77" width="4" height="12" rx="2" fill="#14b8a6" />
        </svg>
      </div>
    );
  }

  return (
    <div className="relative flex h-36 w-full items-center justify-center overflow-hidden rounded-2xl border border-[#14b8a6]/25 bg-gradient-to-b from-[#f7fbfc] to-[#e8faf8]/70 px-4">
      <svg viewBox="0 0 240 130" className="h-full w-full max-w-[220px]" aria-hidden="true">
        {/* Open notebook cover */}
        <rect x="36" y="18" width="168" height="94" rx="10" fill="#0b2d5b" />
        {/* Left & right pages */}
        <rect x="42" y="22" width="76" height="86" rx="4" fill="#ffffff" />
        <rect x="122" y="22" width="76" height="86" rx="4" fill="#fdfefe" />
        {/* Notebook ruled lines */}
        <line x1="50" y1="40" x2="110" y2="40" stroke="#dcebef" strokeWidth="1.5" />
        <line x1="50" y1="54" x2="110" y2="54" stroke="#dcebef" strokeWidth="1.5" />
        <line x1="50" y1="68" x2="110" y2="68" stroke="#dcebef" strokeWidth="1.5" />
        <line x1="50" y1="82" x2="110" y2="82" stroke="#dcebef" strokeWidth="1.5" />
        <line x1="130" y1="40" x2="190" y2="40" stroke="#dcebef" strokeWidth="1.5" />
        <line x1="130" y1="54" x2="190" y2="54" stroke="#dcebef" strokeWidth="1.5" />
        <line x1="130" y1="68" x2="190" y2="68" stroke="#dcebef" strokeWidth="1.5" />
        <line x1="130" y1="82" x2="190" y2="82" stroke="#dcebef" strokeWidth="1.5" />
        {/* Spiral rings */}
        {[28, 40, 52, 64, 76, 88, 100].map((y) => (
          <rect key={y} x="115" y={y} width="10" height="4" rx="2" fill="#94a3b8" />
        ))}
        {/* Handwritten German words */}
        <text x="52" y="37" fill="#0b2d5b" fontSize="10" fontWeight="700" fontFamily="sans-serif">
          Hallo!
        </text>
        <text x="52" y="51" fill="#0d8e83" fontSize="8.5" fontWeight="700" fontFamily="sans-serif">
          Wie geht&apos;s?
        </text>
        <text x="52" y="65" fill="#0b2d5b" fontSize="9" fontWeight="700" fontFamily="sans-serif">
          Grammatik
        </text>
        <text x="132" y="37" fill="#0b2d5b" fontSize="8.5" fontWeight="700" fontFamily="sans-serif">
          Wortschatz
        </text>
        <text x="132" y="51" fill="#64748b" fontSize="8" fontWeight="600" fontFamily="sans-serif">
          A1 — B2
        </text>
        {/* Sleek pen diagonally across right page */}
        <g transform="translate(168 62) rotate(-32)">
          <rect x="-4" y="-26" width="8" height="50" rx="3" fill="#0b2d5b" />
          <rect x="-4" y="-18" width="8" height="4" fill="#f59e0b" />
          <polygon points="-4,24 4,24 0,33" fill="#f59e0b" />
          <rect x="4" y="-20" width="2" height="16" rx="1" fill="#f59e0b" />
        </g>
      </svg>
    </div>
  );
}

function CardFooterIcon({ id }: { id: RequirementCard['id'] }) {
  if (id === 'device') return <Laptop size={14} className="shrink-0" />;
  if (id === 'internet') return <Wifi size={14} className="shrink-0 text-[#0d8e83]" />;
  if (id === 'focus') return <Headphones size={14} className="shrink-0 text-[#d97706]" />;
  return <PenTool size={14} className="shrink-0 text-[#0d8e83]" />;
}

export function OnlineCourseRequirements({ language }: { language: RequirementLang }) {
  const locale = requirementsCopy[language];

  return (
    <div data-reveal className="mt-16 lg:mt-20">
      <div className="mx-auto max-w-2xl text-center">
        <span className="section-kicker">{locale.kicker}</span>
        <h3 className="text-balance mt-2.5 text-2xl font-extrabold tracking-tight text-[#0b2d5b] sm:text-3xl lg:text-4xl">
          {locale.titleBefore} <span className="text-[#14b8a6]">{locale.titleAccent}</span>
          {locale.titleAfter ? ` ${locale.titleAfter}` : ''}
        </h3>
        <p className="mt-3 text-sm leading-7 text-slate-600 sm:text-base">{locale.subtitle}</p>
      </div>

      <div className="mt-9 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {locale.cards.map((card, idx) => {
          const isFeatured = idx === 0;
          const hasTealAccentBorder = idx === 3;

          return (
            <article
              key={card.id}
              className={`group relative flex flex-col justify-between rounded-[1.75rem] border p-4 transition duration-300 hover:-translate-y-1 sm:p-5 ${
                isFeatured
                  ? 'border-[#0b2d5b] bg-gradient-to-br from-[#0b2d5b] via-[#0e3970] to-[#08254b] text-white shadow-xl shadow-[#0b2d5b]/15'
                  : hasTealAccentBorder
                    ? 'border-[#14b8a6]/35 bg-white text-[#0b2d5b] shadow-sm hover:border-[#14b8a6] hover:shadow-xl hover:shadow-[#0b2d5b]/8'
                    : 'border-[#dcebef] bg-white text-[#0b2d5b] shadow-sm hover:border-[#14b8a6] hover:shadow-xl hover:shadow-[#0b2d5b]/8'
              }`}
            >
              <div>
                <div className="relative">
                  <CardIllustration id={card.id} />
                  {card.badge && (
                    <span
                      className={`absolute start-3 top-3 rounded-lg px-2.5 py-1 text-[11px] font-extrabold shadow-sm ${
                        isFeatured
                          ? 'bg-[#f59e0b] text-[#0b2d5b]'
                          : 'bg-[#f59e0b] text-white'
                      }`}
                    >
                      {card.badge}
                    </span>
                  )}
                </div>

                <h4
                  className={`mt-5 text-center text-lg font-extrabold leading-snug ${
                    isFeatured ? 'text-white' : 'text-[#0b2d5b]'
                  }`}
                >
                  {card.title}
                </h4>

                <p
                  className={`mt-2.5 text-center text-xs leading-6 sm:text-[13px] ${
                    isFeatured ? 'text-blue-100' : 'text-slate-600'
                  }`}
                >
                  {card.body}
                </p>
              </div>

              <div
                className={`mt-5 flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-xs font-extrabold transition ${
                  isFeatured
                    ? 'bg-[#14b8a6] text-white shadow-md shadow-[#14b8a6]/25'
                    : 'border border-[#dcebef] bg-[#f1f8fa] text-[#0b2d5b] group-hover:border-[#14b8a6]/40 group-hover:bg-[#e8faf8]'
                }`}
              >
                {isFeatured ? (
                  <CheckCircle2 size={14} className="shrink-0 text-white" />
                ) : (
                  <CardFooterIcon id={card.id} />
                )}
                <span>{card.footer}</span>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
