import osdLogo from '@/assets/images/partner_osd_logo_1796726181758.jpg';
import sbcLogo from '@/assets/images/partner_sbc_logo_1796726182030.jpg';
import ogsLogo from '@/assets/images/partner_ogs_logo_1796726184020.jpg';
import hestermannLogo from '@/assets/images/partner_hestermann_logo_cropped.png';

const partners = [
  {
    name: 'ÖSD Prüfungszentrum',
    src: osdLogo,
    cardClass: 'border-[#e6eff2] bg-white p-3 hover:border-[#bae6fd]',
    imgClass: 'max-h-full w-full',
  },
  {
    name: 'SBC Strong Bridge Consulting',
    src: sbcLogo,
    cardClass: 'border-[#e6eff2] bg-white p-3 hover:border-[#cbd5e1]',
    imgClass: 'max-h-full w-full',
  },
  {
    name: 'OGS Ouakkar German Solutions',
    src: ogsLogo,
    cardClass: 'border-[#e6eff2] bg-white p-3 hover:border-[#fde68a]',
    imgClass: 'max-h-full w-full',
  },
  {
    name: 'ALMANASSIK',
    src: '/images/partners/almanassik_exact.png',
    cardClass: 'border-[#e6eff2] bg-white p-2 hover:border-[#bfdbfe]',
    imgClass: 'max-h-full w-full',
  },
  {
    name: 'Hestermann - Your Work In Our Hands',
    src: hestermannLogo,
    cardClass: 'border-[#e5bd0f] bg-[#f1c711] p-1.5 hover:border-[#ca9e06]',
    imgClass: 'h-full w-full',
  },
];

export function PartnerLogos() {
  return (
    <div
      dir="ltr"
      className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5"
    >
      {partners.map((partner) => (
        <div
          key={partner.name}
          className={`flex h-36 items-center justify-center overflow-hidden rounded-2xl border shadow-[0_6px_20px_rgba(11,45,91,0.04)] transition duration-200 hover:-translate-y-0.5 hover:shadow-md ${partner.cardClass}`}
        >
          <img
            src={partner.src}
            alt={partner.name}
            referrerPolicy="no-referrer"
            className={`object-contain ${partner.imgClass}`}
            loading="lazy"
          />
        </div>
      ))}
    </div>
  );
}
