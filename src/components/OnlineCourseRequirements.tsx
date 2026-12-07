import { useState } from 'react';
import card1Photo from '@/assets/images/online_course_card_1_clean.jpg';
import card2Photo from '@/assets/images/online_course_card_2.jpg';
import card3Photo from '@/assets/images/online_course_card_3_final.jpg';
import card4Photo from '@/assets/images/online_course_card_4.jpg';

type RequirementCard = {
  id: 'device' | 'internet' | 'focus' | 'notebook';
  badge?: string;
  title: string;
  body: string;
  footer: string;
};

const cardsData: Record<string, RequirementCard[]> = {
  de: [
    { id: 'device', badge: 'Technik', title: 'Computer oder Tablet', body: 'Großer Bildschirm mit Kamera und Mikrofon – ideal für Live-Unterricht und digitale Übungen.', footer: 'Bereit für Live-Kurs' },
    { id: 'internet', title: 'Gute Internetverbindung', body: 'Stabile Verbindung für flüssigen Ton, klares Bild und unterbrechungsfreie Gespräche.', footer: 'Stabil online' },
    { id: 'focus', badge: 'Fokus', title: 'Ruhiger Ort zum Lernen', body: 'Eine ungestörte Umgebung hilft dir, dich voll auf das Hören und Sprechen zu konzentrieren.', footer: 'Volle Konzentration' },
    { id: 'notebook', title: 'Notizbuch oder Heft', body: 'Zum Mitschreiben von Vokabeln, Grammatik und eigenen Sätzen – perfekt zum Wiederholen.', footer: 'Aktiv mitschreiben' },
  ],
  en: [
    { id: 'device', badge: 'Tech', title: 'Computer or Tablet', body: 'Large screen with camera and microphone – ideal for live lessons and digital exercises.', footer: 'Ready for live class' },
    { id: 'internet', title: 'Good Internet Connection', body: 'Stable connection for clear audio, crisp video, and uninterrupted conversations.', footer: 'Stable online' },
    { id: 'focus', badge: 'Focus', title: 'Quiet Study Space', body: 'An undisturbed environment helps you focus fully on listening and speaking.', footer: 'Full concentration' },
    { id: 'notebook', title: 'Notebook or Pad', body: 'For taking notes on vocabulary, grammar, and sentences – perfect for review.', footer: 'Active note-taking' },
  ],
  fr: [
    { id: 'device', badge: 'Technique', title: 'Ordinateur ou Tablette', body: 'Grand écran avec caméra et micro – idéal pour les cours en direct et exercices numériques.', footer: 'Prêt pour le cours' },
    { id: 'internet', title: 'Bonne connexion Internet', body: 'Connexion stable pour un son net, une image claire et des conversations fluides.', footer: 'En ligne stable' },
    { id: 'focus', badge: 'Focus', title: 'Endroit calme pour étudier', body: 'Un environnement sans perturbation vous aide à vous concentrer sur l’écoute et l’oral.', footer: 'Concentration totale' },
    { id: 'notebook', title: 'Cahier ou Bloc-notes', body: 'Pour noter vocabulaire, grammaire et phrases – parfait pour réviser.', footer: 'Prise de notes active' },
  ],
  ar: [
    { id: 'device', badge: 'تقنية', title: 'حاسوب أو جهاز لوحي', body: 'شاشة كبيرة مع كاميرا وميكروفون - مثالية للدروس المباشرة والتمارين الرقمية.', footer: 'جاهز للحصة المباشرة' },
    { id: 'internet', title: 'اتصال جيد بالإنترنت', body: 'اتصال مستقر لصوت واضح، صورة نقية ومحادثات دون انقطاع.', footer: 'أونلاين مستقر' },
    { id: 'focus', badge: 'تركيز', title: 'مكان هادئ للدراسة', body: 'بيئة هادئة تساعدك على التركيز الكامل في الاستماع والمحادثة.', footer: 'تركيز تام' },
    { id: 'notebook', title: 'دفتر ملاحظات', body: 'لتدوين المفردات والقواعد والجمل - مثالي للمراجعة.', footer: 'تدوين نشط' },
  ],
};

