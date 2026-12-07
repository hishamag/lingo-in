import { useState } from 'react';
import { CheckCircle2, Headphones, Laptop, PenTool, Wifi } from 'lucide-react';
import devicesPhoto from '@/assets/images/online_course_card_1_clean.jpg';
import internetPhoto from '@/assets/images/online_course_card_2.jpg';
import quietDeskPhoto from '@/assets/images/online_course_card_3_final.jpg';
import notebookPhoto from '@/assets/images/online_course_card_4.jpg';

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

const cardPhotos: Record<RequirementCard['id'], string> = {
  device: devicesPhoto,
  internet: internetPhoto,
  focus: quietDeskPhoto,
  notebook: notebookPhoto,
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

function CardFallbackIcon({ id }: { id: RequirementCard['id'] }) {
  if (id === 'device') return <Laptop size={34} className="text-[#8ff4e8]" />;
  if (id === 'internet') return <Wifi size={34} className="text-[#0d8e83]" />;
  if (id === 'focus') return <Headphones size={34} className="text-[#d97706]" />;
  return <PenTool size={34} className="text-[#0d8e83]" />;
}

function CardPhoto({
  id,
  alt,
  failed,
  onFail,
}: {
  id: RequirementCard['id'];
  alt: string;
  failed: boolean;
  onFail: () => void;
}) {
  const isFeatured = id === 'device';
  const isLifestyle = id === 'focus';
  const containerClass = isFeatured
    ? 'bg-[#0e2b52] ring-1 ring-white/15'
    : id === 'notebook'
      ? 'border border-[#14b8a6]/25 bg-white'
      : isLifestyle
        ? 'border border-[#dcebef] bg-[#f7fbfc]'
        : 'border border-[#dcebef] bg-white';

  return (
    <div className={`relative aspect-[4/3] w-full overflow-hidden rounded-2xl ${containerClass}`}>
      {!failed ? (
        <img
          src={cardPhotos[id]}
          alt={alt}
          loading="lazy"
          referrerPolicy="no-referrer"
          onError={onFail}
          className={`h-full w-full transition duration-500 ease-out group-hover:scale-105 ${
            isLifestyle ? 'object-cover object-center' : 'object-contain object-center p-1'
          }`}
        />
      ) : (
        <div
          className={`flex h-full w-full items-center justify-center ${
            isFeatured
              ? 'bg-gradient-to-br from-[#071f3f] to-[#0f386d]'
              : 'bg-gradient-to-br from-[#f7fbfc] to-[#e8faf8]'
          }`}
        >
          <CardFallbackIcon id={id} />
        </div>
      )}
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
  const [failedImages, setFailedImages] = useState<Partial<Record<RequirementCard['id'], boolean>>>({});

  return (
    <div data-reveal>
      <div className="mx-auto max-w-2xl text-center">
        <span className="section-kicker">{locale.kicker}</span>
        <h2 className="text-balance mt-3 text-3xl font-extrabold tracking-tight text-[#0b2d5b] sm:text-4xl">
          {locale.titleBefore} <span className="text-[#14b8a6]">{locale.titleAccent}</span>
          {locale.titleAfter ? ` ${locale.titleAfter}` : ''}
        </h2>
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
                  <CardPhoto
                    id={card.id}
                    alt={card.title}
                    failed={Boolean(failedImages[card.id])}
                    onFail={() => setFailedImages((prev) => ({ ...prev, [card.id]: true }))}
                  />
                  {card.badge && (
                    <span
                      className={`absolute start-3 top-3 z-10 rounded-lg px-2.5 py-1 text-[11px] font-extrabold shadow-sm ${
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
