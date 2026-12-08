import osdLogo from '@/assets/images/partner_osd_logo_1796726181758.jpg';
import sbcLogo from '@/assets/images/partner_sbc_logo_1796726182030.jpg';
import ogsLogo from '@/assets/images/partner_ogs_logo_1796726184020.jpg';
import hestermannLogo from '@/assets/images/partner_hestermann_logo_1796726183868.jpg';

const partners = [
  {
    name: 'ÖSD Prüfungszentrum',
    src: osdLogo,
    hoverBorder: 'hover:border-[#bae6fd]',
    imgClass: 'max-h-24',
  },
  {
    name: 'SBC Strong Bridge Consulting',
    src: sbcLogo,
    hoverBorder: 'hover:border-[#cbd5e1]',
    imgClass: 'max-h-24',
  },
  {
    name: 'Goethe-Institut',
    src: '/images/partners/goethe_enhanced.png',
    hoverBorder: 'hover:border-[#bef264]',
    imgClass: 'max-h-24',
  },
  {
    name: 'OGS Ouakkar German Solutions',
    src: ogsLogo,
    hoverBorder: 'hover:border-[#fde68a]',
    imgClass: 'max-h-24',
  },
  {
    name: 'ALMANASSIK',
    src: '/images/partners/almanassik_exact.png',
    hoverBorder: 'hover:border-[#bfdbfe]',
    imgClass: 'max-h-28',
  },
  {
    name: 'Hestermann - Your Work In Our Hands',
    src: hestermannLogo,
    hoverBorder: 'hover:border-[#fde047]',
    imgClass: 'max-h-26',
  },
];

export function PartnerLogos() {
  return (
    <div
      dir="ltr"
      className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6"
    >
      {partners.map((partner) => (
        <div
          key={partner.name}
          className={`flex h-32 items-center justify-center rounded-2xl border border-[#e6eff2] bg-white p-3 shadow-[0_6px_20px_rgba(11,45,91,0.04)] transition duration-200 hover:-translate-y-0.5 hover:shadow-md ${partner.hoverBorder}`}
        >
          <img
            src={partner.src}
            alt={partner.name}
            referrerPolicy="no-referrer"
            className={`w-full object-contain ${partner.imgClass}`}
            loading="lazy"
          />
        </div>
      ))}
    </div>
  );
}
