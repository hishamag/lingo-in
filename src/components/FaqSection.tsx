import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

type FaqItem = {
  q: string;
  a: string;
};

type FaqSectionProps = {
  kicker: string;
  titleBefore: string;
  titleAccent: string;
  subtitle: string;
  items: FaqItem[];
  direction: 'ltr' | 'rtl';
};

export function FaqSection({ kicker, titleBefore, titleAccent, subtitle, items, direction }: FaqSectionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="relative z-10 py-16 lg:py-24">
      <div className="mx-auto max-w-4xl px-5 lg:px-8">
        <div data-reveal className="text-center">
          <span className="section-kicker">{kicker}</span>
          <h2 className="text-balance mt-3 text-3xl font-extrabold tracking-tight text-[#0b2d5b] sm:text-4xl lg:text-5xl">
            {titleBefore} <span className="text-[#14b8a6]">{titleAccent}</span>
          </h2>
          <div className="mx-auto mt-3 h-1.5 w-16 rounded-full bg-[#14b8a6]" />
          <p className="mx-auto mt-4 max-w-2xl text-base leading-8 text-slate-600 sm:text-lg">{subtitle}</p>
        </div>

        <div className="mt-12 space-y-4">
          {items.map((item, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={item.q}
                className="overflow-hidden rounded-2xl border border-[#dcebef] bg-white shadow-sm transition hover:border-[#14b8a6]/50"
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  className="flex w-full items-center justify-between gap-4 p-6 text-start font-extrabold text-[#0b2d5b] transition hover:text-[#0d8e83]"
                  aria-expanded={isOpen}
                >
                  <span className="text-base sm:text-lg">{item.q}</span>
                  <span
                    className={`grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[#f7fbfc] text-[#0b2d5b] transition-transform duration-300 ${
                      isOpen ? 'rotate-180 bg-[#14b8a6] text-white' : ''
                    }`}
                  >
                    <ChevronDown size={18} />
                  </span>
                </button>
                {isOpen && (
                  <div className="border-t border-[#f1f5f8] px-6 pb-6 pt-4 text-sm leading-8 text-slate-600 sm:text-base">
                    {item.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
