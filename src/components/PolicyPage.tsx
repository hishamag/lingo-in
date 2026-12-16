import { useState, type ReactNode } from 'react';
import { ArrowLeft, ArrowRight, ShieldCheck, FileText, CheckCircle2 } from 'lucide-react';
import germanySkyline from '@/assets/images/germany_skyline_hero_1796409944653.jpg';

type Language = 'en' | 'fr' | 'de' | 'ar';

type PolicyPageProps = {
  language: Language;
  onExit: () => void;
  type: 'privacy' | 'terms';
};

const policyCopy: Record<Language, { privacyTitle: string; termsTitle: string; back: string; effective: string; privacyContent: ReactNode; termsContent: ReactNode }> = {
  en: {
    privacyTitle: 'Privacy Policy',
    termsTitle: 'Terms & Conditions',
    back: 'Back to website',
    effective: 'Effective date: December 2026',
    privacyContent: (
      <div className="space-y-6 text-sm leading-8 text-slate-700">
        <h2 className="text-xl font-extrabold text-[#0b2d5b]">1. Overview</h2>
        <p>
          At Lingoin Online German Academy, we respect your privacy and are committed to protecting your personal data. This Privacy Policy explains how we collect, use, and safeguard your information when you use our website, online courses, placement tests, and CV builder services.
        </p>
        <h2 className="text-xl font-extrabold text-[#0b2d5b]">2. Information We Collect</h2>
        <p>
          When you book a course, take our German placement test, or submit your CV for review, we may collect your name, email address, WhatsApp or phone number, current language level, and course preferences. We use this information solely to provide academic guidance, coordinate course enrollment, and communicate with you regarding your learning journey.
        </p>
        <h2 className="text-xl font-extrabold text-[#0b2d5b]">3. Data Security</h2>
        <p>
          We implement secure industry-standard encryption and database safeguards to protect your personal details against unauthorized access, alteration, or disclosure. We never sell, rent, or distribute your personal data to third-party commercial advertisers.
        </p>
        <h2 className="text-xl font-extrabold text-[#0b2d5b]">4. Contact Us</h2>
        <p>
          If you have any questions or requests regarding your personal data or privacy, please contact our academic team at info@lingo-in.com or via WhatsApp at +49 176 86192579.
        </p>
      </div>
    ),
    termsContent: (
      <div className="space-y-6 text-sm leading-8 text-slate-700">
        <h2 className="text-xl font-extrabold text-[#0b2d5b]">1. Acceptance of Terms</h2>
        <p>
          By accessing or using Lingoin Online German Academy services, including online German courses, interactive learning libraries, placement tests, and CV builder tools, you agree to be bound by these Terms & Conditions.
        </p>
        <h2 className="text-xl font-extrabold text-[#0b2d5b]">2. Courses & Enrollment</h2>
        <p>
          Our live online group courses are structured according to CEFR levels (A1 to C1) and taught by certified DaF/DaZ educators under the academic supervision of Prof. Mohammed Najimi. Course schedules, cohort starts, and package fees (such as 800 DH (80 €) per month or 600 DH (60 €) for module training) are detailed in our booking section.
        </p>
        <h2 className="text-xl font-extrabold text-[#0b2d5b]">3. Intellectual Property</h2>
        <p>
          All course materials, learning resources, videos, exercises, and website branding (including the Lingoin logo and layout) are the intellectual property of Lingoin Online German Academy. They are provided for personal educational use and may not be reproduced or redistributed without prior written consent.
        </p>
        <h2 className="text-xl font-extrabold text-[#0b2d5b]">4. Limitation of Liability</h2>
        <p>
          While we strive to provide the highest quality academic instruction and exam preparation, Lingoin does not guarantee specific individual exam scores, visa approvals, or official institutional admissions, as these depend on official examination bodies and regulatory authorities.
        </p>
      </div>
    ),
  },
  fr: {
    privacyTitle: 'Politique de confidentialité',
    termsTitle: 'Termes et conditions',
    back: 'Retour au site',
    effective: 'Date d’effet : Décembre 2026',
    privacyContent: (
      <div className="space-y-6 text-sm leading-8 text-slate-700">
        <h2 className="text-xl font-extrabold text-[#0b2d5b]">1. Introduction</h2>
        <p>
          Chez Lingoin Académie d’allemand en ligne, nous respectons votre vie privée et nous nous engageons à protéger vos données personnelles. Cette politique de confidentialité explique comment nous collectons, utilisons et protégeons vos informations lors de l’utilisation de notre site Web, de nos cours en ligne, de nos tests de positionnement et de notre créateur de CV.
        </p>
        <h2 className="text-xl font-extrabold text-[#0b2d5b]">2. Informations collectées</h2>
        <p>
          Lorsque vous réservez un cours, passez notre test de positionnement d’allemand ou soumettez votre CV pour révision, nous pouvons recueillir votre nom, votre adresse e-mail, votre numéro WhatsApp ou de téléphone, votre niveau actuel et vos préférences de cours. Nous utilisons ces informations uniquement pour vous fournir un accompagnement académique et coordonner vos inscriptions.
        </p>
        <h2 className="text-xl font-extrabold text-[#0b2d5b]">3. Sécurité des données</h2>
        <p>
          Nous mettons en œuvre des mesures de sécurité conformes aux normes de l’industrie pour protéger vos données personnelles contre tout accès, modification ou divulgation non autorisés. Nous ne vendons ni ne louons vos données à des tiers publicitaires.
        </p>
        <h2 className="text-xl font-extrabold text-[#0b2d5b]">4. Contact</h2>
        <p>
          Pour toute question relative à vos données personnelles, vous pouvez contacter notre équipe à l’adresse info@lingo-in.com ou via WhatsApp au +49 176 86192579.
        </p>
      </div>
    ),
    termsContent: (
      <div className="space-y-6 text-sm leading-8 text-slate-700">
        <h2 className="text-xl font-extrabold text-[#0b2d5b]">1. Acceptation des conditions</h2>
        <p>
          En accédant aux services de Lingoin Académie d’allemand en ligne, vous acceptez d’être lié par les présents Termes et Conditions.
        </p>
        <h2 className="text-xl font-extrabold text-[#0b2d5b]">2. Cours et inscriptions</h2>
        <p>
          Nos cours en ligne en direct sont structurés selon les niveaux du CECRL (A1 à C1) et dispensés par des enseignants certifiés DaF/DaZ sous la supervision académique du Prof. Mohammed Najimi. Les tarifs et modalités de paiement sont détaillés dans notre section de réservation.
        </p>
        <h2 className="text-xl font-extrabold text-[#0b2d5b]">3. Propriété intellectuelle</h2>
        <p>
          Tous les supports de cours, ressources pédagogiques, vidéos et éléments visuels de la marque Lingoin sont la propriété exclusive de l’académie et sont réservés à un usage personnel et éducatif.
        </p>
        <h2 className="text-xl font-extrabold text-[#0b2d5b]">4. Limitation de responsabilité</h2>
        <p>
          Lingoin s’engage à fournir un enseignement de la plus haute qualité mais ne peut garantir des résultats d’examen spécifiques ou l’obtention automatique de visas, ceux-ci relevant des autorités officielles.
        </p>
      </div>
    ),
  },
  de: {
    privacyTitle: 'Datenschutzerklärung',
    termsTitle: 'Allgemeine Geschäftsbedingungen',
    back: 'Zurück zur Startseite',
    effective: 'Gültig ab: Dezember 2026',
    privacyContent: (
      <div className="space-y-6 text-sm leading-8 text-slate-700">
        <h2 className="text-xl font-extrabold text-[#0b2d5b]">1. Datenschutz auf einen Blick</h2>
        <p>
          Bei der Lingoin Online-Deutschakademie nehmen wir den Schutz Ihrer persönlichen Daten sehr ernst. Diese Datenschutzerklärung klärt Sie über die Art, den Umfang und Zweck der Erhebung und Verwendung personenbezogener Daten auf unserer Website und bei unseren Online-Kursen auf.
        </p>
        <h2 className="text-xl font-extrabold text-[#0b2d5b]">2. Datenerfassung auf unserer Website</h2>
        <p>
          Wenn Sie einen Kurs buchen, unseren Einstufungstest absolvieren oder Ihren Lebenslauf zur Prüfung einreichen, erheben wir Ihren Namen, Ihre E-Mail-Adresse, Ihre Telefonnummer sowie Kurspräferenzen. Diese Daten werden ausschließlich zur Kurskoordination und akademischen Betreuung verwendet.
        </p>
        <h2 className="text-xl font-extrabold text-[#0b2d5b]">3. Datensicherheit</h2>
        <p>
          Unsere Website nutzt SSL-Verschlüsselung aus Sicherheitsgründen und zum Schutz der Übertragung vertraulicher Inhalte. Ihre Daten werden niemals an Werbetreibende Dritte verkauft.
        </p>
        <h2 className="text-xl font-extrabold text-[#0b2d5b]">4. Kontakt</h2>
        <p>
          Bei Fragen zum Datenschutz erreichen Sie uns per E-Mail unter info@lingo-in.com oder telefonisch bzw. per WhatsApp unter +49 176 86192579.
        </p>
      </div>
    ),
    termsContent: (
      <div className="space-y-6 text-sm leading-8 text-slate-700">
        <h2 className="text-xl font-extrabold text-[#0b2d5b]">1. Geltungsbereich</h2>
        <p>
          Diese Allgemeinen Geschäftsbedingungen gelten für alle Angebote und Dienstleistungen der Lingoin Online-Deutschakademie, einschließlich Live-Onlinekurse, Lernbibliotheken, Einstufungstests und CV-Generatoren.
        </p>
        <h2 className="text-xl font-extrabold text-[#0b2d5b]">2. Kursangebote und Buchung</h2>
        <p>
          Unsere Live-Gruppenkurse orientieren sich an den GER-Niveaustufen (A1 bis C1) und werden von qualifizierten DaF/DaZ-Lehrkräften unter akademischer Leitung von Prof. Mohammed Najimi durchgeführt. Die Paketpreise und Kursmodalitäten sind im Buchungsbereich transparent dargestellt.
        </p>
        <h2 className="text-xl font-extrabold text-[#0b2d5b]">3. Urheberrecht</h2>
        <p>
          Die durch die Seitenbetreiber erstellten Inhalte, Videos und Lehrmaterialien auf diesen Seiten unterliegen dem deutschen und internationalen Urheberrecht. Eine Vervielfältigung oder Verbreitung bedarf der schriftlichen Zustimmung.
        </p>
        <h2 className="text-xl font-extrabold text-[#0b2d5b]">4. Haftungsausschluss</h2>
        <p>
          Lingoin übernimmt keine Garantie für das Bestehen offizieller Prüfungen oder die Erteilung von Visa durch Behörden, da diese von individuellen Leistungen und offiziellen Institutionen abhängen.
        </p>
      </div>
    ),
  },
  ar: {
    privacyTitle: 'سياسة الخصوصية',
    termsTitle: 'الشروط والأحكام',
    back: 'العودة إلى الموقع',
    effective: 'تاريخ السريان: ديسمبر 2026',
    privacyContent: (
      <div className="space-y-6 text-sm leading-8 text-slate-700" dir="rtl">
        <h2 className="text-xl font-extrabold text-[#0b2d5b]">1. مقدمة عامة</h2>
        <p>
          في أكاديمية LingoIn للألمانية أونلاين، نحترم خصوصيتك ونلتزم بحماية بياناتك الشخصية. توضح سياسة الخصوصية هذه كيفية جمع واستخدام وحماية معلوماتك عند استخدام موقعنا الإلكتروني، ودوراتنا التدريبية، واختبارات تحديد المستوى، وأدوات إنشاء السيرة الذاتية.
        </p>
        <h2 className="text-xl font-extrabold text-[#0b2d5b]">2. البيانات التي نجمعها</h2>
        <p>
          عند حجز دورة تدريبية، أو إجراء اختبار تحديد المستوى، أو إرسال سيرتك الذاتية للمراجعة، قد نجمع اسمك، بريدك الإلكتروني، رقم هاتفك أو واتساب، ومستواك الحالي وتفضيلاتك التعليمية. نستخدم هذه البيانات حصرياً لتقديم التوجيه الأكاديمي وتنسيق التسجيل والتواصل معك بخصوص رحلتك التعليمية.
        </p>
        <h2 className="text-xl font-extrabold text-[#0b2d5b]">3. أمن البيانات</h2>
        <p>
          نطبق معايير التشفير وتقنيات حماية قاعدة البيانات المتقدمة لضمان أمان معلوماتك الشخصية ضد أي وصول أو تعديل غير مصرح به. نحن لا نبيع أو نشارك بياناتك مع أي جهات تجارية إعلانية خارجية.
        </p>
        <h2 className="text-xl font-extrabold text-[#0b2d5b]">4. تواصل معنا</h2>
        <p>
          إذا كانت لديك أي أسئلة بخصوص سياسة الخصوصية أو بياناتك الشخصية، يرجى التواصل معنا عبر البريد الإلكتروني info@lingo-in.com أو عبر واتساب على الرقم +49 176 86192579.
        </p>
      </div>
    ),
    termsContent: (
      <div className="space-y-6 text-sm leading-8 text-slate-700" dir="rtl">
        <h2 className="text-xl font-extrabold text-[#0b2d5b]">1. قبول الشروط</h2>
        <p>
          من خلال الوصول إلى خدمات أكاديمية LingoIn أونلاين أو استخدامها (بما في ذلك الدورات التدريبية، مكتبة التعلم، اختبارات تحديد المستوى، وأدوات السيرة الذاتية)، فإنك توافق على الالتزام بهذه الشروط والأحكام.
        </p>
        <h2 className="text-xl font-extrabold text-[#0b2d5b]">2. الدورات والتسجيل</h2>
        <p>
          دوراتنا الجماعية الحية منظمة وفق المستويات الأوروبية المشتركة للغات (من A1 إلى C1) ويقدمها مدرسون معتمدون في تدريس الألمانية كلغة أجنبية (DaF/DaZ) تحت الإشراف الأكاديمي للأستاذ محمد الناجِمي. تفاصيل الرسوم والباقات موضحة بدقة في قسم الحجز.
        </p>
        <h2 className="text-xl font-extrabold text-[#0b2d5b]">3. الملكية الفكرية</h2>
        <p>
          جميع المواد التعليمية والموارد والفيديوهات والعلامات التجارية الخاصة بـ LingoIn هي ملكية فكرية للأكاديمية ولا يُسمح بنسخها أو إعادة توزيعها دون إذن خطي مسبق.
        </p>
        <h2 className="text-xl font-extrabold text-[#0b2d5b]">4. حدود المسؤولية</h2>
        <p>
          بينما نبذل قصارى جهدنا لتوفير أعلى جودة أكاديمية وإعداد شامل للامتحانات، فإن LingoIn لا تضمن درجات محددة في الامتحانات الرسمية أو قبول التأشيرات، حيث يعتمد ذلك على الهيئات الرسمية والجهات المختصة.
        </p>
      </div>
    ),
  },
};

