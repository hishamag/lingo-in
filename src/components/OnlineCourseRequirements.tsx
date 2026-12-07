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

const cardsData: RequirementCard[] = [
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
];

const cardPhotos: Record<RequirementCard['id'], string> = {
  device: card1Photo,
  internet: card2Photo,
  focus: card3Photo,
  notebook: card4Photo,
};

export function OnlineCourseRequirements({ language }: { language: string }) {
  const [failedImages, setFailedImages] = useState<Partial<Record<RequirementCard['id'], boolean>>>({});

  return (
    <div data-reveal className="mx-auto max-w-7xl">
      <div className="mx-auto max-w-3xl text-center">
        <span className="text-xs font-extrabold uppercase tracking-[0.08em] text-[#14b8a6]">Online-Deutschkurs</span>
        <h2 className="text-balance mt-3 text-3xl font-extrabold tracking-tight text-[#0b2d5b] sm:text-4xl lg:text-[2.5rem]">
          Was du für den <span className="text-[#14b8a6]">Online-Deutschkurs</span> brauchst
        </h2>
        <p className="mt-3 text-sm leading-7 text-slate-600 sm:text-base">
          Kurz und kompakt: Die vier Grundlagen für deine erfolgreiche Teilnahme.
        </p>
      </div>

      <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {cardsData.map((card, idx) => {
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