const headings: Record<string, { kicker: string; before: string; highlight: string; after: string; subtitle: string }> = {
  de: {
    kicker: 'Online-Deutschkurs',
    before: 'Was du für den ',
    highlight: 'Online-Deutschkurs',
    after: ' brauchst',
    subtitle: 'Kurz und kompakt: Die vier Grundlagen für deine erfolgreiche Teilnahme.',
  },
  en: {
    kicker: 'Online-German Course',
    before: 'What you need for the ',
    highlight: 'Online-German',
    after: ' Course',
    subtitle: 'Short and compact: The four essentials for your successful participation.',
  },
  fr: {
    kicker: 'Cours d’allemand en ligne',
    before: 'Ce dont vous avez besoin pour le ',
    highlight: 'cours d’allemand en ligne',
    after: '',
    subtitle: 'Bref et compact : Les quatre bases pour réussir votre participation.',
  },
  ar: {
    kicker: 'دورة الألمانية أونلاين',
    before: 'ما تحتاجه لـ ',
    highlight: 'دورة اللغة الألمانية عبر الإنترنت',
    after: '',
    subtitle: 'مختصر ومفيد: الأساسيات الأربعة لمشاركتك الناجحة.',
  },
};

const cardPhotos: Record<RequirementCard['id'], string> = {
  device: card1Photo,
  internet: card2Photo,
  focus: card3Photo,
  notebook: card4Photo,
};

export function OnlineCourseRequirements({ language }: { language: string }) {
  const [failedImages, setFailedImages] = useState<Partial<Record<RequirementCard['id'], boolean>>>({});
  const currentCards = cardsData[language] || cardsData.de;
  const heading = headings[language] || headings.de;

  return (
    <div data-reveal className="mx-auto max-w-7xl">
      <div className="mx-auto max-w-4xl text-center px-4">
        <span className="text-xs font-extrabold uppercase tracking-[0.08em] text-[#14b8a6]">{heading.kicker}</span>
        <div className="mt-3 overflow-x-auto pb-2">
          <h2 className="text-base sm:text-xl md:text-2xl lg:text-[2.25rem] font-extrabold tracking-tight text-[#0b2d5b] whitespace-nowrap inline-block">
            {heading.before}<span className="text-[#14b8a6]">{heading.highlight}</span>{heading.after}
          </h2>
        </div>
        <p className="mt-2 text-sm leading-7 text-slate-600 sm:text-base">
          {heading.subtitle}
        </p>
      </div>

      <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {currentCards.map((card, idx) => {
          const isFeatured = idx === 0;

          return (
            <article
              key={card.id}
              className={`group relative flex flex-col justify-between rounded-[2rem] border p-5 transition duration-300 hover:-translate-y-1 sm:p-6 ${
                isFeatured
                  ? 'border-[#0b2d5b] bg-[#0b2d5b] text-white shadow-2xl shadow-[#0b2d5b]/20'
                  : 'border-[#dcebef] bg-white text-[#0b2d5b] shadow-lg shadow-[#0b2d5b]/5 hover:border-[#14b8a6]'
              }`}
            >
              <div>
                <div className="relative overflow-hidden rounded-2xl bg-slate-100 aspect-[4/3]">
                  {!failedImages[card.id] ? (
                    <img
                      src={cardPhotos[card.id]}
                      alt={card.title}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      onError={() => setFailedImages((prev) => ({ ...prev, [card.id]: true }))}
                      className="h-full w-full object-cover object-center transition duration-500 group-hover:scale-105"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center bg-[#0b2d5b] text-white text-xs font-bold">
                      {card.title}
                    </div>
                  )}

                  {card.badge && (
                    <span
                      className={`absolute start-3.5 top-3.5 z-10 rounded-lg px-3 py-1 text-xs font-extrabold shadow-md ${
                        isFeatured
                          ? 'bg-[#fbbf24] text-[#0b2d5b]'
                          : 'bg-[#f59e0b] text-white'
                      }`}
                    >
                      {card.badge}
                    </span>
                  )}
                </div>

                <h3
                  className={`mt-6 text-center text-xl font-extrabold leading-snug ${
                    isFeatured ? 'text-white' : 'text-[#0b2d5b]'
                  }`}
                >
                  {card.title}
                </h3>

                <p
                  className={`mt-3 text-center text-xs leading-6 sm:text-[13px] ${
                    isFeatured ? 'text-blue-100' : 'text-slate-600'
                  }`}
                >
                  {card.body}
                </p>
              </div>

              <div
                className={`mt-7 flex items-center justify-center rounded-full px-5 py-3 text-xs font-extrabold transition ${
                  isFeatured
                    ? 'bg-[#14b8a6] text-white shadow-md shadow-[#14b8a6]/25 hover:bg-[#0d9e8f]'
                    : 'bg-[#f1f5f9] text-[#0b2d5b] group-hover:bg-[#e2e8f0]'
                }`}
              >
                <span>{card.footer}</span>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