export function PolicyPage({ language, onExit, type }: PolicyPageProps) {
  const ui = policyCopy[language] || policyCopy.en;
  const isArabic = language === 'ar';

  return (
    <div dir={isArabic ? 'rtl' : 'ltr'} className="relative min-h-screen overflow-hidden bg-[#f7fbfc] text-[#0b2d5b]">
      <div className="theme-skyline-mask pointer-events-none fixed inset-x-0 bottom-0 z-0 h-[360px] opacity-[0.28]" aria-hidden="true">
        <img src={germanySkyline} alt="" className="h-full w-full object-cover object-bottom" />
        <div className="absolute inset-0 bg-gradient-to-t from-transparent via-[#f7fbfc]/15 to-[#f7fbfc]/90" />
      </div>

      <header className="relative z-20 border-b border-[#dcebef] bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-4xl items-center justify-between px-5 py-4 lg:px-8">
          <button type="button" onClick={onExit} className="flex items-center gap-3">
            <img src="/assets/aistudio/lingoin_logo_3d_e8849b28.png" alt="Lingoin" className="h-14 w-auto object-contain sm:h-16 lg:h-[4.25rem] transition-transform duration-200 hover:scale-[1.02] filter drop-shadow-[0_1px_2px_rgba(11,45,91,0.06)]" />
          </button>
          <button
            type="button"
            onClick={onExit}
            className="inline-flex items-center gap-2 text-sm font-bold text-slate-500 transition hover:text-[#0b2d5b]"
          >
            {isArabic ? <ArrowRight size={16} /> : <ArrowLeft size={16} />}
            <span>{ui.back}</span>
          </button>
        </div>
      </header>

      <main className="relative z-10 mx-auto max-w-4xl px-5 py-12 lg:py-16">
        <div className="rounded-[2.5rem] border border-[#dcebef] bg-white p-8 shadow-2xl shadow-[#0b2d5b]/10 sm:p-12">
          <div className="flex items-center gap-3">
            <span className="grid h-12 w-12 place-items-center rounded-2xl bg-[#14b8a6] text-white">
              {type === 'privacy' ? <ShieldCheck size={24} /> : <FileText size={24} />}
            </span>
            <div>
              <span className="text-xs font-extrabold uppercase tracking-widest text-[#14b8a6]">
                {language === 'ar'
                  ? 'Lingoin أكاديمية تعليم اللغة الألمانية عن بعد'
                  : language === 'fr'
                    ? 'Lingoin Académie d’allemand en ligne'
                    : language === 'de'
                      ? 'Lingoin Online-Deutschakademie'
                      : 'Lingoin Online German Academy'}
              </span>
              <h1 className="text-2xl font-extrabold sm:text-3xl">{type === 'privacy' ? ui.privacyTitle : ui.termsTitle}</h1>
            </div>
          </div>
          <p className="mt-2 text-xs font-bold text-slate-400">{ui.effective}</p>

          <div className="my-8 h-px w-full bg-[#dcebef]" />

          {type === 'privacy' ? ui.privacyContent : ui.termsContent}
        </div>
      </main>
    </div>
  );
}
