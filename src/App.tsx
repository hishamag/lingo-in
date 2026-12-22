import { useEffect, useLayoutEffect, useRef, useState, type FormEvent, type MouseEvent } from 'react';
import { createPortal } from 'react-dom';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  ArrowUpLeft,
  ArrowUpRight,
  Award,
  BookOpen,
  BriefcaseBusiness,
  Facebook,
  FileText,
  CalendarDays,
  Check,
  CheckCircle2,
  Clapperboard,
  Globe2,
  GraduationCap,
  Headphones,
  Instagram,
  Mail,
  Menu,
  MapPin,
  MessageCircle,
  Phone,
  Play,
  Puzzle,
  Search,
  Target,
  Users,
  X,
} from 'lucide-react';
import { supabase } from '@/lib/supabase';
import { GermanPlacementTest } from '@/components/GermanPlacementTest';
import { GermanPathway } from '@/components/GermanPathway';
import { CvBuilder } from '@/components/CvBuilder';
import { GermanLevelCards } from '@/components/GermanLevelCards';
import { OnlineCourseRequirements } from '@/components/OnlineCourseRequirements';
import { PartnerLogos } from '@/components/PartnerLogos';
import { PolicyPage } from '@/components/PolicyPage';
import { FaqSection } from '@/components/FaqSection';
import { HumanVerification } from '@/components/HumanVerification';
import heroBg from '@/assets/images/hero_teacher_adults_all_updated_1796935667718.jpg';
import germanySkyline from '@/assets/images/germany_skyline_hero_1796409944653.jpg';
import libraryVideosImg from '@/assets/images/library_videos_hijab_young_adult_1796934703324.jpg';
import libraryReadingImg from '@/assets/images/library_reading_comprehension_1796855782882.jpg';
import libraryExercisesImg from '@/assets/images/library_german_exercises_1796855797646.jpg';

type Language = 'en' | 'fr' | 'de' | 'ar';
type IconType = typeof Globe2;

type Course = {
  level: string;
  title: string;
  description: string;
  icon: IconType;
  accent: string;
  tag: string;
};

type LibraryResource = {
  level: 'A1' | 'A2' | 'B1' | 'B2' | 'C1' | 'A1–C1';
  title: string;
  subtitle: string;
  url: string;
};

type Article = {
  category: string;
  title: string;
  read: string;
  color: string;
  resources: LibraryResource[];
};

type BookingCopy = {
  kicker: string;
  title: string;
  subtitle: string;
  selected: string;
  schedule: string;
  priceLabel: string;
  packages: { name: string; subtitle?: string; price?: string; duration?: string; badge?: string }[];
  cohort: string;
  fullName: string;
  phone: string;
  language: string;
  courseOptions: { value: string; label: string }[];
  level: string;
  time: string;
  email: string;
  notes: string;
  notePlaceholder: string;
  submit: string;
  or: string;
  whatsapp: string;
  success: string;
  error: string;
  missing: string;
  humanVerifyMissing: string;
  feedback: {
    successTitle: string;
    successBody: string;
    successCourseLabel: string;
    successClose: string;
    errorTitle: string;
    errorBody: string;
    errorRetry: string;
    errorWhatsapp: string;
    warningTitle: string;
  };
  levels: string[];
  times: string[];
};

type AboutCopy = {
  kicker: string;
  titleBefore: string;
  titleAccent: string;
  subtitle: string;
};

type ProofCopy = {
  kicker: string;
  titleBefore: string;
  titleAccent: string;
  body: string;
  benefits: { title: string; body: string }[];
  pathwaysTitle: string;
  pathwaysAccent: string;
  pathways: { title: string; body: string; icon: IconType }[];
};

type Copy = {
  direction: 'ltr' | 'rtl';
  nav: { programs: string; about: string; method: string; packages: string; services: string; guides: string; contact: string; start: string; menu: string; tagline: string };
  hero: { eyebrow: string; titleBefore: string; titleAccent: string; titleAfter: string; description: string; programs: string; method: string; years: string; learners: string; rating: string; journey: string; month: string; confidence: string; practice: string; progress: string; speaking: string; active: string; vocabulary: string; words: string; fluency: string; level: string; community: string; everyDay: string; cardLive: string; cardOnline: string; groupClass: string; liveSession: string; nextClass: string; sessionTopic: string; studentsJoined: string; joinNow: string; cardFormat: string };
  programs: { kicker: string; title: string; accent: string; all: string; explore: string; pathwayTitle: string; pathwaySubtitle: string; testTitle: string; testSubtitle: string; cvTitle: string; cvSubtitle: string; courses: Course[] };
  method: { kicker: string; titleBefore: string; titleAccent: string; titleAfter: string; description: string; items: { title: string; body: string }[]; practical: string; confidence: string };
  articles: { kicker: string; titleBefore: string; titleAccent: string; all: string; read: string; openResource: string; watchHere: string; readHere: string; backToList: string; openOriginal: string; closeLabel: string; placementCta: string; placementDesc: string; items: Article[] };
  certificate: { kicker: string; titleBefore: string; titleAccent: string; body: string; certTitle: string; certSubtitle: string; certPresented: string; certStudent: string; certLevel: string; certDate: string; certSign: string; certSignTitle: string; certId: string; features: { title: string; body: string }[]; noteTitle: string; noteBody: string; cta: string };
  verify: { kicker: string; title: string; subtitle: string; placeholder: string; button: string; searching: string; validTitle: string; validBadge: string; revokedTitle: string; revokedBody: string; notFoundTitle: string; notFoundBody: string; studentLabel: string; languageLabel: string; levelLabel: string; courseLabel: string; dateLabel: string; idLabel: string; tryAnother: string; hint: string };
  about: AboutCopy;
  teacherProfile: {
    title: string;
    subtitle: string;
    paragraphs: string[][];
    quote: string;
    signature: string;
    photoName: string;
    photoRole: string;
    stats: { value: string; label: string }[];
  };
  booking: BookingCopy;
  proof: ProofCopy;
  serviceDetails: { sectionKicker: string; sectionTitleBefore: string; sectionTitleAccent: string; sectionSubtitle: string; teachingKicker: string; teachingTitle: string; teachingItems: string[]; consultingKicker: string; consultingTitle: string; consultingItems: string[] };
  visionMission: { kicker: string; title: string; items: string[] };
  partners: { kicker: string; title: string; subtitle: string; alt: string };
  packages: { kicker: string; title: string; accent: string; subtitle: string; perStudent: string; popular: string; cta: string; items: { name: string; subtitle?: string; price?: string; duration?: string; badge?: string; features: string[] }[] };
  faq: { kicker: string; titleBefore: string; titleAccent: string; subtitle: string; items: { q: string; a: string }[] };
  contact: { kicker: string; titleBefore: string; titleAccent: string; description: string; name: string; email: string; phone: string; language: string; message: string; languageOptions: Record<Language, string>; placeholder: string; button: string; join: string; whatsapp: string; success: string; error: string; required: string };
  footer: { description: string; quick: string; programs: string; contact: string; nav: string[]; courseNames: string[]; email: string; locations: string[]; phones: string[]; copyright: string; developedBy: string; privacy: string; terms: string };
};

const languageLabels: Record<Language, string> = { en: 'EN', fr: 'FR', de: 'DE', ar: 'عربي' };
const languageNames: Record<Language, string> = { en: 'English', fr: 'Français', de: 'Deutsch', ar: 'العربية' };
const packageKeys = ['essential', 'small_group', 'intensive', 'exam_pro', 'integration'] as const;
type PackageKey = (typeof packageKeys)[number];

const packageToCourseValue: Record<PackageKey, string> = {
  essential: 'deutschkurs_a1_b1',
  small_group: 'deutschkurs_b1_b2',
  intensive: 'b1_b2_pruefungsvorbereitung',
  exam_pro: 'modul_training',
  integration: 'ankommen_in_deutschland',
};

const courseValueToPackage: Record<string, PackageKey> = {
  deutschkurs_a1_b1: 'essential',
  deutschkurs_b1_b2: 'small_group',
  b1_b2_pruefungsvorbereitung: 'intensive',
  modul_training: 'exam_pro',
  ankommen_in_deutschland: 'integration',
};

const germanOnlineCopy: Record<
  Language,
  {
    kicker: string;
    title: string;
    lead: string;
    liveLessons: string;
    cities: string;
    closing: string;
    cta: string;
  }
> = {
  en: {
    kicker: 'Online · Live · Interactive',
    title: 'Learn German. Anywhere in Morocco.',
    lead: 'Learn German for A1, A2, B1, B2, C1, B2 Pflege – flexibly, from anywhere, and right from the comfort of your home!',
    liveLessons: 'Interactive live lessons in small groups with a highly qualified, experienced teacher.',
    cities: 'Whether in Casablanca, Tangier, Marrakech, Meknès, Rabat, Oujda, Agadir… or any other city.',
    closing: 'With Lingoin, your German course is just one click away.',
    cta: 'Join a German group',
  },
  fr: {
    kicker: 'En ligne · En direct · Interactif',
    title: 'Apprendre l’allemand. Partout au Maroc.',
    lead: 'Apprenez l’allemand pour les niveaux A1, A2, B1, B2, C1, B2 Pflege – de manière flexible, sans contrainte de lieu et confortablement depuis chez vous !',
    liveLessons: 'Cours interactifs en direct en petits groupes avec un enseignant hautement qualifié et expérimenté.',
    cities: 'Que vous soyez à Casablanca, Tanger, Marrakech, Meknès, Rabat, Oujda, Agadir… ou dans une autre ville.',
    closing: 'Avec Lingoin, votre cours d’allemand est à portée de clic.',
    cta: 'Rejoindre un groupe d’allemand',
  },
  de: {
    kicker: 'Online · Live · Interaktiv',
    title: 'Deutsch lernen. Überall in Marokko.',
    lead: 'Lerne Deutsch für A1, A2, B1, B2, C1, B2 Pflege – flexibel, ortsunabhängig und ganz bequem von deinem Zuhause aus!',
    liveLessons: 'Interaktive Live-Unterrichtsstunden in kleinen Gruppen mit einem hochqualifizierten, erfahrenen Lehrer.',
    cities: 'Egal, ob in Casablanca, Tanger, Marrakesch, Meknès, Rabat, Oujda, Agadir… oder einer anderen Stadt.',
    closing: 'Mit Lingoin ist dein Deutschkurs nur einen Klick entfernt.',
    cta: 'Deutschkurs wählen',
  },
  ar: {
    kicker: 'أونلاين · مباشر · تفاعلي',
    title: 'تعلّم الألمانية. من كل مكان بالمغرب.',
    lead: 'تعلّم الألمانية للمستويات A1, A2, B1, B2, C1, B2 Pflege – بمرونة تامة، دون التقيد بالمكان وبكل راحة من منزلك!',
    liveLessons: 'حصص مباشرة تفاعلية في مجموعات صغيرة مع أستاذ مؤهل تأهيلاً عالياً وذو خبرة واسعة.',
    cities: 'سواء كنت في الدار البيضاء، طنجة، مراكش، مكناس، الرباط، وجدة، أكادير… أو في أي مدينة أخرى.',
    closing: 'مع Lingoin، درسك في اللغة الألمانية على بُعد نقرة واحدة فقط.',
    cta: 'انضم إلى مجموعة ألمانية',
  },
};

const copies: Record<Language, Copy> = {
  en: {
    direction: 'ltr',
    nav: { programs: 'German courses', about: 'Exams', method: 'Library', packages: 'About', services: 'Services', guides: 'Packages', contact: 'Contact', start: 'Start learning', menu: 'Open menu', tagline: 'Online German Academy' },
    hero: { eyebrow: 'Online German Academy · A1, A2, B1, B2, C1, B2 Pflege', titleBefore: 'Learn the languages.', titleAccent: 'Change your life.', titleAfter: '', description: 'At LingoIn, we give you the tools and confidence to speak German, learn successfully, and shape your future with confidence.', programs: 'Explore courses', method: 'Our Vision & Mission', years: 'years of experience', learners: 'successful learners', rating: 'learner satisfaction', journey: 'Your learning journey', month: 'This month', confidence: 'Speak with confidence', practice: 'Practical communication program', progress: 'Your progress this week', speaking: 'Speaking', active: 'Active session', vocabulary: 'Vocabulary', words: '24 words', fluency: 'Fluency', level: 'Level B2', community: 'Lingoin community', everyDay: 'We learn together every day', cardLive: 'LIVE', cardOnline: 'Online German Course', groupClass: 'Group · 10–16', liveSession: 'Live session', nextClass: 'Next class', sessionTopic: 'Speaking · Daily life in Germany', studentsJoined: '5 learners joined', joinNow: 'Join class', cardFormat: 'Course format' },
    programs: { kicker: 'Choose your path', title: 'Courses designed', accent: 'for your goals', all: 'View all courses', explore: 'Explore Courses', pathwayTitle: 'German Pathway', pathwaySubtitle: 'From zero German to your future in Germany', testTitle: 'German Placement Test', testSubtitle: 'Check your level · A1–C1', cvTitle: 'German CV Builder (Free)', cvSubtitle: 'Ausbildung & Career (DIN 5008)', courses: [{ level: 'Deutsch · A1, A2, B1, B2, C1, B2 Pflege', title: 'German', description: 'From level A1 to C1, with preparation for ÖSD and Goethe exams, as well as support and guidance for work, study, and vocational training (Ausbildung) in Germany.', icon: Globe2, accent: 'amber', tag: 'Germany pathway' }] },
    method: { kicker: 'Why Lingoin?', titleBefore: 'We learn language as', titleAccent: 'we use it', titleAfter: 'in real life.', description: 'At Lingoin, quality, competence, and your individual learning success are at the center of everything we do. We build not only grammar knowledge but, above all, the ability to use a language confidently and with self-assurance in everyday life, studies, and work. With us, you learn not only from a teacher with many years of experience, but from an educator who understands language, didactics, and the individual needs of every learner.', items: [{ title: 'Practice from day one', body: 'Speak, listen, and interact in every class.' }, { title: 'Certified teachers', body: 'Real experience and guidance close to you.' }, { title: 'A clear path', body: 'From your current level to your next goal.' }, { title: 'Learning that fits', body: 'Online from anywhere – interactive group sessions with a real classroom feel.' }], practical: 'Practical learning', confidence: 'Real confidence' },
    articles: {
      kicker: 'From the Lingoin library',
      titleBefore: 'Ideas to help you',
      titleAccent: 'move forward',
      all: 'All library resources',
      read: 'Read guide',
      openResource: 'Open site',
      watchHere: 'Play here',
      readHere: 'Open here',
      backToList: 'Back to list',
      openOriginal: 'Open in browser',
      closeLabel: 'Close',
      placementCta: 'German Placement Test (A1–C1)',
      placementDesc: 'Check your current German level interactively in a few minutes.',
      items: [
        {
          category: 'Videos & Series',
          title: 'Hear and watch German.',
          read: 'Media library',
          color: 'navy',
          resources: [
            { level: 'A1', title: 'German Video Course · Level A1', subtitle: 'Beginner dialogues and clear everyday listening practice on YouTube.', url: 'https://www.youtube.com/watch?v=4-eDoThe6qo' },
            { level: 'A2', title: 'German Video Course · Level A2', subtitle: 'Elementary conversations and practical situations on YouTube.', url: 'https://www.youtube.com/watch?v=Lg5P2w_Ro1c' },
            { level: 'B1', title: 'German Video Series · Level B1', subtitle: 'Intermediate spoken German to build natural fluency on YouTube.', url: 'https://www.youtube.com/watch?v=LkufozluseI' },
          ],
        },
        {
          category: 'Reading & Comprehension',
          title: 'Read, understand, and expand your vocabulary.',
          read: 'Reading drills',
          color: 'teal',
          resources: [
            { level: 'A1', title: 'Fabulang · Level A1', subtitle: 'Graded German stories with interactive vocabulary support.', url: 'https://www.fabulang.com/fr/de/a1' },
            { level: 'A1', title: 'Lerne Deutsch mit Dani · Level A1', subtitle: 'Short, clear German reading texts for beginners.', url: 'https://www.lernedeutschmitdani.de/lernmaterial/texte/a1/' },
            { level: 'A1', title: 'Einfach Deutsch Lernen · Levels A1–A2', subtitle: 'Easy German texts and stories for foundational reading.', url: 'https://www.einfachdeutschlernen.com/niveau-a1-a2' },
            { level: 'A2', title: 'Fabulang · Level A2', subtitle: 'Elementary German reading passages with word explanations.', url: 'https://www.fabulang.com/fr/de/a2' },
            { level: 'A2', title: 'Lerne Deutsch mit Dani · Level A2', subtitle: 'Level A2 reading comprehension texts with practical topics.', url: 'https://www.lernedeutschmitdani.de/lernmaterial/texte/a2/' },
            { level: 'A2', title: 'Einfach Deutsch Lernen · Stories A2–B1', subtitle: 'Engaging German stories bridging elementary to intermediate level.', url: 'https://www.einfachdeutschlernen.com/geschichten-a2-b1' },
            { level: 'B1', title: 'Fabulang · Level B1', subtitle: 'Intermediate German reading stories to strengthen comprehension.', url: 'https://www.fabulang.com/fr/de/b1' },
          ],
        },
        {
          category: 'Exercises & Learning Tools',
          title: 'Consolidate knowledge and practice actively.',
          read: 'Practice tools',
          color: 'cyan',
          resources: [
            { level: 'A1', title: 'Schubert Verlag · A1 Online Exercises', subtitle: 'Interactive grammar, vocabulary, and comprehension drills for A1.', url: 'https://www.schubert-verlag.de/aufgaben/uebungen_a1/a1_uebungen_index.htm' },
            { level: 'A2', title: 'Schubert Verlag · A2 Online Exercises', subtitle: 'Interactive grammar, vocabulary, and comprehension drills for A2.', url: 'https://www.schubert-verlag.de/aufgaben/uebungen_a2/a2_uebungen_index.htm' },
            { level: 'B1', title: 'Schubert Verlag · B1 Online Exercises', subtitle: 'Interactive grammar, vocabulary, and comprehension drills for B1.', url: 'https://www.schubert-verlag.de/aufgaben/uebungen_b1/b1_uebungen_index.htm' },
            { level: 'B2', title: 'Schubert Verlag · B2 Online Exercises', subtitle: 'Interactive grammar, vocabulary, and comprehension drills for B2.', url: 'https://www.schubert-verlag.de/aufgaben/uebungen_b2/b2_uebungen_index.htm' },
            { level: 'C1', title: 'Schubert Verlag · C1 Online Exercises', subtitle: 'Interactive grammar, vocabulary, and comprehension drills for C1.', url: 'https://www.schubert-verlag.de/aufgaben/uebungen_c1/c1_uebungen_index.htm' },
            { level: 'A1–C1', title: 'DeutschAkademie · Online Exercises by Level', subtitle: 'Free grammar trainer and interactive exercises sorted from A1 to C1.', url: 'https://www.deutschakademie.de/online-deutschkurs/nach-level/' },
          ],
        },
      ],
    },
    certificate: { kicker: 'Completion & level certification', titleBefore: 'Your progress,', titleAccent: 'officially recognized', body: 'Every completed level earns a Lingoin Certificate of Completion — a tangible proof of your achievement that you can share with employers, universities, and embassies.', certTitle: 'Certificate of Completion', certSubtitle: 'Lingoin Language Center', certPresented: 'This certificate is proudly presented to', certStudent: '[ Student Name ]', certLevel: 'German · Level B1', certDate: 'Issued 15 March 2026', certSign: 'Mohammed Najimi', certSignTitle: 'Academic Director', certId: 'Certificate ID: LIN-2026-B1-00482', features: [{ title: 'Level-aligned certification', body: 'Each certificate maps to CEFR levels (A1, A2, B1, B2, C1), recognized by employers and institutions.' }, { title: 'Verifiable & shareable', body: 'Every certificate has a unique ID for verification. Share it on LinkedIn or with employers.' }, { title: 'Exam-ready preparation', body: 'Our courses prepare you for official German exams like Goethe-Zertifikat, ÖSD, and TestDaF.' }], noteTitle: 'From certificate to opportunity', noteBody: 'Your Lingoin certificate is more than paper — it is proof that you are ready for the next step: an Ausbildung in Germany, university admission, or a new job.', cta: 'Start your certification path' },
    verify: { kicker: 'Certificate verification', title: 'Verify a certificate', subtitle: 'Enter a certificate ID to confirm its authenticity. Employers, universities, and embassies can verify any Lingoin certificate instantly.', placeholder: 'e.g. LIN-2026-B1-00482', button: 'Verify', searching: 'Searching...', validTitle: 'Certificate verified', validBadge: 'Valid', revokedTitle: 'Certificate revoked', revokedBody: 'This certificate is no longer valid. Please contact us for more information.', notFoundTitle: 'Certificate not found', notFoundBody: 'No certificate matches this ID. Check the ID and try again, or contact us if you believe this is an error.', studentLabel: 'Student', languageLabel: 'Language', levelLabel: 'Level', courseLabel: 'Course', dateLabel: 'Issue date', idLabel: 'Certificate ID', tryAnother: 'Verify another', hint: 'Try: LIN-2026-B1-00482' },
    about: { kicker: 'Online German Academy', titleBefore: 'About', titleAccent: 'Us', subtitle: 'Academic leadership, certified DaF/DaZ expertise, and 15+ years of teaching German in Germany and abroad.' },
    teacherProfile: {
      title: 'Lingoin Under the Supervision of Prof. Mohammed Najimi',
      subtitle: 'Academic & Professional Qualifications and Experience',
      paragraphs: [
        ['Specialized German language teacher for all levels, with over 15 years of experience.'],
        [
          'Certified German teacher by the German Federal Office for Migration and Refugees (BAMF) and former teacher at the Ministry of Education in North Rhine-Westphalia (Nordrhein-Westfalen).',
        ],
        [
          'Graduate of Bielefeld University (Universität Bielefeld), Germany and holder of a Master’s degree in German as a Foreign and Second Language (M.A. DaF/DaZ).',
        ],
      ],
      quote: '“I put this academic and practical experience to work to help students master the German language and achieve their academic and professional goals with confidence.”',
      signature: 'Prof. Mohammed Najimi — Founder & Academic Director',
      photoName: 'Mohammed Najimi',
      photoRole: 'DaF/DaZ Lecturer · Universität Bielefeld',
      stats: [
        { value: '15+', label: 'Years exp.' },
        { value: 'NRW', label: 'Former teacher' },
        { value: 'M.A.', label: 'DaF · Bielefeld' },
      ],
    },
    booking: { kicker: 'Welcome to Lingoin', title: 'Start now and choose your online German course', subtitle: 'Our courses', selected: 'Our courses', schedule: 'Monday to Friday: 2 hours', priceLabel: 'Price per student (Group course)', packages: [{ name: 'German course from A1 to B1', price: '800 DH (80 €)', duration: 'Month', badge: 'Popular' }, { name: 'German course B2', price: '800 DH (80 €)', duration: 'Month', badge: 'Recommended' }, { name: 'B2 Nursing Online Course (B2 Pflege)', price: '800 DH (80 €)', duration: 'Month' }, { name: 'Exam Training ÖSD-B1 or -B2', price: '800 DH (80 €)', duration: 'Month' }, { name: 'Arriving in Germany', subtitle: 'Settling In & Integration – Online Course' }], cohort: 'Groups start once at least 5 compatible students confirm enrollment.', fullName: 'Full name', phone: 'Phone number (WhatsApp)', language: 'German course', courseOptions: [{ value: 'deutschkurs_a1_b1', label: 'German course from A1 to B1' }, { value: 'deutschkurs_b1_b2', label: 'German course B2' }, { value: 'b1_b2_pruefungsvorbereitung', label: 'B2 Nursing Online Course (B2 Pflege)' }, { value: 'modul_training', label: 'Exam Training ÖSD-B1 or -B2' }, { value: 'ankommen_in_deutschland', label: 'Arriving in Germany – Settling In & Integration (Online Course)' }], level: 'Your current level', time: 'Preferred class time', email: 'Email address', notes: 'Notes or goals (optional)', notePlaceholder: 'e.g. I want to prepare for the Goethe B1 exam or vocational training in Germany', submit: 'Book my course', or: 'OR', whatsapp: 'Book directly via WhatsApp', success: 'Your request is saved. We will contact you soon.', error: 'We could not save your request. Please try again or use WhatsApp.', missing: 'Please complete your name, phone, email, German course, level, and preferred class time.', humanVerifyMissing: 'Please complete the "Verify you are human" check before submitting.', feedback: { successTitle: 'Booking Request Confirmed', successBody: 'Your request has been sent successfully. Our academic team will review your details and contact you soon via WhatsApp or email.', successCourseLabel: 'Selected course', successClose: 'Done', errorTitle: 'Submission Could Not Be Completed', errorBody: 'We could not send your booking request right now. Please try again or contact us directly via WhatsApp to reserve your spot.', errorRetry: 'Try Again', errorWhatsapp: 'Book via WhatsApp', warningTitle: 'Please check the form' }, levels: ['Select...', 'Beginner', 'A1 Level', 'A2 Level', 'B1 Level', 'B2 Level'], times: ['Select...', '09:30 – 11:30', '14:30 – 16:30', '17:30 – 19:30', '18:30 – 20:30', '19:00 – 21:00', '20:00 – 22:00'] },
    proof: { kicker: 'More than a language course', titleBefore: 'A clear path from', titleAccent: 'learning to opportunity', body: 'Lingoin combines live practice, expert guidance, and practical resources so every lesson connects to a real next step in Germany.', benefits: [{ title: 'Interactive group classes', body: 'From 10 to 16 learners maximum keep every session active and personal.' }, { title: 'Certified guidance', body: 'Learn with teachers who understand Goethe/ÖSD exams, careers, and migration goals.' }, { title: 'Progress you can see', body: 'A practical plan takes you from your current level to your next milestone.' }], pathwaysTitle: 'Choose the future you are building', pathwaysAccent: 'next', pathways: [{ title: 'German certificates', body: 'Goethe-Zertifikat, ÖSD, and TestDaF exam preparation.', icon: Award }, { title: 'Ausbildung & career in Germany', body: 'German for healthcare, IT, engineering, and dual vocational training.', icon: BriefcaseBusiness }, { title: 'German courses A1, A2, B1, B2, C1, B2 Pflege', body: 'Structured live group courses from beginner foundations to fluent mastery.', icon: CalendarDays }] },
    serviceDetails: {
      sectionKicker: 'Language & Guidance',
      sectionTitleBefore: 'Our',
      sectionTitleAccent: 'Services',
      sectionSubtitle: 'Live German instruction and dedicated academic and career guidance tailored to your goals in Germany.',
      teachingKicker: 'Language Training',
      teachingTitle: 'Our German Language Teaching Services',
      teachingItems: [
        'Live online classes using modern and interactive teaching methods.',
        'Tailored courses adapted to each learner’s level and individual needs.',
        'Preparation to pass officially recognized German language exams.',
        'Intensive training in speaking, writing, listening, and reading skills.',
        'Individual follow-up and continuous assessment of learners’ progress.',
        'Preparing learners for linguistic and cultural integration in Germany.',
        'Course materials included (Kursmaterialien inklusive).',
      ],
      consultingKicker: 'Advisory & Placement',
      consultingTitle: 'Consultation, Guidance & Coaching',
      consultingItems: [
        'Providing consultation and guidance in learning the German language.',
        'Assistance in choosing the right educational and vocational training pathways in Germany.',
        'Assistance in finding vocational training (Ausbildung) and employment contracts in Germany.',
        'Guidance on applying and enrolling in German universities and educational institutions.',
        'Providing language support and preparation for professional job interviews.',
        'Introducing German culture and the requirements of academic and professional life in Germany.',
        'Assistance in preparing the visa file and translating documents.',
      ],
    },
    visionMission: {
      kicker: 'Our Values & Purpose',
      title: 'Our Vision & Mission',
      items: [
        'Delivering professional language education that combines academic competence with practical field experience.',
        'Adopting simplified, effective teaching methods tailored closely to learners’ needs.',
        'Supporting every learner in achieving their academic and career goals.',
        'Making German language learning a bridge toward new opportunities for study, work, and personal growth.',
      ],
    },
    partners: {
      kicker: 'Partners & Institutions',
      title: 'In Collaboration With',
      subtitle: 'In collaboration with recognized examination centers, educational institutions, and placement organizations.',
      alt: 'Lingoin partner logos: ÖSD Prüfungszentrum, SBC Strong Bridge Consulting, OGS Ouakkar German Solutions, Almanassik, and Hestermann',
    },
    contact: { kicker: 'Your first step starts here', titleBefore: 'Ready to open', titleAccent: 'new doors?', description: 'Leave your details and the Lingoin team will help you choose the right German course for your goal.', name: 'Full name', email: 'Email address', phone: 'Phone or WhatsApp', language: 'German course', message: 'Tell us about your goal', languageOptions: { en: 'English', fr: 'French', de: 'German', ar: 'Arabic' }, placeholder: 'Your email address', button: 'Save my request', join: 'Join us', whatsapp: 'Chat on WhatsApp', success: 'Thanks — your request has been saved. Our team will contact you soon.', error: 'We could not save your request. Please try again or use WhatsApp.', required: 'Please complete your name, email, and phone.' },
    footer: { description: 'We guide you through your German learning journey to create bigger opportunities and a wider future.', quick: 'Quick links', programs: 'Courses', contact: 'Contact us', nav: ['Courses', 'Learning library', 'Services', 'FAQ'], courseNames: ['German'], email: 'info@lingo-in.com', locations: ['Meknès, Morocco', 'Bielefeld, Germany'], phones: ['+49 176 86192579', '+212 708 634 694'], copyright: '© 2026 Lingoin Online German Academy. All rights reserved.', developedBy: 'Developed and designed by', privacy: 'Privacy Policy', terms: 'Terms & Conditions' },
    packages: { kicker: 'Packages', title: 'Choose the package', accent: 'that fits you', subtitle: 'All packages include live classes with the teacher, course materials, and access to our learning community. From 10 to 16 students maximum.', perStudent: 'per student', popular: 'Most popular', cta: 'Book this package', items: [
      { name: 'German course from A1 to B1', price: '800 DH (80 €)', duration: 'Month', badge: 'Popular', features: ['2 group sessions / week', 'Course materials included', 'Speaking & listening practice', 'Access to learning community'] },
      { name: 'German course B2', price: '800 DH (80 €)', duration: 'Month', badge: 'Recommended', features: ['3 group sessions / week', 'Course materials included', 'Grammar & vocabulary workshops', 'Personal progress tracking'] },
      { name: 'B2 Nursing Online Course (B2 Pflege)', price: '800 DH (80 €)', duration: 'Month', features: ['5 group sessions / week', 'Course materials included', 'Intensive exam preparation', 'Priority WhatsApp support'] },
      { name: 'Exam Training ÖSD-B1 or -B2', price: '800 DH (80 €)', duration: 'Month', features: ['Targeted writing or speaking sessions', 'Course materials included', 'Detailed corrections & feedback', 'Targeted skill training'] },
      { name: 'Arriving in Germany', subtitle: 'Settling In & Integration – Online Course', features: ['Settling in & everyday life in Germany', 'Course materials included', 'Cultural & social integration guidance', 'Practical online sessions'] },
    ] },
    faq: {
      kicker: 'Frequently Asked Questions',
      titleBefore: 'Everything you need',
      titleAccent: 'to know',
      subtitle: 'Got questions about our online German courses, levels, exams, or Ausbildung preparation? Find answers to our most common questions below.',
      items: [
        {
          q: 'What payment methods are available to enroll in the courses?',
          a: 'We offer simple and accessible payment options: direct bank transfer (Umnia Bank), cash deposit via Cash Plus / Wafacash branches anywhere across Morocco, or international transfer via Western Union and MoneyGram.',
        },
        {
          q: 'How and where do the online classes take place, and what do I need?',
          a: 'All our classes are live and interactive online sessions hosted on Zoom with the teacher. You only need a tablet or computer and an internet connection to join comfortably from any city in Morocco or abroad.',
        },
        {
          q: 'How many students are in each group, and when do courses start?',
          a: 'All our groups contain 10 to 16 students maximum to guarantee abundant speaking time and individual feedback. Cohort start dates are confirmed once at least 5 compatible students of the same level have enrolled.',
        },
        {
          q: 'Are the certificates recognized in Germany, Austria, and Switzerland?',
          a: 'Yes! Our courses prepare you thoroughly for official internationally recognized exams such as Goethe-Zertifikat, ÖSD, and TestDaF, which are fully recognized for visas, universities, and Ausbildung in DACH countries.',
        },
        {
          q: 'What is the price and duration of the courses?',
          a: 'Most monthly general and exam preparation packages are 800 DH (80 €) per month. All courses include live instruction, structured materials, and community access.',
        },
        {
          q: 'How fast do you respond to booking requests, and what if I don’t receive a reply?',
          a: 'Our team normally responds to every booking request within 24 hours. If you do not receive a response within 24 hours, please submit another request or contact us directly via WhatsApp (+49 176 86192579) or email (info@lingo-in.com).',
        },
        {
          q: 'How do I know my current German level?',
          a: 'You can take our interactive 35-question German Placement Test (A1–C1) directly on our platform. It instantly evaluates your grammar and vocabulary level and provides a detailed breakdown for review.',
        },
        {
          q: 'Can Lingoin help me prepare for Ausbildung or a career in Germany?',
          a: 'Absolutely! Prof. Mohammed Najimi and our academic team guide you from zero all the way to passing B1/B2 exams, the German nursing exam (B2 Pflege), and preparing for job and Ausbildung interviews.',
        },
        {
          q: 'Do I receive a certificate of course attendance?',
          a: 'Yes! The academy awards a certificate of course attendance to every enrolled student who attends their classes regularly, which can be used to strengthen your CV or submitted as proof of attendance to relevant authorities.',
        },
        {
          q: 'Are the classes designed for adults only?',
          a: 'Yes, our educational programs are currently designed exclusively for adults and mature learners (starting from age 16) to suit their academic and professional goals.',
        },
      ],
    },
  },
  fr: {
    direction: 'ltr',
    nav: { programs: 'Cours d’allemand', about: 'Examens', method: 'Bibliothèque', packages: 'À propos', services: 'Services', guides: 'Forfaits', contact: 'Contact', start: 'Commencer', menu: 'Ouvrir le menu', tagline: 'Académie d’allemand en ligne' },
    hero: { eyebrow: 'Académie d’allemand en ligne · A1, A2, B1, B2, C1, B2 Pflege', titleBefore: 'Apprenez les langues.', titleAccent: 'Changez votre vie.', titleAfter: '', description: 'Chez LingoIn, nous vous donnons les outils et la confiance pour parler allemand, apprendre avec succès et bâtir votre avenir en toute assurance.', programs: 'Découvrir les cours', method: 'Notre vision et notre mission', years: "ans d'expérience", learners: 'apprenants réussis', rating: 'satisfaction', journey: 'Votre parcours', month: 'Ce mois-ci', confidence: 'Parlez avec confiance', practice: 'Programme de communication pratique', progress: 'Votre progression cette semaine', speaking: 'Expression orale', active: 'Session active', vocabulary: 'Vocabulaire', words: '24 mots', fluency: 'Aisance', level: 'Niveau B2', community: 'Communauté Lingoin', everyDay: 'Nous apprenons ensemble chaque jour', cardLive: 'EN DIRECT', cardOnline: 'Cours d\'allemand en ligne', groupClass: 'Groupe · 10–16', liveSession: 'Session en direct', nextClass: 'Prochain cours', sessionTopic: 'Expression orale · La vie quotidienne en Allemagne', studentsJoined: '5 apprenants connectés', joinNow: 'Rejoindre', cardFormat: 'Format du cours' },
    programs: { kicker: 'Choisissez votre voie', title: 'Des cours conçus', accent: 'pour vos objectifs', all: 'Tous les cours', explore: 'Découvrir les cours', pathwayTitle: 'Parcours Allemagne', pathwaySubtitle: 'De zéro en allemand jusqu’à votre avenir en Allemagne', testTitle: 'Test de niveau d’allemand', testSubtitle: 'Évaluez votre niveau · A1–C1', cvTitle: 'Créateur de CV allemand (gratuit)', cvSubtitle: 'Ausbildung & Carrière (DIN 5008)', courses: [{ level: 'Deutsch · A1, A2, B1, B2, C1, B2 Pflege', title: 'Allemand', description: 'Du niveau A1 à C1, avec préparation aux examens ÖSD et Goethe, ainsi qu’un accompagnement et une orientation pour le travail, les études et la formation professionnelle (Ausbildung) en Allemagne.', icon: Globe2, accent: 'amber', tag: 'Parcours Allemagne' }] },
    method: { kicker: 'Pourquoi Lingoin ?', titleBefore: 'Nous apprenons la langue comme', titleAccent: 'nous la vivons', titleAfter: 'au quotidien.', description: "Chez Lingoin, la qualité, la compétence et la réussite individuelle de chaque apprenant sont au centre de tout. Nous développons non seulement les connaissances en grammaire, mais surtout la capacité d'utiliser une langue avec aisance et confiance dans la vie quotidienne, les études et le travail. Chez nous, vous apprenez non seulement auprès d'un enseignant possédant une longue expérience, mais auprès d'un pédagogue qui comprend la langue, la didactique et les besoins individuels de chaque apprenant.", items: [{ title: 'Pratique dès le premier jour', body: 'Parlez, écoutez et interagissez à chaque cours.' }, { title: 'Enseignants certifiés', body: 'Une vraie expérience et un accompagnement proche.' }, { title: 'Un parcours clair', body: 'De votre niveau actuel vers votre prochain objectif.' }, { title: "Un apprentissage adapté", body: 'En ligne, où que vous soyez – en groupe, interactif et avec une vraie ambiance de classe.' }], practical: 'Apprentissage pratique', confidence: 'Confiance réelle' },
    articles: {
      kicker: 'De la bibliothèque Lingoin',
      titleBefore: 'Des idées pour',
      titleAccent: 'progresser',
      all: 'Toutes les ressources',
      read: 'Lire le guide',
      openResource: 'Ouvrir le site',
      watchHere: 'Regarder ici',
      readHere: 'Ouvrir ici',
      backToList: 'Retour à la liste',
      openOriginal: 'Ouvrir dans le navigateur',
      closeLabel: 'Fermer',
      placementCta: 'Test de positionnement d’allemand (A1–C1)',
      placementDesc: 'Évaluez votre niveau actuel en allemand de manière interactive.',
      items: [
        {
          category: 'Vidéos & Séries',
          title: 'Écouter et regarder l’allemand.',
          read: 'Médiathèque',
          color: 'navy',
          resources: [
            { level: 'A1', title: 'Cours vidéo d’allemand · Niveau A1', subtitle: 'Dialogues accessibles aux débutants et entraînement à l’écoute sur YouTube.', url: 'https://www.youtube.com/watch?v=4-eDoThe6qo' },
            { level: 'A2', title: 'Cours vidéo d’allemand · Niveau A2', subtitle: 'Conversations élémentaires et situations du quotidien sur YouTube.', url: 'https://www.youtube.com/watch?v=Lg5P2w_Ro1c' },
            { level: 'B1', title: 'Série vidéo en allemand · Niveau B1', subtitle: 'Allemand parlé intermédiaire pour gagner en aisance orale sur YouTube.', url: 'https://www.youtube.com/watch?v=LkufozluseI' },
          ],
        },
        {
          category: 'Lecture & Compréhension',
          title: 'Lire, comprendre et enrichir son vocabulaire.',
          read: 'Lecture guidée',
          color: 'teal',
          resources: [
            { level: 'A1', title: 'Fabulang · Niveau A1', subtitle: 'Histoires graduées en allemand avec aide au vocabulaire intégrée.', url: 'https://www.fabulang.com/fr/de/a1' },
            { level: 'A1', title: 'Lerne Deutsch mit Dani · Niveau A1', subtitle: 'Textes courts et clairs pour débuter la lecture en allemand.', url: 'https://www.lernedeutschmitdani.de/lernmaterial/texte/a1/' },
            { level: 'A1', title: 'Einfach Deutsch Lernen · Niveaux A1–A2', subtitle: 'Textes faciles en allemand pour consolider les bases de lecture.', url: 'https://www.einfachdeutschlernen.com/niveau-a1-a2' },
            { level: 'A2', title: 'Fabulang · Niveau A2', subtitle: 'Passages de lecture élémentaire avec explications de mots.', url: 'https://www.fabulang.com/fr/de/a2' },
            { level: 'A2', title: 'Lerne Deutsch mit Dani · Niveau A2', subtitle: 'Textes de compréhension écrite niveau A2 sur des thèmes pratiques.', url: 'https://www.lernedeutschmitdani.de/lernmaterial/texte/a2/' },
            { level: 'A2', title: 'Einfach Deutsch Lernen · Histoires A2–B1', subtitle: 'Histoires captivantes entre les niveaux élémentaire et intermédiaire.', url: 'https://www.einfachdeutschlernen.com/geschichten-a2-b1' },
            { level: 'B1', title: 'Fabulang · Niveau B1', subtitle: 'Récits intermédiaires pour perfectionner votre compréhension écrite.', url: 'https://www.fabulang.com/fr/de/b1' },
          ],
        },
        {
          category: 'Exercices & Outils',
          title: 'Consolider ses acquis et s’entraîner activement.',
          read: 'Outils pratiques',
          color: 'cyan',
          resources: [
            { level: 'A1', title: 'Schubert Verlag · Exercices en ligne A1', subtitle: 'Exercices interactifs de grammaire, vocabulaire et compréhension pour le niveau A1.', url: 'https://www.schubert-verlag.de/aufgaben/uebungen_a1/a1_uebungen_index.htm' },
            { level: 'A2', title: 'Schubert Verlag · Exercices en ligne A2', subtitle: 'Exercices interactifs de grammaire, vocabulaire et compréhension pour le niveau A2.', url: 'https://www.schubert-verlag.de/aufgaben/uebungen_a2/a2_uebungen_index.htm' },
            { level: 'B1', title: 'Schubert Verlag · Exercices en ligne B1', subtitle: 'Exercices interactifs de grammaire, vocabulaire et compréhension pour le niveau B1.', url: 'https://www.schubert-verlag.de/aufgaben/uebungen_b1/b1_uebungen_index.htm' },
            { level: 'B2', title: 'Schubert Verlag · Exercices en ligne B2', subtitle: 'Exercices interactifs de grammaire, vocabulaire et compréhension pour le niveau B2.', url: 'https://www.schubert-verlag.de/aufgaben/uebungen_b2/b2_uebungen_index.htm' },
            { level: 'C1', title: 'Schubert Verlag · Exercices en ligne C1', subtitle: 'Exercices interactifs de grammaire, vocabulaire et compréhension pour le niveau C1.', url: 'https://www.schubert-verlag.de/aufgaben/uebungen_c1/c1_uebungen_index.htm' },
            { level: 'A1–C1', title: 'DeutschAkademie · Exercices par niveau', subtitle: 'Entraîneur de grammaire gratuit et exercices interactifs de A1 à C1.', url: 'https://www.deutschakademie.de/online-deutschkurs/nach-level/' },
          ],
        },
      ],
    },
    certificate: { kicker: 'Certification & niveaux', titleBefore: 'Vos progrès,', titleAccent: 'officiellement reconnus', body: 'Chaque niveau terminé donne droit à un Certificat de Réussite Lingoin — une preuve tangible de votre accomplishment à partager avec employeurs, universités et ambassades.', certTitle: 'Certificat de Réussite', certSubtitle: 'Lingoin Language Center', certPresented: 'Ce certificat est fièrement remis à', certStudent: '[ Nom de l\'étudiant ]', certLevel: 'Allemand · Niveau B1', certDate: 'Délivré le 15 mars 2026', certSign: 'Mohammed Najimi', certSignTitle: 'Directeur académique', certId: 'ID du certificat: LIN-2026-B1-00482', features: [{ title: 'Certification alignée sur les niveaux', body: 'Chaque certificat correspond aux niveaux CECRL (A1, A2, B1, B2, C1), reconnus par les employeurs et institutions.' }, { title: 'Vérifiable & partageable', body: 'Chaque certificat a un ID unique pour vérification. Partagez-le sur LinkedIn ou avec vos employeurs.' }, { title: 'Préparation aux examens officiels', body: 'Nos cours vous préparent aux examens officiels d’allemand Goethe-Zertifikat, ÖSD et TestDaF.' }], noteTitle: 'Du certificat à l\'opportunité', noteBody: 'Votre certificat Lingoin est plus qu\'un papier — c\'est la preuve que vous êtes prêt pour la prochaine étape : une Ausbildung en Allemagne, une admission universitaire ou un nouvel emploi.', cta: 'Commencer votre parcours certifié' },
    verify: { kicker: 'Vérification de certificat', title: 'Vérifier un certificat', subtitle: 'Saisissez l\'ID d\'un certificat pour confirmer son authenticité. Employeurs, universités et ambassades peuvent vérifier instantanément.', placeholder: 'ex. LIN-2026-B1-00482', button: 'Vérifier', searching: 'Recherche...', validTitle: 'Certificat vérifié', validBadge: 'Valide', revokedTitle: 'Certificat révoqué', revokedBody: 'Ce certificat n\'est plus valable. Veuillez nous contacter pour plus d\'informations.', notFoundTitle: 'Certificat introuvable', notFoundBody: 'Aucun certificat ne correspond à cet ID. Vérifiez l\'ID et réessayez, ou contactez-nous si vous pensez qu\'il s\'agit d\'une erreur.', studentLabel: 'Étudiant', languageLabel: 'Langue', levelLabel: 'Niveau', courseLabel: 'Cours', dateLabel: 'Date d\'émission', idLabel: 'ID du certificat', tryAnother: 'Vérifier un autre', hint: 'Essayez: LIN-2026-B1-00482' },
    about: { kicker: 'Académie d’allemand en ligne', titleBefore: 'À propos', titleAccent: 'de nous', subtitle: 'Direction académique, expertise certifiée DaF/DaZ et plus de 15 ans d’expérience dans l’enseignement de l’allemand.' },
    teacherProfile: {
      title: 'Lingoin Sous la direction du Prof. Mohammed Najimi',
      subtitle: 'Qualifications et expériences académiques et professionnelles',
      paragraphs: [
        ['Professeur spécialisé dans l’enseignement de l’allemand à tous les niveaux, avec plus de 15 ans d’expérience.'],
        [
          'Enseignant d’allemand certifié par l’Office fédéral allemand pour la migration et les réfugiés (BAMF) et ancien enseignant au Ministère de l’Éducation du Land de Rhénanie-du-Nord-Westphalie (Nordrhein-Westfalen).',
        ],
        [
          'Diplômé de l’Université de Bielefeld (Universität Bielefeld), Allemagne et titulaire d’un Master en allemand langue étrangère et seconde (M.A. DaF/DaZ).',
        ],
      ],
      quote: '« Je mets cette expérience académique et pratique au service des étudiants pour maîtriser l’allemand et atteindre leurs objectifs académiques et professionnels en toute confiance. »',
      signature: 'Prof. Mohammed Najimi — Fondateur & Directeur académique',
      photoName: 'Mohammed Najimi',
      photoRole: 'Enseignant DaF/DaZ · Universität Bielefeld',
      stats: [
        { value: '+15', label: 'Ans d’exp.' },
        { value: 'NRW', label: 'Ex-enseignant' },
        { value: 'Master', label: 'DaF · Bielefeld' },
      ],
    },
    booking: { kicker: 'Bienvenue chez Lingoin', title: 'Commencez dès maintenant et choisissez votre cours d\'allemand en ligne', subtitle: 'Nos cours', selected: 'Nos cours', schedule: 'Du lundi au vendredi : 2 heures', priceLabel: 'Prix par étudiant (Cours en groupe)', packages: [{ name: 'Cours d’allemand de A1 à B1', price: '800 DH (80 €)', duration: 'Mois', badge: 'Populaire' }, { name: 'Cours d’allemand B2', price: '800 DH (80 €)', duration: 'Mois', badge: 'Recommandé' }, { name: 'Cours en ligne B2 Soins (B2 Pflege)', price: '800 DH (80 €)', duration: 'Mois' }, { name: 'Entraînement à l’examen ÖSD-B1 ou -B2', price: '800 DH (80 €)', duration: 'Mois' }, { name: 'Arriver en Allemagne', subtitle: 'Installation & Intégration – Cours en ligne' }], cohort: 'Les groupes démarrent dès que 5 étudiants compatibles confirment leur inscription.', fullName: 'Nom complet', phone: 'Téléphone (WhatsApp)', language: 'Cours d’allemand', courseOptions: [{ value: 'deutschkurs_a1_b1', label: 'Cours d’allemand de A1 à B1' }, { value: 'deutschkurs_b1_b2', label: 'Cours d’allemand B2' }, { value: 'b1_b2_pruefungsvorbereitung', label: 'Cours en ligne B2 Soins (B2 Pflege)' }, { value: 'modul_training', label: 'Entraînement à l’examen ÖSD-B1 ou -B2' }, { value: 'ankommen_in_deutschland', label: 'Arriver en Allemagne – Installation & Intégration (Cours en ligne)' }], level: 'Votre niveau actuel', time: 'Horaire préféré', email: 'Adresse e-mail', notes: 'Notes ou objectifs (facultatif)', notePlaceholder: "Ex. Je veux préparer l'examen Goethe B1 ou une formation professionnelle en Allemagne", submit: 'Réserver mon cours', or: 'OU', whatsapp: 'Réserver directement sur WhatsApp', success: 'Votre demande est enregistrée. Nous vous contacterons bientôt.', error: "Votre demande n'a pas pu être enregistrée. Réessayez ou utilisez WhatsApp.", missing: 'Veuillez renseigner votre nom, téléphone, e-mail, cours d’allemand, niveau actuel et horaire préféré.', humanVerifyMissing: 'Veuillez valider la vérification « Vous êtes humain » avant d’envoyer.', feedback: { successTitle: 'Demande d’inscription confirmée', successBody: 'Votre demande a bien été envoyée. Notre équipe pédagogique examinera vos informations et vous contactera prochainement par WhatsApp ou par e-mail.', successCourseLabel: 'Cours sélectionné', successClose: 'Compris', errorTitle: 'Échec de l’envoi de la demande', errorBody: 'Nous n’avons pas pu envoyer votre demande pour le moment. Veuillez réessayer ou nous contacter directement sur WhatsApp.', errorRetry: 'Réessayer', errorWhatsapp: 'Réserver sur WhatsApp', warningTitle: 'Veuillez vérifier le formulaire' }, levels: ['Sélectionner...', 'Débutant', 'Niveau A1', 'Niveau A2', 'Niveau B1', 'Niveau B2'], times: ['Sélectionner...', '09:30 – 11:30', '14:30 – 16:30', '17:30 – 19:30', '18:30 – 20:30', '19:00 – 21:00', '20:00 – 22:00'] },
    proof: { kicker: 'Plus qu’un cours de langue', titleBefore: 'Un parcours clair, de', titleAccent: 'l’apprentissage à l’opportunité', body: 'Lingoin combine pratique en direct, accompagnement expert et ressources concrètes pour relier chaque cours à votre prochaine étape en Allemagne.', benefits: [{ title: 'Groupes interactifs', body: 'De 10 à 16 apprenants maximum pour des cours actifs et personnalisés.' }, { title: 'Accompagnement certifié', body: 'Des enseignants qui comprennent examens Goethe/ÖSD, carrière et mobilité.' }, { title: 'Des progrès visibles', body: 'Un plan pratique de votre niveau actuel vers votre prochain objectif.' }], pathwaysTitle: 'Choisissez l’avenir que vous préparez', pathwaysAccent: 'maintenant', pathways: [{ title: 'Certificats d’allemand', body: 'Préparation Goethe-Zertifikat, ÖSD et TestDaF.', icon: Award }, { title: 'Ausbildung & carrière en Allemagne', body: 'Allemand pour la santé, l’informatique, l’ingénierie et l’Ausbildung.', icon: BriefcaseBusiness }, { title: 'Cours d’allemand A1, A2, B1, B2, C1, B2 Pflege', body: 'Des cours collectifs en direct, des bases jusqu’à la maîtrise.', icon: CalendarDays }] },
    serviceDetails: {
      sectionKicker: 'Langue & Accompagnement',
      sectionTitleBefore: 'Nos',
      sectionTitleAccent: 'Services',
      sectionSubtitle: 'Enseignement de l’allemand en direct et accompagnement académique et professionnel adapté à vos objectifs en Allemagne.',
      teachingKicker: 'Formation linguistique',
      teachingTitle: 'Nos services d’enseignement de l’allemand',
      teachingItems: [
        'Cours en direct en ligne avec des méthodes pédagogiques modernes et interactives.',
        'Formations personnalisées selon le niveau et les besoins individuels de chaque apprenant.',
        'Préparation à la réussite des examens officiels d’allemand reconnus.',
        'Entraînement intensif à l’expression orale, écrite, à l’écoute et à la lecture.',
        'Suivi individuel et évaluation continue de la progression des apprenants.',
        'Préparation des apprenants à l’intégration linguistique et culturelle en Allemagne.',
        'Matériel de cours inclus (Kursmaterialien inklusive).',
      ],
      consultingKicker: 'Conseil & placement',
      consultingTitle: 'Conseil, orientation et accompagnement',
      consultingItems: [
        'Conseils et orientation personnalisée pour l’apprentissage de l’allemand.',
        'Aide au choix des parcours éducatifs et de formation professionnelle adaptés en Allemagne.',
        'Aide à la recherche de contrats de formation professionnelle (Ausbildung) et de contrats de travail en Allemagne.',
        'Orientation pour l’inscription dans les universités et établissements allemands.',
        'Soutien linguistique et préparation aux entretiens professionnels.',
        'Découverte de la culture allemande et des exigences de la vie académique et professionnelle.',
        'Aide à la préparation du dossier de visa et à la traduction des documents.',
      ],
    },
    visionMission: {
      kicker: 'Nos valeurs et engagements',
      title: 'Notre vision et notre mission',
      items: [
        'Offrir un enseignement linguistique professionnel alliant compétence académique et expérience de terrain.',
        'Adopter des méthodes pédagogiques simples, efficaces et proches des besoins des apprenants.',
        'Accompagner chaque apprenant dans la réalisation de ses objectifs académiques et professionnels.',
        'Faire de l’apprentissage de l’allemand un pont vers de nouvelles opportunités d’études, d’emploi et d’épanouissement.',
      ],
    },
    partners: {
      kicker: 'Partenaires & Institutions',
      title: 'En collaboration avec',
      subtitle: 'En collaboration avec des centres d’examen reconnus, des établissements d’enseignement et des organismes de placement.',
      alt: 'Partenaires Lingoin : ÖSD Prüfungszentrum, SBC Strong Bridge Consulting, OGS Ouakkar German Solutions, Almanassik et Hestermann',
    },
    contact: { kicker: 'Votre première étape commence ici', titleBefore: 'Prêt à ouvrir', titleAccent: 'de nouvelles portes ?', description: "Laissez vos coordonnées et l'équipe Lingoin vous aidera à choisir le bon cours d'allemand adapté à votre objectif.", name: 'Nom complet', email: 'Adresse e-mail', phone: 'Téléphone ou WhatsApp', language: 'Cours d’allemand', message: 'Parlez-nous de votre objectif', languageOptions: { en: 'Anglais', fr: 'Français', de: 'Allemand', ar: 'Arabe' }, placeholder: 'Votre adresse e-mail', button: 'Enregistrer ma demande', join: 'Rejoignez-nous', whatsapp: 'Écrire sur WhatsApp', success: 'Merci — votre demande a été enregistrée. Notre équipe vous contactera bientôt.', error: "Votre demande n'a pas pu être enregistrée. Réessayez ou utilisez WhatsApp.", required: 'Veuillez renseigner votre nom, e-mail et téléphone.' },
    footer: { description: 'Nous vous accompagnons dans votre apprentissage de l’allemand pour créer de nouvelles opportunités.', quick: 'Liens rapides', programs: 'Cours', contact: 'Contactez-nous', nav: ['Cours', 'Bibliothèque', 'Services', 'FAQ'], courseNames: ['Allemand'], email: 'info@lingo-in.com', locations: ['Meknès, Maroc', 'Bielefeld, Allemagne'], phones: ['+49 176 86192579', '+212 708 634 694'], copyright: '© 2026 Lingoin Académie d’allemand en ligne. Tous droits réservés.', developedBy: 'Développé et conçu par', privacy: 'Politique de confidentialité', terms: 'Termes et conditions' },
    faq: {
      kicker: 'Questions fréquentes',
      titleBefore: 'Tout ce que vous devez',
      titleAccent: 'savoir',
      subtitle: 'Vous avez des questions sur nos cours d’allemand en ligne, les niveaux, les examens ou la préparation à l’Ausbildung ? Retrouvez nos réponses ci-dessous.',
      items: [
        {
          q: 'Quels sont les moyens de paiement disponibles pour s’inscrire aux cours ?',
          a: 'Nous proposons des options de paiement simples et accessibles : virement bancaire direct (Umnia Bank), versement en espèces via les agences Cash Plus / Wafacash partout au Maroc, ou transfert international via Western Union et MoneyGram.',
        },
        {
          q: 'Comment et où se déroulent les cours en ligne, et de quel matériel ai-je besoin ?',
          a: 'Tous nos cours sont des sessions interactives en direct organisées sur Zoom avec l’enseignant. Vous avez uniquement besoin d’une tablette ou d’un ordinateur et d’une connexion Internet pour nous rejoindre confortablement depuis n’importe quelle ville du Maroc ou de l’étranger.',
        },
        {
          q: 'Combien d’étudiants y a-t-il par groupe et quand débutent les cours ?',
          a: 'Tous nos groupes comptent de 10 à 16 étudiants au maximum afin de garantir un temps de parole optimal et des retours personnalisés. Les dates de début de session sont confirmées dès qu’au moins 5 étudiants compatibles de même niveau sont inscrits.',
        },
        {
          q: 'Les certificats sont-ils reconnus en Allemagne, Autriche et Suisse ?',
          a: 'Oui ! Nos cours vous préparent rigoureusement aux examens officiels reconnus internationalement (Goethe-Zertifikat, ÖSD, TestDaF), valables pour les visas, universités et l’Ausbildung.',
        },
        {
          q: 'Quel est le tarif et la durée des cours ?',
          a: 'La plupart des forfaits mensuels généraux et de préparation aux examens sont à 800 DH (80 €) par mois, matériel inclus.',
        },
        {
          q: 'Dans quel délai répondez-vous aux demandes d’inscription, et que faire sans réponse ?',
          a: 'Notre équipe répond normalement à chaque demande sous 24 heures. Si vous ne recevez pas de réponse dans un délai de 24 heures, veuillez envoyer une nouvelle demande ou nous contacter directement via WhatsApp (+49 176 86192579) ou par e-mail (info@lingo-in.com).',
        },
        {
          q: 'Comment connaître mon niveau d’allemand actuel ?',
          a: 'Vous pouvez passer notre test de positionnement interactif de 35 questions (A1–C1) directement sur notre plateforme pour évaluer instantanément vos acquis.',
        },
        {
          q: 'Lingoin peut-il m’aider pour l’Ausbildung ou une carrière en Allemagne ?',
          a: 'Absolument ! Le Prof. Mohammed Najimi et notre équipe académique vous accompagnent de zéro jusqu’à la réussite des examens B1/B2, de l’examen d’allemand pour les soins infirmiers (B2 Pflege) et la préparation aux entretiens d’embauche et d’Ausbildung.',
        },
        {
          q: 'Vais-je recevoir une attestation de suivi des cours ?',
          a: 'Oui ! L’académie délivre une attestation de suivi des cours à chaque étudiant inscrit qui assiste régulièrement à ses cours, idéale pour valoriser votre CV ou comme justificatif auprès des autorités.',
        },
        {
          q: 'Les cours sont-ils réservés uniquement aux adultes ?',
          a: 'Oui, nos programmes éducatifs sont actuellement conçus exclusivement pour les adultes (à partir de 16 ans) afin de répondre au mieux à leurs objectifs académiques et professionnels.',
        },
      ],
    },
    packages: { kicker: 'Forfaits', title: 'Choisissez le forfait', accent: 'qui vous convient', subtitle: 'Tous les forfaits incluent des cours en direct avec l’enseignant, le matériel de cours et l’accès à notre communauté. De 10 à 16 étudiants maximum.', perStudent: 'par étudiant', popular: 'Le plus demandé', cta: 'Choisir ce forfait', items: [
      { name: 'Cours d’allemand de A1 à B1', price: '800 DH (80 €)', duration: 'Mois', badge: 'Populaire', features: ['2 séances collectives / semaine', 'Matériel de cours inclus', 'Pratique orale et écoute', 'Accès à la communauté'] },
      { name: 'Cours d’allemand B2', price: '800 DH (80 €)', duration: 'Mois', badge: 'Recommandé', features: ['3 séances collectives / semaine', 'Matériel de cours inclus', 'Ateliers grammaire et vocabulaire', 'Suivi personnalisé des progrès'] },
      { name: 'Cours en ligne B2 Soins (B2 Pflege)', price: '800 DH (80 €)', duration: 'Mois', features: ['5 séances collectives / semaine', 'Matériel de cours inclus', 'Entraînement intensif aux examens', 'Support WhatsApp prioritaire'] },
      { name: 'Entraînement à l’examen ÖSD-B1 ou -B2', price: '800 DH (80 €)', duration: 'Mois', features: ['Séances ciblées d’écriture ou d’oral', 'Matériel de cours inclus', 'Corrections et retours détaillés', 'Entraînement de compétences ciblées'] },
      { name: 'Arriver en Allemagne', subtitle: 'Installation & Intégration – Cours en ligne', features: ['Installation et vie quotidienne en Allemagne', 'Matériel de cours inclus', 'Accompagnement culturel et social', 'Séances pratiques en ligne'] },
    ] },
  },
  de: {
    direction: 'ltr',
    nav: { programs: 'Deutschkurse', about: 'Prüfungen', method: 'Bibliothek', packages: 'Über uns', services: 'Leistungen', guides: 'Pakete', contact: 'Kontakt', start: 'Jetzt starten', menu: 'Menü öffnen', tagline: 'Online-Deutschakademie' },
    hero: { eyebrow: 'Online-Deutschakademie · A1, A2, B1, B2, C1, B2 Pflege', titleBefore: 'Lerne die Sprachen.', titleAccent: 'Verändere dein Leben.', titleAfter: '', description: 'Bei LingoIn geben wir dir die Werkzeuge und das Selbstvertrauen, um Deutsch zu sprechen, erfolgreich zu lernen und deine Zukunft selbstbewusst zu gestalten.', programs: 'Kurse entdecken', method: 'Unsere Vision & Mission', years: 'Jahre Erfahrung', learners: 'erfolgreiche Lernende', rating: 'Zufriedenheit', journey: 'Dein Lernweg', month: 'Diesen Monat', confidence: 'Selbstbewusst sprechen', practice: 'Praktisches Kommunikationsprogramm', progress: 'Dein Fortschritt diese Woche', speaking: 'Sprechen', active: 'Aktive Einheit', vocabulary: 'Wortschatz', words: '24 Wörter', fluency: 'Sprachfluss', level: 'Niveau B2', community: 'Lingoin Community', everyDay: 'Wir lernen jeden Tag gemeinsam', cardLive: 'LIVE', cardOnline: 'Online-Deutschkurs', groupClass: 'Gruppe · 10–16', liveSession: 'Live-Einheit', nextClass: 'Nächste Stunde', sessionTopic: 'Sprechen · Alltag in Deutschland', studentsJoined: '5 Lernende dabei', joinNow: 'Teilnehmen', cardFormat: 'Kursformat' },
    programs: { kicker: 'Wähle deinen Weg', title: 'Kurse, entwickelt', accent: 'für deine Ziele', all: 'Alle Kurse', explore: 'Kurse entdecken', pathwayTitle: 'Deutschland-Weg', pathwaySubtitle: 'Von null Deutsch bis zu deiner Zukunft in Deutschland', testTitle: 'Deutsch-Einstufungstest', testSubtitle: 'Stufe prüfen · A1, A2, B1, B2, C1', cvTitle: 'German CV Builder (kostenlos)', cvSubtitle: 'Ausbildung & Karriere (DIN 5008)', courses: [{ level: 'Deutsch · A1, A2, B1, B2, C1, B2 Pflege', title: 'Deutsch', description: 'Von A1 bis C1 mit ÖSD- & Goethe-Prüfungsvorbereitung sowie Begleitung und Orientierung für Arbeit, Studium und Ausbildung in Deutschland.', icon: Globe2, accent: 'amber', tag: 'Deutschland-Weg' }] },
    method: { kicker: 'Warum Lingoin?', titleBefore: 'Wir lernen Sprache so, wie', titleAccent: 'wir sie nutzen', titleAfter: 'im echten Leben.', description: 'Bei Lingoin stehen Qualität, Kompetenz und der individuelle Lernerfolg im Mittelpunkt. Wir fördern nicht nur Grammatikkenntnisse, sondern vor allem die Fähigkeit, eine Sprache sicher und selbstbewusst im Alltag, Studium und Beruf anzuwenden. Bei uns lernen Sie nicht nur von einem Lehrer mit langjähriger Erfahrung, sondern von einem Pädagogen, der Sprache, Didaktik und die individuellen Bedürfnisse der Lernenden versteht.', items: [{ title: 'Praxis ab dem ersten Tag', body: 'Sprich, höre zu und interagiere in jeder Stunde.' }, { title: 'Zertifizierte Lehrkräfte', body: 'Echte Erfahrung und persönliche Begleitung.' }, { title: 'Ein klarer Weg', body: 'Von deinem aktuellen Niveau zum nächsten Ziel.' }, { title: 'Lernen, das passt', body: 'Online von überall – in kleinen Gruppen, interaktiv und mit echtem Klassenzimmergefühl.' }], practical: 'Praktisches Lernen', confidence: 'Echtes Selbstvertrauen' },
    articles: {
      kicker: 'Aus der Lingoin Bibliothek',
      titleBefore: 'Ideen, die dich',
      titleAccent: 'weiterbringen',
      all: 'Alle Lernressourcen',
      read: 'Guide lesen',
      openResource: 'Website öffnen',
      watchHere: 'Hier ansehen',
      readHere: 'Hier öffnen',
      backToList: 'Zurück zur Liste',
      openOriginal: 'Im Browser öffnen',
      closeLabel: 'Schließen',
      placementCta: 'Deutsch-Einstufungstest (A1–C1)',
      placementDesc: 'Teste dein aktuelles Sprachniveau schnell und interaktiv.',
      items: [
        {
          category: 'Videos & Serien',
          title: 'Deutsch hören und sehen.',
          read: 'Mediathek',
          color: 'navy',
          resources: [
            { level: 'A1', title: 'Deutsch-Videokurs · Niveau A1', subtitle: 'Einsteigerfreundliche Dialoge und Hörverstehen auf YouTube.', url: 'https://www.youtube.com/watch?v=4-eDoThe6qo' },
            { level: 'A2', title: 'Deutsch-Videokurs · Niveau A2', subtitle: 'Alltagsgespräche und praktische Situationen auf YouTube.', url: 'https://www.youtube.com/watch?v=Lg5P2w_Ro1c' },
            { level: 'B1', title: 'Deutsch-Videoserie · Niveau B1', subtitle: 'Authentisches gesprochenes Deutsch für mehr Sprachfluss auf YouTube.', url: 'https://www.youtube.com/watch?v=LkufozluseI' },
          ],
        },
        {
          category: 'Lektüre & Lesetraining',
          title: 'Lesen, verstehen und Wortschatz erweitern.',
          read: 'Lesepraxis',
          color: 'teal',
          resources: [
            { level: 'A1', title: 'Fabulang · Niveau A1', subtitle: 'Interaktive Lesegeschichten mit direkter Wortschatzhilfe.', url: 'https://www.fabulang.com/fr/de/a1' },
            { level: 'A1', title: 'Lerne Deutsch mit Dani · Niveau A1', subtitle: 'Kurze, verständliche Lesetexte gezielt für Anfänger.', url: 'https://www.lernedeutschmitdani.de/lernmaterial/texte/a1/' },
            { level: 'A1', title: 'Einfach Deutsch Lernen · Niveau A1–A2', subtitle: 'Leichte deutsche Texte zum Aufbau des Grundwortschatzes.', url: 'https://www.einfachdeutschlernen.com/niveau-a1-a2' },
            { level: 'A2', title: 'Fabulang · Niveau A2', subtitle: 'Lesetexte auf A2-Niveau mit integrierten Worterklärungen.', url: 'https://www.fabulang.com/fr/de/a2' },
            { level: 'A2', title: 'Lerne Deutsch mit Dani · Niveau A2', subtitle: 'Leseverständnistexte zu alltagsnahen Themen auf Niveau A2.', url: 'https://www.lernedeutschmitdani.de/lernmaterial/texte/a2/' },
            { level: 'A2', title: 'Einfach Deutsch Lernen · Geschichten A2–B1', subtitle: 'Abwechslungsreiche Geschichten für den Übergang von A2 zu B1.', url: 'https://www.einfachdeutschlernen.com/geschichten-a2-b1' },
            { level: 'B1', title: 'Fabulang · Niveau B1', subtitle: 'Fortgeschrittene Lesegeschichten zur Stärkung des Textverständnisses.', url: 'https://www.fabulang.com/fr/de/b1' },
          ],
        },
        {
          category: 'Übungen & Lerntools',
          title: 'Wissen festigen und aktiv trainieren.',
          read: 'Übungstools',
          color: 'cyan',
          resources: [
            { level: 'A1', title: 'Schubert Verlag · Online-Übungen A1', subtitle: 'Interaktive Grammatik-, Wortschatz- und Verständnisübungen für A1.', url: 'https://www.schubert-verlag.de/aufgaben/uebungen_a1/a1_uebungen_index.htm' },
            { level: 'A2', title: 'Schubert Verlag · Online-Übungen A2', subtitle: 'Interaktive Grammatik-, Wortschatz- und Verständnisübungen für A2.', url: 'https://www.schubert-verlag.de/aufgaben/uebungen_a2/a2_uebungen_index.htm' },
            { level: 'B1', title: 'Schubert Verlag · Online-Übungen B1', subtitle: 'Interaktive Grammatik-, Wortschatz- und Verständnisübungen für B1.', url: 'https://www.schubert-verlag.de/aufgaben/uebungen_b1/b1_uebungen_index.htm' },
            { level: 'B2', title: 'Schubert Verlag · Online-Übungen B2', subtitle: 'Interaktive Grammatik-, Wortschatz- und Verständnisübungen für B2.', url: 'https://www.schubert-verlag.de/aufgaben/uebungen_b2/b2_uebungen_index.htm' },
            { level: 'C1', title: 'Schubert Verlag · Online-Übungen C1', subtitle: 'Interaktive Grammatik-, Wortschatz- und Verständnisübungen für C1.', url: 'https://www.schubert-verlag.de/aufgaben/uebungen_c1/c1_uebungen_index.htm' },
            { level: 'A1–C1', title: 'DeutschAkademie · Online-Übungen nach Level', subtitle: 'Kostenloser Grammatiktrainer und interaktive Übungen von A1 bis C1.', url: 'https://www.deutschakademie.de/online-deutschkurs/nach-level/' },
          ],
        },
      ],
    },
    certificate: { kicker: 'Zertifikat & Niveaustufen', titleBefore: 'Deine Fortschritte,', titleAccent: 'offiziell bestätigt', body: 'Jedes abgeschlossene Niveau wird mit einem Lingoin Zertifikat belohnt — ein offizieller Nachweis deines Erfolgs, den du Arbeitgebern, Universitäten und Botschaften vorlegen kannst.', certTitle: 'Zertifikat über Abschluss', certSubtitle: 'Lingoin Language Center', certPresented: 'Dieses Zertifikat wird stolz verliehen an', certStudent: '[ Name des Lernenden ]', certLevel: 'Deutsch · Niveau B1', certDate: 'Ausgestellt am 15. März 2026', certSign: 'Mohammed Najimi', certSignTitle: 'Akademischer Direktor', certId: 'Zertifikats-ID: LIN-2026-B1-00482', features: [{ title: 'Niveaustufenbasiert', body: 'Jedes Zertifikat entspricht den GER-Niveaus (A1, A2, B1, B2, C1), anerkannt von Arbeitgebern und Institutionen.' }, { title: 'Verifizierbar & teilbar', body: 'Jedes Zertifikat hat eine eindeutige ID zur Verifizierung. Teile es auf LinkedIn oder mit Arbeitgebern.' }, { title: 'Prüfungsvorbereitung', body: 'Unsere Kurse bereiten dich auf offizielle Deutschprüfungen wie Goethe-Zertifikat, ÖSD und TestDaF vor.' }], noteTitle: 'Vom Zertifikat zur Chance', noteBody: 'Dein Lingoin Zertifikat ist mehr als Papier — es ist der Beweis, dass du bereit bist für den nächsten Schritt: eine Ausbildung in Deutschland, ein Studienplatz oder ein neuer Job.', cta: 'Starte deinen Zertifizierungsweg' },
    verify: { kicker: 'Zertifikatsverifizierung', title: 'Zertifikat verifizieren', subtitle: 'Gib eine Zertifikats-ID ein, um die Echtheit zu bestätigen. Arbeitgeber, Universitäten und Botschaften können jedes Lingoin Zertifikat sofort prüfen.', placeholder: 'z. B. LIN-2026-B1-00482', button: 'Verifizieren', searching: 'Suche...', validTitle: 'Zertifikat verifiziert', validBadge: 'Gültig', revokedTitle: 'Zertifikat widerrufen', revokedBody: 'Dieses Zertifikat ist nicht mehr gültig. Bitte kontaktiere uns für weitere Informationen.', notFoundTitle: 'Zertifikat nicht gefunden', notFoundBody: 'Kein Zertifikat entspricht dieser ID. Überprüfe die ID und versuche es erneut, oder kontaktiere uns bei einem Fehler.', studentLabel: 'Lernende:r', languageLabel: 'Sprache', levelLabel: 'Niveau', courseLabel: 'Kurs', dateLabel: 'Ausstellungsdatum', idLabel: 'Zertifikats-ID', tryAnother: 'Ein anderes verifizieren', hint: 'Versuche: LIN-2026-B1-00482' },
    about: { kicker: 'Online-Deutschakademie', titleBefore: 'Über', titleAccent: 'uns', subtitle: 'Akademische Leitung, geprägt von langjähriger Unterrichtserfahrung und deutschen Bildungsstandards.' },
    teacherProfile: {
      title: 'Lingoin Unter der Leitung von Mohammed Najimi',
      subtitle: 'Akademische & berufliche Qualifikationen und Erfahrungen',
      paragraphs: [
        ['Fachlehrer für Deutsch auf allen Niveaustufen mit über 15 Jahren Unterrichtserfahrung.'],
        [
          'Zertifizierter Deutschlehrer des Bundesamtes für Migration und Flüchtlinge (BAMF) und ehemaliger Lehrer im Schulministerium des Landes Nordrhein-Westfalen.',
        ],
        [
          'Absolvent der Universität Bielefeld, Deutschland mit Master-Abschluss in Deutsch als Fremd- und Zweitsprache (M.A. DaF/DaZ).',
        ],
      ],
      quote: '„Ich setze diese akademische und praktische Erfahrung ein, um Lernenden zu helfen, die deutsche Sprache zu beherrschen und ihre Studien- und Berufsziele selbstbewusst zu erreichen.“',
      signature: 'Prof. Mohammed Najimi — Gründer & Akademischer Leiter',
      photoName: 'Mohammed Najimi',
      photoRole: 'DaF/DaZ-Dozent · Universität Bielefeld',
      stats: [
        { value: '15+', label: 'Jahre Erf.' },
        { value: 'NRW', label: 'Ehem. Lehrer' },
        { value: 'M.A.', label: 'DaF · Bielefeld' },
      ],
    },
    booking: { kicker: 'Willkommen bei Lingoin', title: 'Starte jetzt und wähle deinen Online-Deutschkurs', subtitle: 'Unsere Kurse', selected: 'Unsere Kurse', schedule: 'von Montag bis Freitag: 2 Stunden', priceLabel: 'Preis pro Person (Gruppenkurs)', packages: [{ name: 'Deutschkurs von A1 bis B1', price: '800 DH (80 €)', duration: 'Monat', badge: 'Beliebt' }, { name: 'Deutschkurs B2', price: '800 DH (80 €)', duration: 'Monat', badge: 'Empfohlen' }, { name: 'B2 Pflege Onlinekurs', price: '800 DH (80 €)', duration: 'Monat' }, { name: 'Prüfungstraining ÖSD-B1 oder -B2', price: '800 DH (80 €)', duration: 'Monat' }, { name: 'Ankommen in Deutschland', subtitle: 'Einleben & Integration – Online-Kurs' }], cohort: 'Die Gruppen starten, sobald mindestens 5 passende Schüler ihre Anmeldung bestätigen.', fullName: 'Vollständiger Name', phone: 'Telefonnummer (WhatsApp)', language: 'Deutschkurs', courseOptions: [{ value: 'deutschkurs_a1_b1', label: 'Deutschkurs von A1 bis B1' }, { value: 'deutschkurs_b1_b2', label: 'Deutschkurs B2' }, { value: 'b1_b2_pruefungsvorbereitung', label: 'B2 Pflege Onlinekurs' }, { value: 'modul_training', label: 'Prüfungstraining ÖSD-B1 oder -B2' }, { value: 'ankommen_in_deutschland', label: 'Ankommen in Deutschland · Einleben & Integration – Online-Kurs' }], level: 'Dein aktuelles Niveau', time: 'Bevorzugte Kurszeit', email: 'E-Mail-Adresse', notes: 'Notizen oder Ziele (optional)', notePlaceholder: 'z. B. Ich möchte mich auf das Goethe-Zertifikat B1 oder eine Ausbildung vorbereiten', submit: 'Meinen Kurs buchen', or: 'ODER', whatsapp: 'Direkt über WhatsApp buchen', success: 'Deine Anfrage wurde gespeichert. Wir melden uns bald.', error: 'Deine Anfrage konnte nicht gespeichert werden. Versuche es erneut oder nutze WhatsApp.', missing: 'Bitte fülle Name, Telefon, E-Mail, Deutschkurs, Niveau und bevorzugte Kurszeit aus.', humanVerifyMissing: 'Bitte bestätige zuerst, dass du ein Mensch bist.', feedback: { successTitle: 'Kursanfrage bestätigt', successBody: 'Deine Anfrage wurde erfolgreich gesendet. Unser Team prüft deine Angaben und meldet sich in Kürze per WhatsApp oder E-Mail bei dir.', successCourseLabel: 'Gewählter Kurs', successClose: 'Verstanden', errorTitle: 'Anfrage fehlgeschlagen', errorBody: 'Deine Kursanfrage konnte derzeit nicht gesendet werden. Bitte versuche es erneut oder kontaktiere uns direkt über WhatsApp.', errorRetry: 'Erneut versuchen', errorWhatsapp: 'Über WhatsApp buchen', warningTitle: 'Bitte Formular prüfen' }, levels: ['Auswählen...', 'Anfänger', 'A1-Niveau', 'A2-Niveau', 'B1-Niveau', 'B2-Niveau'], times: ['Auswählen...', '09:30 – 11:30', '14:30 – 16:30', '17:30 – 19:30', '18:30 – 20:30', '19:00 – 21:00', '20:00 – 22:00'] },
    proof: { kicker: 'Mehr als ein Sprachkurs', titleBefore: 'Ein klarer Weg vom', titleAccent: 'Lernen zur Chance', body: 'Lingoin verbindet Live-Praxis, fachkundige Begleitung und praktische Ressourcen, damit jede Stunde dich zu deinem nächsten Ziel in Deutschland bringt.', benefits: [{ title: 'Interaktive Gruppen', body: 'Von 10 bis maximal 16 Lernende machen jede Stunde aktiv und persönlich.' }, { title: 'Zertifizierte Begleitung', body: 'Lehrkräfte mit Erfahrung in Goethe/ÖSD-Prüfungen, Karriere und Mobilität.' }, { title: 'Sichtbare Fortschritte', body: 'Ein praktischer Plan führt dich von deinem Niveau zum nächsten Meilenstein.' }], pathwaysTitle: 'Wähle deine nächste Zukunft', pathwaysAccent: 'jetzt', pathways: [{ title: 'Deutsche Zertifikate', body: 'Vorbereitung auf Goethe-Zertifikat, ÖSD und TestDaF.', icon: Award }, { title: 'Ausbildung & Karriere in Deutschland', body: 'Deutsch für Pflege, IT, Technik und duale Berufsausbildung.', icon: BriefcaseBusiness }, { title: 'Deutschkurse A1, A2, B1, B2, C1, B2 Pflege', body: 'Strukturierte Live-Gruppenkurse von den Grundlagen bis zur sicheren Beherrschung.', icon: CalendarDays }] },
    serviceDetails: {
      sectionKicker: 'Sprache & Beratung',
      sectionTitleBefore: 'Unsere',
      sectionTitleAccent: 'Leistungen',
      sectionSubtitle: 'Live-Deutschunterricht sowie gezielte akademische und berufliche Orientierung für deinen Weg nach Deutschland.',
      teachingKicker: 'Sprachunterricht',
      teachingTitle: 'Unsere Leistungen im Deutschunterricht',
      teachingItems: [
        'Live-Online-Unterricht mit modernen und interaktiven Lehrmethoden.',
        'Maßgeschneiderte Kurse je nach Sprachniveau und individuellen Bedürfnissen.',
        'Gezielte Vorbereitung auf anerkannte offizielle Deutschprüfungen.',
        'Intensivtraining für Sprechen, Schreiben, Hören und Lesen.',
        'Individuelle Begleitung und kontinuierliche Bewertung des Lernfortschritts.',
        'Vorbereitung auf die sprachliche und kulturelle Integration in Deutschland.',
        'Kursmaterialien inklusive',
      ],
      consultingKicker: 'Beratung & Vermittlung',
      consultingTitle: 'Beratung, Orientierung & Begleitung',
      consultingItems: [
        'Fachkundige Beratung und Orientierung beim Erlernen der deutschen Sprache.',
        'Unterstützung bei der Wahl geeigneter Bildungs- und Ausbildungswege in Deutschland.',
        'Unterstützung bei der Suche nach Ausbildungs- und Arbeitsverträgen in Deutschland.',
        'Orientierung bei der Bewerbung und Einschreibung an deutschen Hochschulen und Bildungseinrichtungen.',
        'Sprachliche Unterstützung und gezielte Vorbereitung auf Vorstellungsgespräche.',
        'Einführung in die deutsche Kultur sowie Anforderungen des Berufs- und Studienlebens.',
        'Unterstützung bei der Vorbereitung der Visumsunterlagen und der Übersetzung von Dokumenten.',
      ],
    },
    visionMission: {
      kicker: 'Unsere Werte & Ziele',
      title: 'Unsere Vision & Mission',
      items: [
        'Professioneller Sprachunterricht, der akademische Kompetenz mit praktischer Felderfahrung verbindet.',
        'Einsatz verständlicher, wirksamer Lehrmethoden, die eng an den Bedürfnissen der Lernenden orientiert sind.',
        'Begleitung jedes Lernenden auf dem Weg zu seinen schulischen, akademischen und beruflichen Zielen.',
        'Deutschlernen als Brücke zu neuen Chancen für Studium, Beruf und persönliche Entwicklung gestalten.',
      ],
    },
    partners: {
      kicker: 'Partner & Institutionen',
      title: 'In Zusammenarbeit mit',
      subtitle: 'Kooperationen mit anerkannten Prüfungszentren, Bildungsinstitutionen und Vermittlungspartnern.',
      alt: 'Lingoin Partnerlogos: ÖSD Prüfungszentrum, SBC Strong Bridge Consulting, OGS Ouakkar German Solutions, Almanassik und Hestermann',
    },
    contact: { kicker: 'Dein erster Schritt beginnt hier', titleBefore: 'Bereit für', titleAccent: 'neue Türen?', description: 'Hinterlasse deine Daten. Das Lingoin Team hilft dir, den passenden Deutschkurs für dein Ziel zu finden.', name: 'Vollständiger Name', email: 'E-Mail-Adresse', phone: 'Telefon oder WhatsApp', language: 'Deutschkurs', message: 'Erzähl uns von deinem Ziel', languageOptions: { en: 'Englisch', fr: 'Französisch', de: 'Deutsch', ar: 'Arabisch' }, placeholder: 'Deine E-Mail-Adresse', button: 'Anfrage speichern', join: 'Mitmachen', whatsapp: 'Auf WhatsApp schreiben', success: 'Danke — deine Anfrage wurde gespeichert. Unser Team meldet sich bald.', error: 'Deine Anfrage konnte nicht gespeichert werden. Versuche es erneut oder nutze WhatsApp.', required: 'Bitte fülle Name, E-Mail und Telefon aus.' },
    footer: { description: 'Wir begleiten dich auf deinem Deutschlernweg und schaffen gemeinsam größere Chancen für deine Zukunft.', quick: 'Schnellzugriff', programs: 'Kurse', contact: 'Kontakt', nav: ['Kurse', 'Lernbibliothek', 'Leistungen', 'FAQ'], courseNames: ['Deutsch'], email: 'info@lingo-in.com', locations: ['Meknès, Marokko', 'Bielefeld, Deutschland'], phones: ['+49 176 86192579', '+212 708 634 694'], copyright: '© 2026 Lingoin Online-Deutschakademie. Alle Rechte vorbehalten.', developedBy: 'Entwickelt und gestaltet von', privacy: 'Datenschutz', terms: 'AGB' },
    faq: {
      kicker: 'Häufig gestellte Fragen',
      titleBefore: 'Alles, was du',
      titleAccent: 'wissen musst',
      subtitle: 'Hast du Fragen zu unseren Online-Deutschkursen, Niveaustufen, Prüfungen oder der Ausbildungsvorbereitung? Hier findest du Antworten auf die wichtigsten Fragen.',
      items: [
        {
          q: 'Welche Zahlungsmöglichkeiten stehen für die Kursanmeldung zur Verfügung?',
          a: 'Wir bieten unkomplizierte und zugängliche Zahlungsoptionen: direkte Banküberweisung (Umnia Bank), Bareinzahlung über Cash Plus / Wafacash-Filialen in ganz Marokko oder internationalen Geldtransfer über Western Union und MoneyGram.',
        },
        {
          q: 'Wie und wo finden die Online-Kurse statt und was benötige ich dafür?',
          a: 'Alle unsere Kurse sind interaktive Live-Sitzungen über Zoom mit dem Lehrer. Du benötigst lediglich ein Tablet oder einen Computer sowie eine Internetverbindung, um bequem aus jeder Stadt in Marokko oder aus dem Ausland teilzunehmen.',
        },
        {
          q: 'Wie viele Teilnehmer sind in einer Gruppe und wann beginnen die Kurse?',
          a: 'Alle unsere Gruppen bestehen aus maximal 10 bis 16 Teilnehmenden, um reichlich Sprechzeit und individuelles Feedback zu garantieren. Die Starttermine werden bestätigt, sobald mindestens 5 passende Lernende auf demselben Sprachniveau angemeldet sind.',
        },
        {
          q: 'Werden die Zertifikate in Deutschland, Österreich und der Schweiz anerkannt?',
          a: 'Ja! Unsere Kurse bereiten dich optimal auf offizielle, international anerkannte Prüfungen wie Goethe-Zertifikat, ÖSD und TestDaF vor, die für Visa, Studium und Ausbildung im DACH-Raum anerkannt sind.',
        },
        {
          q: 'Wie hoch sind die Preise und wie lange dauern die Kurse?',
          a: 'Die monatlichen Allgemein- und Prüfungskurse kosten jeweils 800 DH (80 €) pro Monat, inklusive aller Materialien.',
        },
        {
          q: 'Wie schnell antwortet ihr auf Buchungsanfragen und was tun, wenn keine Antwort kommt?',
          a: 'Unser Team antwortet in der Regel innerhalb von 24 Stunden auf jede Anfrage. Solltest du innerhalb von 24 Stunden keine Rückmeldung erhalten, sende bitte eine erneute Anfrage oder kontaktiere uns direkt per WhatsApp (+49 176 86192579) oder E-Mail (info@lingo-in.com).',
        },
        {
          q: 'Wie finde ich mein aktuelles Sprachniveau heraus?',
          a: 'Du kannst direkt auf unserer Plattform unseren interaktiven 35-Fragen-Einstufungstest (A1–C1) machen, der dein Grammatik- und Vokabelniveau sofort ermittelt.',
        },
        {
          q: 'Kann Lingoin mich bei der Ausbildung oder Karriere in Deutschland unterstützen?',
          a: 'Auf jeden Fall! Prof. Mohammed Najimi und unser akademisches Team begleiten dich von null bis zum Bestehen der B1/B2-Prüfungen, der Deutschprüfung für Pflegeberufe (B2 Pflege) sowie der Vorbereitung auf Vorstellungsgespräche und die Ausbildung.',
        },
        {
          q: 'Erhalte ich eine Teilnahmebescheinigung für die Kurse?',
          a: 'Ja! Die Akademie stellt jedem angemeldeten Teilnehmenden, der regelmäßig am Unterricht teilnimmt, eine Teilnahmebescheinigung aus. Diese eignet sich ideal zur Stärkung Ihres Lebenslaufs oder als offizieller Nachweis gegenüber zuständigen Stellen und Behörden.',
        },
        {
          q: 'Sind die Kurse nur für Erwachsene bestimmt?',
          a: 'Ja, unsere Lernprogramme sind derzeit ausschließlich für Erwachsene (ab 16 Jahren) konzipiert, um gezielt auf ihre schulischen, akademischen und beruflichen Anforderungen einzugehen.',
        },
      ],
    },
    packages: { kicker: 'Pakete', title: 'Wähle das Paket', accent: 'das zu dir passt', subtitle: 'Alle Pakete enthalten Live-Unterricht mit dem Lehrer, Kursmaterialien und Zugang zu unserer Lerncommunity. Von 10 bis maximal 16 Teilnehmende.', perStudent: 'pro Schüler', popular: 'Am beliebtesten', cta: 'Paket wählen', items: [
      { name: 'Deutschkurs von A1 bis B1', price: '800 DH (80 €)', duration: 'Monat', badge: 'Beliebt', features: ['2 Gruppensitzungen / Woche', 'Kursmaterialien inklusive', 'Sprechen und Hören üben', 'Zugang zur Lerncommunity'] },
      { name: 'Deutschkurs B2', price: '800 DH (80 €)', duration: 'Monat', badge: 'Empfohlen', features: ['3 Gruppensitzungen / Woche', 'Kursmaterialien inklusive', 'Grammatik- und Wortschatzworkshops', 'Individuelle Fortschrittsverfolgung'] },
      { name: 'B2 Pflege Onlinekurs', price: '800 DH (80 €)', duration: 'Monat', features: ['5 Gruppensitzungen / Woche', 'Kursmaterialien inklusive', 'Intensives Prüfungstraining', 'Priorisierter WhatsApp-Support'] },
      { name: 'Prüfungstraining ÖSD-B1 oder -B2', price: '800 DH (80 €)', duration: 'Monat', features: ['Gezielte Schreib- oder Sprechsitzungen', 'Kursmaterialien inklusive', 'Ausführliche Korrekturen & Feedback', 'Gezieltes Kompetenztraining'] },
      { name: 'Ankommen in Deutschland', subtitle: 'Einleben & Integration – Online-Kurs', features: ['Einleben und Alltag in Deutschland', 'Kursmaterialien inklusive', 'Kulturelle & soziale Integration', 'Praxisnahe Online-Sitzungen'] },
    ] },
  },
  ar: {
    direction: 'rtl',
    nav: { programs: 'دورات الألمانية', about: 'الامتحانات', method: 'المكتبة', packages: 'من نحن', services: 'خدماتنا', guides: 'الباقات', contact: 'تواصل معنا', start: 'ابدأ رحلتك', menu: 'فتح القائمة', tagline: 'أكاديمية تعليم اللغة الألمانية عن بعد' },
    hero: { eyebrow: 'أكاديمية تعليم اللغة الألمانية عن بعد · A1, A2, B1, B2, C1, B2 Pflege', titleBefore: 'تعلم اللغات.', titleAccent: 'غير حياتك.', titleAfter: '', description: 'في LingoIn، نمنحك الأدوات والثقة لتتحدث الألمانية، تتعلم بنجاح، وتصنع مستقبلك بكل ثقة.', programs: 'استكشف الدورات', method: 'رؤيتنا ورسالتنا', years: 'سنوات من الخبرة', learners: 'متعلم ناجح', rating: 'رضا المتعلمين', journey: 'مسارك التعليمي', month: 'هذا الشهر', confidence: 'تحدث بثقة', practice: 'برنامج التواصل العملي', progress: 'تقدمك هذا الأسبوع', speaking: 'المحادثة', active: 'جلسة نشطة', vocabulary: 'المفردات', words: '24 كلمة', fluency: 'الطلاقة', level: 'مستوى B2', community: 'مجتمع Lingoin', everyDay: 'نتعلم معاً كل يوم', cardLive: 'مباشر', cardOnline: 'دورة ألمانية أونلاين', groupClass: 'مجموعة · 10–16', liveSession: 'جلسة مباشرة', nextClass: 'الحصة القادمة', sessionTopic: 'المحادثة · الحياة اليومية في ألمانيا', studentsJoined: '5 متعلمين متصلين', joinNow: 'انضم للحصة', cardFormat: 'نظام الدراسة' },
    programs: { kicker: 'اختر طريقك', title: 'دورات مصممة', accent: 'لأهدافك', all: 'عرض كل الدورات', explore: 'استكشف الدورات', pathwayTitle: 'المسار نحو ألمانيا', pathwaySubtitle: 'من الصفر في الألمانية إلى مستقبلك في ألمانيا', testTitle: 'اختبار تحديد المستوى في الألمانية', testSubtitle: 'حدّد مستواك · A1 – C1', cvTitle: 'إنشاء السيرة الذاتية الألمانية (مجانًا)', cvSubtitle: 'التكوين المهني والعمل (DIN 5008)', courses: [{ level: 'Deutsch · A1, A2, B1, B2, C1, B2 Pflege', title: 'اللغة الألمانية', description: 'من المستوى A1 إلى C1، مع التحضير لامتحانات ÖSD و Goethe، بالإضافة إلى المرافقة والتوجيه في مجالات العمل والدراسة والتكوين المهني في ألمانيا.', icon: Globe2, accent: 'amber', tag: 'مسار ألمانيا' }] },
    method: { kicker: 'لماذا Lingoin؟', titleBefore: 'نتعلم اللغة كما', titleAccent: 'نستخدمها', titleAfter: 'في الحياة.', description: 'في Lingoin، نضع الجودة والكفاءة والنجاح الفردي لكل متعلم في قلب اهتمامنا. لا نكتفي بتعليم القواعد، بل نركّز قبل كل شيء على القدرة على استخدام اللغة بثقة واطمئنان في الحياة اليومية والدراسة والعمل. معنا، لن تتعلم من مدرس ذي خبرة طويلة فحسب، بل من مربٍّ يفهم اللغة والتعليم والاحتياجات الفردية للمتعلمين.', items: [{ title: 'ممارسة من اليوم الأول', body: 'تحدث، استمع، وتفاعل في كل حصة.' }, { title: 'مدرسون معتمدون', body: 'خبرة حقيقية وتوجيه قريب منك.' }, { title: 'مسار واضح', body: 'من مستواك الحالي إلى هدفك القادم.' }, { title: 'تعلم يناسب حياتك', body: 'عن بعد من أي مكان – في مجموعات تفاعلية وبإحساس حقيقي بالفصل الدراسي.' }], practical: 'تعلم عملي', confidence: 'ثقة حقيقية' },
    articles: {
      kicker: 'من مكتبة Lingoin',
      titleBefore: 'أفكار تساعدك',
      titleAccent: 'على التقدم',
      all: 'جميع موارد المكتبة',
      read: 'اقرأ الدليل',
      openResource: 'فتح الموقع',
      watchHere: 'شاهد هنا',
      readHere: 'افتح هنا',
      backToList: 'العودة إلى القائمة',
      openOriginal: 'فتح في المتصفح',
      closeLabel: 'إغلاق',
      placementCta: 'اختبار تحديد المستوى في الألمانية (A1–C1)',
      placementDesc: 'اختبر مستواك الحالي في اللغة الألمانية بطريقة تفاعلية خلال دقائق.',
      items: [
        {
          category: 'فيديوهات ومسلسلات',
          title: 'الاستماع إلى الألمانية ومشاهدتها.',
          read: 'مكتبة الفيديو',
          color: 'navy',
          resources: [
            { level: 'A1', title: 'دورة فيديو للألمانية · مستوى A1', subtitle: 'حوارات مبسطة للمبتدئين وتدريب على الاستماع اليومي عبر يوتيوب.', url: 'https://www.youtube.com/watch?v=4-eDoThe6qo' },
            { level: 'A2', title: 'دورة فيديو للألمانية · مستوى A2', subtitle: 'محادثات أساسية ومواقف عملية من الحياة اليومية عبر يوتيوب.', url: 'https://www.youtube.com/watch?v=Lg5P2w_Ro1c' },
            { level: 'B1', title: 'سلسلة فيديو للألمانية · مستوى B1', subtitle: 'ألمانية محكية للمستوى المتوسط لتقوية الفهم والطلاقة عبر يوتيوب.', url: 'https://www.youtube.com/watch?v=LkufozluseI' },
          ],
        },
        {
          category: 'القراءة وتدريب الفهم',
          title: 'اقرأ، افهم، ووسّع رصيدك اللغوي.',
          read: 'تدريب القراءة',
          color: 'teal',
          resources: [
            { level: 'A1', title: 'Fabulang · مستوى A1', subtitle: 'قصص متدرجة بالألمانية مع شرح فوري للمفردات.', url: 'https://www.fabulang.com/fr/de/a1' },
            { level: 'A1', title: 'Lerne Deutsch mit Dani · مستوى A1', subtitle: 'نصوص قصيرة وواضحة مخصصة للمبتدئين في القراءة.', url: 'https://www.lernedeutschmitdani.de/lernmaterial/texte/a1/' },
            { level: 'A1', title: 'Einfach Deutsch Lernen · مستويات A1–A2', subtitle: 'نصوص سهلة لتقوية مهارات القراءة الأساسية.', url: 'https://www.einfachdeutschlernen.com/niveau-a1-a2' },
            { level: 'A2', title: 'Fabulang · مستوى A2', subtitle: 'نصوص قراءة لمستوى A2 مع دعم تفاعلي للمعاني.', url: 'https://www.fabulang.com/fr/de/a2' },
            { level: 'A2', title: 'Lerne Deutsch mit Dani · مستوى A2', subtitle: 'نصوص فهم المقروء لمستوى A2 حول مواضيع يومية.', url: 'https://www.lernedeutschmitdani.de/lernmaterial/texte/a2/' },
            { level: 'A2', title: 'Einfach Deutsch Lernen · قصص A2–B1', subtitle: 'قصص شيقة للانتقال السلس من مستوى A2 إلى B1.', url: 'https://www.einfachdeutschlernen.com/geschichten-a2-b1' },
            { level: 'B1', title: 'Fabulang · مستوى B1', subtitle: 'قصص للمستوى المتوسط لتعزيز الفهم وإثراء الرصيد اللغوي.', url: 'https://www.fabulang.com/fr/de/b1' },
          ],
        },
        {
          category: 'تمارين وأدوات تعلّم',
          title: 'رسّخ معارفك وتدرّب بشكل نشط.',
          read: 'أدوات التدريب',
          color: 'cyan',
          resources: [
            { level: 'A1', title: 'Schubert Verlag · تمارين تفاعلية A1', subtitle: 'تمارين أونلاين في القواعد والمفردات والفهم لمستوى A1.', url: 'https://www.schubert-verlag.de/aufgaben/uebungen_a1/a1_uebungen_index.htm' },
            { level: 'A2', title: 'Schubert Verlag · تمارين تفاعلية A2', subtitle: 'تمارين أونلاين في القواعد والمفردات والفهم لمستوى A2.', url: 'https://www.schubert-verlag.de/aufgaben/uebungen_a2/a2_uebungen_index.htm' },
            { level: 'B1', title: 'Schubert Verlag · تمارين تفاعلية B1', subtitle: 'تمارين أونلاين في القواعد والمفردات والفهم لمستوى B1.', url: 'https://www.schubert-verlag.de/aufgaben/uebungen_b1/b1_uebungen_index.htm' },
            { level: 'B2', title: 'Schubert Verlag · تمارين تفاعلية B2', subtitle: 'تمارين أونلاين في القواعد والمفردات والفهم لمستوى B2.', url: 'https://www.schubert-verlag.de/aufgaben/uebungen_b2/b2_uebungen_index.htm' },
            { level: 'C1', title: 'Schubert Verlag · تمارين تفاعلية C1', subtitle: 'تمارين أونلاين في القواعد والمفردات والفهم لمستوى C1.', url: 'https://www.schubert-verlag.de/aufgaben/uebungen_c1/c1_uebungen_index.htm' },
            { level: 'A1–C1', title: 'DeutschAkademie · تمارين حسب المستوى', subtitle: 'مدرب قواعد مجاني وتمارين تفاعلية مرتبة من A1 إلى C1.', url: 'https://www.deutschakademie.de/online-deutschkurs/nach-level/' },
          ],
        },
      ],
    },
    certificate: { kicker: 'الشهادات ومستويات الإجازة', titleBefore: 'تقدمك،', titleAccent: 'معتمد رسمياً', body: 'كل مستوى تكمله يمنحك شهادة إنجاز من Lingoin — دليل ملموس على تحقيقك يمكنك مشاركته مع أصحاب العمل والجامعات والسفارات.', certTitle: 'شهادة إتمام الدورة', certSubtitle: 'مركز Lingoin لتعليم اللغات', certPresented: 'تشهد هذه الشهادة بإتمام', certStudent: '[ اسم الطالب ]', certLevel: 'اللغة الألمانية · مستوى B1', certDate: 'صادر بتاريخ 15 مارس 2026', certSign: 'محمد الناجمي', certSignTitle: 'المدير الأكاديمي', certId: 'رقم الشهادة: LIN-2026-B1-00482', features: [{ title: 'شهادات وفق المستويات', body: 'كل شهادة تتوافق مع مستويات CECR (A1, A2, B1, B2, C1)، معتمدة من أصحاب العمل والمؤسسات.' }, { title: 'قابلة للتحقق والمشاركة', body: 'كل شهادة لها رقم فريد للتحقق. شاركها على LinkedIn أو مع أصحاب العمل.' }, { title: 'استعداد للامتحانات الرسمية', body: 'دوراتنا تجهزك لامتحانات اللغة الألمانية الرسمية مثل Goethe-Zertifikat وÖSD وTestDaF.' }], noteTitle: 'من الشهادة إلى الفرصة', noteBody: 'شهادة Lingoin ليست مجرد ورقة — إنها دليل على أنك مستعد للخطوة القادمة: أوسبيلدونغ في ألمانيا، قبول جامعي، أو وظيفة جديدة.', cta: 'ابدأ مسار الشهادة' },
    verify: { kicker: 'التحقق من الشهادة', title: 'تحقق من شهادة', subtitle: 'أدخل رقم الشهادة للتأكد من صحتها. يمكن لأصحاب العمل والجامعات والسفارات التحقق من أي شهادة Lingoin فوراً.', placeholder: 'مثال: LIN-2026-B1-00482', button: 'تحقق', searching: 'جارٍ البحث...', validTitle: 'تم التحقق من الشهادة', validBadge: 'صالحة', revokedTitle: 'شهادة ملغاة', revokedBody: 'هذه الشهادة لم تعد صالحة. يرجى التواصل معنا لمزيد من المعلومات.', notFoundTitle: 'الشهادة غير موجودة', notFoundBody: 'لا توجد شهادة بهذا الرقم. تحقق من الرقم وحاول مرة أخرى، أو تواصل معنا إذا كنت تعتقد أنه خطأ.', studentLabel: 'الطالب', languageLabel: 'اللغة', levelLabel: 'المستوى', courseLabel: 'الدورة', dateLabel: 'تاريخ الإصدار', idLabel: 'رقم الشهادة', tryAnother: 'تحقق من شهادة أخرى', hint: 'جرّب: LIN-2026-B1-00482' },
    about: { kicker: 'أكاديمية تعليم اللغة الألمانية عن بعد', titleBefore: 'من', titleAccent: 'نحن', subtitle: 'إشراف أكاديمي، كفاءة معتمدة في تدريس اللغة الألمانية، وخبرة تزيد عن 15 سنة داخل ألمانيا وخارجها.' },
    teacherProfile: {
      title: 'Lingoin بإشراف الأستاذ محمد الناجِمي',
      subtitle: 'المؤهلات والخبرات الأكاديمية والمهنية',
      paragraphs: [
        ['أستاذ متخصص في تعليم اللغة الألمانية لكافة المستويات، بخبرة تزيد عن 15 سنة.'],
        [
          'مدرّس لغة ألمانية معتمد من المكتب الاتحادي الألماني للهجرة واللاجئين BAMF وأستاذ سابق في وزارة التعليم الألمانية بولاية Nordrhein-Westfalen.',
        ],
        [
          'خريج جامعة بيليفيلد بألمانيا Universität Bielefeld وحاصل على شهادة الماستر في تخصص اللغة الألمانية كلغة أجنبية M.A. DaF/DaZ.',
        ],
      ],
      quote: '« أضع هذه الخبرة الأكاديمية والعملية لمساعدة الطلاب على إتقان اللغة الألمانية وتحقيق أهدافهم الدراسية والمهنية بثقة. »',
      signature: 'الأستاذ محمد الناجِمي ، المؤسس والمدير الأكاديمي',
      photoName: 'الأستاذ محمد الناجِمي',
      photoRole: 'أستاذ اللغة الألمانية كلغة أجنبية · جامعة بيليفيلد',
      stats: [
        { value: '+15', label: 'سنة خبرة' },
        { value: 'NRW', label: 'أستاذ سابق' },
        { value: 'ماستر', label: 'DaF · بيليفيلد' },
      ],
    },
    booking: { kicker: 'مرحباً بك في Lingoin', title: 'ابدأ الآن واختر دورتك الألمانية عبر الإنترنت', subtitle: 'دوراتنا', selected: 'دوراتنا', schedule: 'من الإثنين إلى الجمعة: ساعتان', priceLabel: 'السعر لكل متعلم (دورة جماعية)', packages: [{ name: 'دورة الألمانية من A1 إلى B1', price: '800 درهم (80 €)', duration: 'الشهر', badge: 'الأكثر طلباً' }, { name: 'دورة الألمانية B2', price: '800 درهم (80 €)', duration: 'الشهر', badge: 'موصى به' }, { name: 'دورة B2 للتمريض عبر الإنترنت (B2 Pflege)', price: '800 درهم (80 €)', duration: 'الشهر' }, { name: 'التدريب لامتحان ÖSD-B1 أو -B2', price: '800 درهم (80 €)', duration: 'الشهر' }, { name: 'الوصول إلى ألمانيا', subtitle: 'الاستقرار والاندماج – دورة أونلاين' }], cohort: 'تنطلق المجموعات عند تأكيد تسجيل 5 متعلمين متوافقين على الأقل.', fullName: 'الاسم الكامل', phone: 'رقم الهاتف (واتساب)', language: 'دورة اللغة الألمانية', courseOptions: [{ value: 'deutschkurs_a1_b1', label: 'دورة الألمانية من A1 إلى B1' }, { value: 'deutschkurs_b1_b2', label: 'دورة الألمانية B2' }, { value: 'b1_b2_pruefungsvorbereitung', label: 'دورة B2 للتمريض عبر الإنترنت (B2 Pflege)' }, { value: 'modul_training', label: 'التدريب لامتحان ÖSD-B1 أو -B2' }, { value: 'ankommen_in_deutschland', label: 'الوصول إلى ألمانيا · الاستقرار والاندماج – دورة أونلاين' }], level: 'مستواك الحالي', time: 'الوقت المفضل للحصة', email: 'البريد الإلكتروني', notes: 'ملاحظات أو أهداف (اختياري)', notePlaceholder: 'مثال: أريد الاستعداد لامتحان Goethe B1 أو للتكوين المهني في ألمانيا', submit: 'احجز دورتي', or: 'أو', whatsapp: 'احجز مباشرة عبر واتساب', success: 'تم حفظ طلبك. سيتواصل معك فريقنا قريباً.', error: 'تعذر حفظ طلبك. حاول مرة أخرى أو استخدم واتساب.', missing: 'يرجى إدخال الاسم والهاتف والبريد الإلكتروني والدورة والمستوى والوقت المفضل.', humanVerifyMissing: 'يرجى إتمام التحقق «تحقق من أنك إنسان» قبل الإرسال.', feedback: { successTitle: 'تم تأكيد طلب التسجيل بنجاح', successBody: 'تم إرسال طلبك بنجاح. سيقوم فريقنا بمراجعة بياناتك والتواصل معك قريباً عبر واتساب أو البريد الإلكتروني لتأكيد موعد دورتك.', successCourseLabel: 'الدورة المختارة', successClose: 'حسناً', errorTitle: 'تعذر إرسال الطلب', errorBody: 'لم نتمكن من إرسال طلبك في الوقت الحالي. يرجى المحاولة مرة أخرى أو التواصل معنا مباشرة عبر واتساب لحجز مقعدك.', errorRetry: 'حاول مرة أخرى', errorWhatsapp: 'احجز عبر واتساب', warningTitle: 'يرجى مراجعة الاستمارة' }, levels: ['اختر...', 'مبتدئ', 'المستوى A1', 'المستوى A2', 'المستوى B1', 'المستوى B2'], times: ['اختر...', '09:30 – 11:30', '14:30 – 16:30', '17:30 – 19:30', '18:30 – 20:30', '19:00 – 21:00', '20:00 – 22:00'] },
    proof: { kicker: 'أكثر من دورة لغة', titleBefore: 'مسار واضح من', titleAccent: 'التعلم إلى الفرصة', body: 'يجمع Lingoin بين الممارسة المباشرة، والتوجيه المتخصص، والموارد العملية حتى ترتبط كل حصة بخطوتك القادمة في ألمانيا.', benefits: [{ title: 'مجموعات تفاعلية', body: 'من 10 إلى 16 متعلماً كحد أقصى لضمان التفاعل والاهتمام الفردي بكل طالب.' }, { title: 'تأطير معتمد', body: 'أساتذة يفهمون امتحانات Goethe وÖSD، والمسار المهني، وأهداف الهجرة.' }, { title: 'تقدم يمكنك رؤيته', body: 'خطة عملية تنقلك من مستواك الحالي إلى محطتك القادمة.' }], pathwaysTitle: 'اختر المستقبل الذي تبنيه', pathwaysAccent: 'الآن', pathways: [{ title: 'شهادات اللغة الألمانية', body: 'الاستعداد لامتحانات Goethe-Zertifikat وÖSD وTestDaF.', icon: Award }, { title: 'الأوسبيلدونغ والعمل في ألمانيا', body: 'الألمانية لقطاعات الصحة وتقنية المعلومات والهندسة والتكوين المهني.', icon: BriefcaseBusiness }, { title: 'دورات الألمانية A1, A2, B1, B2, C1, B2 Pflege', body: 'حصص جماعية مباشرة ومنظمة من التأسيس حتى الإتقان.', icon: CalendarDays }] },
    serviceDetails: {
      sectionKicker: 'التكوين اللغوي والمواكبة',
      sectionTitleBefore: 'خدماتنا',
      sectionTitleAccent: '',
      sectionSubtitle: 'دروس مباشرة في اللغة الألمانية ومواكبة أكاديمية ومهنية متكاملة لتحقيق أهدافك في ألمانيا.',
      teachingKicker: 'التكوين اللغوي',
      teachingTitle: 'خدماتنا في مجال تعليم اللغة الألمانية',
      teachingItems: [
        'تقديم دروس مباشرة عبر الإنترنت بأساليب تعليمية حديثة وتفاعلية.',
        'دورات مخصصة حسب المستوى والاحتياجات الفردية لكل متعلم.',
        'التحضير لاجتياز امتحانات اللغة الألمانية المعتمدة.',
        'التدريب المكثف على مهارات المحادثة والكتابة والاستماع والقراءة.',
        'المواكبة الفردية والتقييم المستمر لمستوى تقدم المتعلمين.',
        'إعداد المتعلمين للاندماج اللغوي والثقافي في ألمانيا.',
        'مواد تعليمية مضمّنة (Kursmaterialien inklusive).',
      ],
      consultingKicker: 'التوجيه والإرشاد',
      consultingTitle: 'الاستشارة والتوجيه والمواكبة',
      consultingItems: [
        'تقديم الاستشارات والتوجيه في مجال تعلم اللغة الألمانية.',
        'المساعدة في اختيار المسارات التعليمية والتكوينية المناسبة في ألمانيا.',
        'المساعدة في إيجاد عقود التكوين المهني وعقود العمل.',
        'التوجيه بشأن التسجيل في الجامعات والمؤسسات التعليمية الألمانية.',
        'تقديم الدعم اللغوي والتحضير للمقابلات المهنية.',
        'التعريف بالثقافة الألمانية ومتطلبات الحياة المهنية والدراسية في ألمانيا.',
        'المساعدة في إعداد ملف التأشيرة وترجمة الوثائق.',
      ],
    },
    visionMission: {
      kicker: 'قيمنا وأهدافنا',
      title: 'رؤيتنا ورسالتنا',
      items: [
        'تقديم تعليم لغوي احترافي يجمع بين الكفاءة الأكاديمية والخبرة الميدانية.',
        'اعتماد أساليب تعليمية مبسطة، فعالة وقريبة من احتياجات المتعلمين.',
        'مرافقة كل متعلم لتحقيق أهدافه التعليمية والمهنية.',
        'جعل تعلم اللغة الألمانية جسراً نحو فرص جديدة للدراسة والعمل والتطور الشخصي.',
      ],
    },
    partners: {
      kicker: 'شراكات وتعاون',
      title: 'بالتعاون مع',
      subtitle: 'بالتعاون مع مراكز امتحانات معترف بها ومؤسسات تعليمية ومهنية.',
      alt: 'شعارات الشركاء: ÖSD Prüfungszentrum وSBC وOGS وAlmanassik وHestermann',
    },
    contact: { kicker: 'خطوتك الأولى تبدأ هنا', titleBefore: 'جاهز تفتح لنفسك', titleAccent: 'أبواباً جديدة؟', description: 'اترك لنا بياناتك، وسيتواصل معك فريق Lingoin لنساعدك على اختيار دورة اللغة الألمانية الأنسب لهدفك.', name: 'الاسم الكامل', email: 'البريد الإلكتروني', phone: 'الهاتف أو واتساب', language: 'دورة اللغة الألمانية', message: 'حدثنا عن هدفك', languageOptions: { en: 'الإنجليزية', fr: 'الفرنسية', de: 'الألمانية', ar: 'العربية' }, placeholder: 'بريدك الإلكتروني', button: 'حفظ طلبي', join: 'انضم إلينا', whatsapp: 'تواصل عبر واتساب', success: 'شكراً — تم حفظ طلبك. سيتواصل معك فريقنا قريباً.', error: 'تعذر حفظ طلبك. حاول مرة أخرى أو استخدم واتساب.', required: 'يرجى إدخال الاسم والبريد الإلكتروني والهاتف.' },
    footer: { description: 'نرافقك في رحلة تعلم اللغة الألمانية، لنصنع معاً فرصاً أكبر ومستقبلاً أوسع.', quick: 'روابط سريعة', programs: 'الدورات', contact: 'تواصل معنا', nav: ['الدورات', 'المكتبة التعليمية', 'خدماتنا', 'الأسئلة الشائعة'], courseNames: ['الألمانية'], email: 'info@lingo-in.com', locations: ['مكناس، المغرب', 'بيليفيلد، ألمانيا'], phones: ['+49 176 86192579', '+212 708 634 694'], copyright: '© 2026 Lingoin أكاديمية تعليم اللغة الألمانية عن بعد. كل الحقوق محفوظة.', developedBy: 'تم التطوير والتصميم بواسطة', privacy: 'سياسة الخصوصية', terms: 'الشروط والأحكام' },
    faq: {
      kicker: 'الأسئلة الشائعة',
      titleBefore: 'كل ما تحتاج',
      titleAccent: 'معرفته',
      subtitle: 'لديك استفسارات حول دورات الألمانية أونلاين، المستويات، الامتحانات، أو التحضير للأوسبيلدونغ؟ إليك إجابات عن أبرز الأسئلة المتكررة.',
      items: [
        {
          q: 'ما هي وسائل وطرق الدفع المتاحة للتسجيل في الدورات؟',
          a: 'نوفر خيارات دفع بسيطة وميسرة: تحويل بنكي مباشر (Umnia Bank)، أو إيداع نقدي عبر وكالات Cash Plus أو Wafacash في جميع أنحاء المغرب، أو تحويل دولي عبر Western Union و MoneyGram.',
        },
        {
          q: 'كيف وأين تُقام الحصص المباشرة أونلاين، وماذا أحتاج للحضور؟',
          a: 'جميع حصصنا هي جلسات تفاعلية ومباشرة تُعقد عبر Zoom مع الأستاذ. تحتاج فقط إلى جهاز لوحي أو حاسوب واتصال بالإنترنت للانضمام بكل راحة من أي مدينة في المغرب أو من الخارج.',
        },
        {
          q: 'كم عدد الطلاب في كل مجموعة، ومتى تبدأ الدورات؟',
          a: 'تضم جميع مجموعاتنا من 10 إلى 16 طلاب كحد أقصى لضمان متسع وافر من وقت التحدث والملاحظات الفردية. يتم تأكيد مواعيد انطلاق الأفواج بمجرد تسجيل 5 طلاب متوافقين على الأقل في نفس المستوى.',
        },
        {
          q: 'هل الشهادات معترف بها في ألمانيا والنمسا وسويسرا؟',
          a: 'نعم! دوراتنا تجهزك بتمعن لامتحانات رسمية معترف بها دولياً مثل Goethe-Zertifikat وÖSD وTestDaF، وهي معتمدة بالكامل لتأشيرات اللجوء والدراسة والعمل والأوسبيلدونغ.',
        },
        {
          q: 'ما هي أسعار ومدد الدورات التدريبية؟',
          a: 'معظم الباقات الشهرية العامة والتحضير للامتحانات تبلغ 800 درهم (80 €) شهرياً، وتشمل جميع المواد.',
        },
        {
          q: 'ما هي مدة الرد على طلبات التسجيل، وماذا أفعل إذا لم أتلقَّ رداً؟',
          a: 'يرد فريقنا عادةً على جميع طلبات التسجيل خلال 24 ساعة. في حال لم تتلقَّ رداً خلال 24 ساعة، يُرجى إرسال طلب جديد أو التواصل معنا مباشرة عبر واتساب (‎+49 176 86192579) أو عبر البريد الإلكتروني (info@lingo-in.com).',
        },
        {
          q: 'كيف أعرف مستواي الحالي في اللغة الألمانية؟',
          a: 'يمكنك إجراء اختبار تحديد المستوى التفاعلي المكون من 35 سؤالاً (A1–C1) مباشرة على منصتنا لتقييم مستواك بدقة فوراً والحصول على تحليل مفصل.',
        },
        {
          q: 'هل تستطيع Lingoin مساعدتي في الأوسبيلدونغ أو مساري المهني بألمانيا؟',
          a: 'بالتأكيد! يشرف الأستاذ محمد الناجِمي وفريقنا الأكاديمي على مرافقتك من الصفر وحتى اجتياز امتحانات B1/B2، امتحان الألمانية للتمريض (B2 Pflege)، والاستعداد لمقابلة العمل والتكوين المهني.',
        },
        {
          q: 'هل أحصل على شهادة متابعة الدروس؟',
          a: 'نعم! تمنح المدرسة شهادة متابعة الدروس لكل طالب مسجّل يواظب على حضور حصصه بانتظام؛ حيث يمكن الاستفادة منها في تعزيز السيرة الذاتية أو تقديمها كوثيقة إثبات لدى الجهات والمصالح المختصة.',
        },
        {
          q: 'هل الدروس مخصصة للكبار فقط؟',
          a: 'نعم، برامجنا التعليمية مصممة حاليًا للكبار والبالغين فقط (ابتداءً من سن 16 عامًا)، وذلك لتتناسب مع احتياجاتهم الدراسية والمهنية.',
        },
      ],
    },
    packages: { kicker: 'الباقات', title: 'اختر الباقة', accent: 'التي تناسبك', subtitle: 'جميع الباقات تشمل حصصاً مباشرة مع الأستاذ، مواد تعليمية، والوصول إلى مجتمع التعلم. من 10 إلى 16 متعلماً كحد أقصى.', perStudent: 'لكل متعلم', popular: 'الأكثر طلباً', cta: 'اختر هذه الباقة', items: [
      { name: 'دورة الألمانية من A1 إلى B1', price: '800 درهم (80 €)', duration: 'الشهر', badge: 'الأكثر طلباً', features: ['حصتان جماعيتان / أسبوع', 'مواد تعليمية مضمّنة', 'ممارسة المحادثة والاستماع', 'الوصول إلى مجتمع التعلم'] },
      { name: 'دورة الألمانية B2', price: '800 درهم (80 €)', duration: 'الشهر', badge: 'موصى به', features: ['3 حصص جماعية / أسبوع', 'مواد تعليمية مضمّنة', 'ورش القواعد والمفردات', 'تتبع شخصي للتقدم'] },
      { name: 'دورة B2 للتمريض عبر الإنترنت (B2 Pflege)', price: '800 درهم (80 €)', duration: 'الشهر', features: ['5 حصص جماعية / أسبوع', 'مواد تعليمية مضمّنة', 'تدريب مكثف على الامتحان', 'دعم واتساب ذو أولوية'] },
      { name: 'التدريب لامتحان ÖSD-B1 أو -B2', price: '800 درهم (80 €)', duration: 'الشهر', features: ['حصص كتابة أو محادثة مخصصة', 'مواد تعليمية مضمّنة', 'تصحيحات وتعليقات مفصلة', 'تدريب مركز على المهارات'] },
      { name: 'الوصول إلى ألمانيا', subtitle: 'الاستقرار والاندماج – دورة أونلاين', features: ['الاستقرار والحياة اليومية في ألمانيا', 'مواد تعليمية مضمّنة', 'توجيه ثقافي واجتماعي للاندماج', 'حصص عملية عبر الإنترنت'] },
    ] },
  },
};

function ScrollProgress() {
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? Math.min((window.scrollY / max) * 100, 100) : 0);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  return <div className="scroll-progress" aria-hidden="true"><div className="scroll-progress-bar" style={{ width: `${progress}%` }} /></div>;
}

function StatCounter({ value, prefix = '', suffix = '', decimals = 0 }: { value: number; prefix?: string; suffix?: string; decimals?: number }) {
  const ref = useRef<HTMLElement>(null);
  const [display, setDisplay] = useState(0);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let raf = 0;
    const observer = new IntersectionObserver((entries) => {
      if (!entries[0].isIntersecting) return;
      observer.disconnect();
      const start = performance.now();
      const duration = 1500;
      const tick = (now: number) => {
        const progress = Math.min((now - start) / duration, 1);
        setDisplay(value * (1 - Math.pow(1 - progress, 3)));
        if (progress < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    }, { threshold: 0.5 });
    observer.observe(el);
    return () => { observer.disconnect(); cancelAnimationFrame(raf); };
  }, [value]);
  return <strong ref={ref} className="block text-2xl text-white">{prefix}{display.toLocaleString('en-US', { minimumFractionDigits: decimals, maximumFractionDigits: decimals })}{suffix}</strong>;
}

function HeadingUnderlineAccent({
  variant = 'light',
  size = 'default',
  widthPx = null,
  className = '',
}: {
  variant?: 'light' | 'dark';
  size?: 'default' | 'compact';
  widthPx?: number | null;
  className?: string;
}) {
  const gradId = `lingoin-underline-grad-${variant}-${size}`;
  const glowGradId = `lingoin-underline-glow-${variant}-${size}`;
  const pathD = 'M 3 12.0 C 110 12.3, 218 11.8, 268 9.8 C 292 8.7, 307 6.3, 317 3.2';
  const heightClass = size === 'compact' ? 'h-[11px] sm:h-[13px]' : 'h-[13px] sm:h-[15px]';
  const strokeWidth = size === 'compact' ? '3.8' : '4.4';

  return (
    <div
      dir="ltr"
      aria-hidden="true"
      style={widthPx ? { width: `${widthPx}px`, maxWidth: '100%' } : undefined}
      className={`pointer-events-none relative select-none rtl:scale-x-[-1] ${widthPx ? '' : 'w-full'} ${heightClass} ${className}`}
    >
      <svg
        viewBox="0 0 320 16"
        preserveAspectRatio="none"
        className={`absolute inset-0 h-full w-full overflow-visible blur-[5px] ${
          variant === 'dark' ? 'opacity-45' : 'opacity-30'
        }`}
      >
        <defs>
          <linearGradient id={glowGradId} gradientUnits="userSpaceOnUse" x1="3" y1="0" x2="317" y2="0">
            <stop offset="0%" stopColor={variant === 'dark' ? '#64748b' : '#111827'} />
            <stop offset="50%" stopColor="#ef4444" />
            <stop offset="100%" stopColor="#fbbf24" />
          </linearGradient>
        </defs>
        <path
          d={pathD}
          fill="none"
          stroke={`url(#${glowGradId})`}
          strokeWidth={size === 'compact' ? '6' : '7'}
          strokeLinecap="round"
        />
      </svg>

      <svg
        viewBox="0 0 320 16"
        preserveAspectRatio="none"
        className="relative h-full w-full overflow-visible"
      >
        <defs>
          <linearGradient id={gradId} gradientUnits="userSpaceOnUse" x1="3" y1="0" x2="317" y2="0">
            <stop offset="0%" stopColor="#090d16" />
            <stop offset="28%" stopColor="#1f2937" />
            <stop offset="44%" stopColor="#dc2626" />
            <stop offset="64%" stopColor="#ef4444" />
            <stop offset="80%" stopColor="#f59e0b" />
            <stop offset="100%" stopColor="#facc15" />
          </linearGradient>
        </defs>
        <path
          d={pathD}
          fill="none"
          stroke={`url(#${gradId})`}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}

function FittedFlagHeading({
  text,
  direction,
  maxWidthClass,
  variant = 'dark',
}: {
  text: string;
  direction: 'ltr' | 'rtl';
  maxWidthClass: string;
  variant?: 'dark' | 'light';
}) {
  const headingRef = useRef<HTMLHeadingElement | null>(null);
  const [lineWidth, setLineWidth] = useState<number | null>(null);

  useLayoutEffect(() => {
    const el = headingRef.current;
    if (!el) return;

    let rafId = 0;
    const measure = () => {
      const target = headingRef.current;
      if (!target) return;
      const textNode = Array.from(target.childNodes).find((node) => node.nodeType === Node.TEXT_NODE);
      if (!textNode || !textNode.textContent?.trim()) {
        setLineWidth(null);
        return;
      }

      const range = document.createRange();
      range.selectNodeContents(textNode);
      const rects = Array.from(range.getClientRects()).filter((rect) => rect.width > 0.5 && rect.height > 0.5);
      if (rects.length === 0) {
        setLineWidth(null);
        return;
      }

      const elRect = target.getBoundingClientRect();
      const lastLineTop = Math.max(...rects.map((rect) => rect.top));
      const lastLineRects = rects.filter((rect) => Math.abs(rect.top - lastLineTop) < 6);
      const minLeft = Math.min(...lastLineRects.map((rect) => rect.left));
      const maxRight = Math.max(...lastLineRects.map((rect) => rect.right));
      const measured = direction === 'rtl' ? elRect.right - minLeft : maxRight - elRect.left;

      if (Number.isFinite(measured) && measured > 12) {
        setLineWidth(Math.min(Math.ceil(measured), Math.ceil(elRect.width)));
      } else {
        setLineWidth(null);
      }
    };

    measure();
    rafId = requestAnimationFrame(measure);

    const resizeObserver = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(measure) : null;
    resizeObserver?.observe(el);

    let cancelled = false;
    document.fonts?.ready.then(() => {
      if (!cancelled) measure();
    });

    return () => {
      cancelled = true;
      cancelAnimationFrame(rafId);
      resizeObserver?.disconnect();
    };
  }, [text, direction, maxWidthClass]);

  return (
    <div className={`mt-2.5 inline-block max-w-full ${maxWidthClass}`}>
      <h3
        ref={headingRef}
        className={`text-balance text-2xl font-extrabold leading-snug sm:text-[1.75rem] ${
          variant === 'light' ? 'text-black' : 'text-white'
        }`}
      >
        {text}
      </h3>
      <div className="mt-1.5">
        <HeadingUnderlineAccent variant={variant} widthPx={lineWidth} />
      </div>
    </div>
  );
}

function getInPlatformEmbedUrl(url: string): { embedUrl: string; kind: 'video' | 'web' } | null {
  try {
    const parsed = new URL(url);
    if (parsed.hostname.includes('youtube.com')) {
      const videoId = parsed.searchParams.get('v');
      if (videoId) {
        return {
          embedUrl: `https://www.youtube.com/embed/${encodeURIComponent(videoId)}?autoplay=1&rel=0`,
          kind: 'video',
        };
      }
    }
    if (parsed.hostname.includes('youtu.be')) {
      const videoId = parsed.pathname.replace(/^\//, '');
      if (videoId) {
        return {
          embedUrl: `https://www.youtube.com/embed/${encodeURIComponent(videoId)}?autoplay=1&rel=0`,
          kind: 'video',
        };
      }
    }
    if (
      parsed.hostname.includes('fabulang.com') ||
      parsed.hostname.includes('einfachdeutschlernen.com')
    ) {
      return { embedUrl: url, kind: 'web' };
    }
    return null;
  } catch {
    return null;
  }
}

const SHOW_CERTIFICATE_SECTIONS = false;

function App() {
  const [language, setLanguage] = useState<Language>('en');
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('programs');
  const [menuOpen, setMenuOpen] = useState(false);
  const [showGermanTest, setShowGermanTest] = useState(
    () => window.location.pathname === '/test' || new URLSearchParams(window.location.search).get('test') === '1',
  );
  const [showGermanPathway, setShowGermanPathway] = useState(
    () => window.location.pathname === '/pathway' || new URLSearchParams(window.location.search).get('view') === 'pathway',
  );
  const [showCvBuilder, setShowCvBuilder] = useState(
    () => window.location.pathname === '/cv' || new URLSearchParams(window.location.search).get('view') === 'cv',
  );
  const [showPolicy, setShowPolicy] = useState<'privacy' | 'terms' | null>(null);
  const [activeGuideIndex, setActiveGuideIndex] = useState<number | 'all' | null>(null);
  const [activeResource, setActiveResource] = useState<{ resource: LibraryResource; guideIndex: number } | null>(null);
  const pendingScrollIdRef = useRef<string | null>(null);
  const headerRef = useRef<HTMLElement | null>(null);
  const navLockUntilRef = useRef<number>(0);
  const [heroBgFailed, setHeroBgFailed] = useState(false);
  const [skylineBgFailed, setSkylineBgFailed] = useState(false);
  const [onlineCourseImgFailed, setOnlineCourseImgFailed] = useState(false);
  const copy = copies[language];
  const ForwardArrow = copy.direction === 'rtl' ? ArrowLeft : ArrowRight;
  const germanOnline = germanOnlineCopy[language];
  const [selectedPackage, setSelectedPackage] = useState('essential');
  const [form, setForm] = useState({ name: '', phone: '', language: 'deutschkurs_a1_b1', currentLevel: '', classTime: '', emailAddress: '', message: '' });
  const [honeypot, setHoneypot] = useState('');
  const [humanVerified, setHumanVerified] = useState(false);
  const [turnstileToken, setTurnstileToken] = useState<string | null>(null);
  const [humanResetSignal, setHumanResetSignal] = useState(0);
  const formLoadedAtRef = useRef<number>(Date.now());
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitMessage, setSubmitMessage] = useState<'success' | 'missing' | 'human' | 'error' | null>(null);
  const [statusPopup, setStatusPopup] = useState<'success' | 'error' | null>(null);
  const [lastSubmittedSummary, setLastSubmittedSummary] = useState<{ name: string; course: string; time: string } | null>(null);
  const [verifyId, setVerifyId] = useState('');
  const [verifyResult, setVerifyResult] = useState<'idle' | 'searching' | 'valid' | 'not_found' | 'revoked' | 'error'>('idle');
  const [verifyData, setVerifyData] = useState<{ student_name: string; language: string; level: string; course_name: string; issue_date: string; certificate_id: string; status: string } | null>(null);
  const setCurrentLanguage = (nextLanguage: Language) => {
    setForm((current) => {
      const levelIdx = copies[language].booking.levels.indexOf(current.currentLevel);
      const timeIdx = copies[language].booking.times.indexOf(current.classTime);
      return {
        ...current,
        currentLevel: levelIdx > 0 ? copies[nextLanguage].booking.levels[levelIdx] ?? '' : current.currentLevel,
        classTime: timeIdx > 0 ? copies[nextLanguage].booking.times[timeIdx] ?? '' : current.classTime,
      };
    });
    setLanguage(nextLanguage);
    setMenuOpen(false);
  };
  const updateForm = (field: keyof typeof form, value: string) => { setForm((current) => ({ ...current, [field]: value })); setSubmitMessage(null); };
  const getSelectedPackageSummary = () => {
    const selectedCourseLabel =
      copy.booking.courseOptions.find((option) => option.value === form.language)?.label ?? form.language;
    const activePkgKey = (courseValueToPackage[form.language] ?? selectedPackage) as PackageKey;
    const activePkgIndex = packageKeys.indexOf(activePkgKey);
    const activePkgDetails = activePkgIndex >= 0 ? copy.booking.packages[activePkgIndex] : undefined;
    return activePkgDetails?.price && activePkgDetails?.duration
      ? `${selectedCourseLabel} — ${activePkgDetails.price} / ${activePkgDetails.duration}`
      : selectedCourseLabel;
  };
  const buildWhatsAppBookingUrl = () => {
    const whatsappGreetingByLang: Record<Language, string> = {
      en: 'Hello Lingoin team, I would like to book an online German course. Here are my details:',
      fr: 'Bonjour l’équipe Lingoin, je souhaite réserver un cours d’allemand en ligne. Voici mes informations :',
      de: 'Hallo liebes Lingoin-Team, ich möchte gerne einen Online-Deutschkurs buchen. Hier sind meine Angaben:',
      ar: 'مرحباً فريق Lingoin، أرغب في حجز دورة اللغة الألمانية عن بعد. إليكم بياناتي:',
    };
    const lines = [
      whatsappGreetingByLang[language],
      '',
      `${copy.booking.language}: ${getSelectedPackageSummary()}`,
      form.currentLevel ? `${copy.booking.level}: ${form.currentLevel}` : '',
      form.classTime ? `${copy.booking.time}: ${form.classTime}` : '',
      form.name.trim() ? `${copy.booking.fullName}: ${form.name.trim()}` : '',
      form.phone.trim() ? `${copy.booking.phone}: ${form.phone.trim()}` : '',
      form.emailAddress.trim() ? `${copy.booking.email}: ${form.emailAddress.trim()}` : '',
      form.message.trim() ? `${copy.booking.notes}: ${form.message.trim()}` : '',
    ].filter((line, index) => index < 2 || line.length > 0);
    return `https://wa.me/4917686192579?text=${encodeURIComponent(lines.join('\n'))}`;
  };
  const handleJoinSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (honeypot.trim().length > 0) {
      // Silently ignore automated bot fills caught by honeypot
      return;
    }

    const trimmedName = form.name.trim();
    const trimmedPhone = form.phone.trim();
    const trimmedEmail = form.emailAddress.trim();
    const trimmedMessage = form.message.trim();

    if (
      trimmedName.length < 2 ||
      trimmedPhone.length < 5 ||
      trimmedEmail.length < 5 ||
      !form.language ||
      !form.currentLevel ||
      !form.classTime
    ) {
      setSubmitMessage('missing');
      return;
    }

    const elapsedMs = Date.now() - formLoadedAtRef.current;
    if (!humanVerified || !turnstileToken || elapsedMs < 1500) {
      setSubmitMessage('human');
      return;
    }

    setIsSubmitting(true);
    setSubmitMessage(null);
    setStatusPopup(null);
    const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
    const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;
    const packageSummary = getSelectedPackageSummary();

    try {
      let { error } = await supabase.from('join_us_submissions').insert({
        name: trimmedName.slice(0, 120),
        email: trimmedEmail.slice(0, 254),
        phone: trimmedPhone.slice(0, 40),
        language,
        package_name: packageSummary,
        current_level: form.currentLevel || null,
        class_time: form.classTime || null,
        message: trimmedMessage.slice(0, 2000),
      });

      if (error) {
        const errorText = `${error.message ?? ''} ${error.details ?? ''}`.toLowerCase();
        const isMissingColumnError =
          error.code === 'PGRST204' ||
          error.code === '42703' ||
          errorText.includes('package_name') ||
          errorText.includes('current_level') ||
          errorText.includes('class_time');

        if (isMissingColumnError) {
          const fallbackMessage = [
            `Course: ${packageSummary}`,
            `Level: ${form.currentLevel}`,
            `Preferred time: ${form.classTime}`,
            trimmedMessage ? `Notes: ${trimmedMessage}` : '',
          ]
            .filter(Boolean)
            .join(' | ')
            .slice(0, 2000);

          const fallbackResult = await supabase.from('join_us_submissions').insert({
            name: trimmedName.slice(0, 120),
            email: trimmedEmail.slice(0, 254),
            phone: trimmedPhone.slice(0, 40),
            language,
            message: fallbackMessage,
          });
          error = fallbackResult.error;
        }
      }

      const emailPayload = JSON.stringify({
        name: trimmedName,
        email: trimmedEmail,
        phone: trimmedPhone,
        language: languageNames[language],
        academyTagline: copy.nav.tagline,
        packageName: packageSummary,
        currentLevel: form.currentLevel || null,
        classTime: form.classTime || null,
        message: trimmedMessage,
        submittedAt: new Date().toISOString(),
        website: honeypot,
        turnstileToken,
        formDurationMs: elapsedMs,
      });

      const localEmailResponse = await fetch('/api/send-booking-email', {
        method: 'POST',
        cache: 'no-store',
        headers: {
          'Content-Type': 'application/json',
        },
        body: emailPayload,
      }).catch(() => null);

      const localIsJson = localEmailResponse?.headers.get('content-type')?.includes('application/json') ?? false;
      const localBody = localIsJson
        ? ((await localEmailResponse!.json().catch(() => null)) as { success?: boolean; error?: string } | null)
        : null;
      let emailDelivered = Boolean(localEmailResponse?.ok && localBody?.success);

      let edgeAttempted = false;
      if (!emailDelivered && supabaseUrl && supabaseAnonKey) {
        edgeAttempted = true;
        const edgeEmailResponse = await fetch(`${supabaseUrl}/functions/v1/send-booking-email`, {
          method: 'POST',
          cache: 'no-store',
          headers: {
            'Content-Type': 'application/json',
            apikey: supabaseAnonKey,
            Authorization: `Bearer ${supabaseAnonKey}`,
          },
          body: emailPayload,
        }).catch(() => null);
        const edgeBody = edgeEmailResponse
          ? ((await edgeEmailResponse.json().catch(() => null)) as { success?: boolean } | null)
          : null;
        emailDelivered = Boolean(edgeEmailResponse?.ok && (edgeBody?.success ?? true));
      }

      const emailEndpointResponded = localIsJson || edgeAttempted;
      const hasRealBackend = Boolean((supabaseUrl && supabaseAnonKey) || localIsJson);
      if (
        !hasRealBackend ||
        (emailEndpointResponded && !emailDelivered) ||
        (import.meta.env.PROD && !emailDelivered) ||
        (error && !emailDelivered)
      ) {
        console.error('Booking submission failed:', { error, emailDelivered, localStatus: localEmailResponse?.status, localBody });
        if (emailEndpointResponded && !emailDelivered) {
          setHumanVerified(false);
          setTurnstileToken(null);
          setHumanResetSignal((n) => n + 1);
          formLoadedAtRef.current = Date.now();
        }
        setSubmitMessage('error');
        setStatusPopup('error');
        return;
      }

      setLastSubmittedSummary({
        name: trimmedName,
        course: packageSummary,
        time: form.classTime,
      });
      setSelectedPackage('essential');
      setForm({
        name: '',
        phone: '',
        language: 'deutschkurs_a1_b1',
        currentLevel: '',
        classTime: '',
        emailAddress: '',
        message: '',
      });
      setHoneypot('');
      setHumanVerified(false);
      setTurnstileToken(null);
      setHumanResetSignal((n) => n + 1);
      formLoadedAtRef.current = Date.now();
      setSubmitMessage('success');
      setStatusPopup('success');
    } catch (err) {
      console.error('Booking submission exception:', err);
      setSubmitMessage('error');
      setStatusPopup('error');
    } finally {
      setIsSubmitting(false);
    }
  };
  const handleVerify = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!verifyId.trim()) return;
    setVerifyResult('searching');
    setVerifyData(null);
    const { data, error } = await supabase.from('certificates').select('student_name, language, level, course_name, issue_date, certificate_id, status').ilike('certificate_id', verifyId.trim()).maybeSingle();
    if (error) { setVerifyResult('error'); return; }
    if (!data) { setVerifyResult('not_found'); return; }
    if (data.status === 'revoked') { setVerifyResult('revoked'); return; }
    setVerifyData(data); setVerifyResult('valid');
  };

  const openSubView = (view: 'test' | 'pathway' | 'cv') => {
    setMenuOpen(false);
    window.scrollTo({ top: 0 });
    if (view === 'test') {
      setShowGermanTest(true);
      if (window.location.pathname !== '/test') {
        window.history.pushState({ subView: 'test' }, '', '/test');
      }
    } else if (view === 'pathway') {
      setShowGermanPathway(true);
      if (window.location.pathname !== '/pathway') {
        window.history.pushState({ subView: 'pathway' }, '', '/pathway');
      }
    } else {
      setShowCvBuilder(true);
      if (window.location.pathname !== '/cv') {
        window.history.pushState({ subView: 'cv' }, '', '/cv');
      }
    }
  };

  useEffect(() => {
    const onPopState = () => {
      const path = window.location.pathname;
      const params = new URLSearchParams(window.location.search);
      const isTestPath = path === '/test' || params.get('test') === '1';
      const isPathwayPath = path === '/pathway' || params.get('view') === 'pathway';
      const isCvPath = path === '/cv' || params.get('view') === 'cv';
      setShowGermanTest(isTestPath);
      setShowGermanPathway(isPathwayPath);
      setShowCvBuilder(isCvPath);
      if (!isTestPath && !isPathwayPath && !isCvPath) {
        pendingScrollIdRef.current = 'programs';
      }
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = copy.direction;
  }, [language, copy.direction]);

  const dismissBookingStatus = () => {
    setStatusPopup(null);
    setSubmitMessage(null);
  };

  useEffect(() => {
    if (!submitMessage && !statusPopup) return;
    const timer = window.setTimeout(() => {
      setStatusPopup(null);
      setSubmitMessage(null);
    }, 7000);
    return () => window.clearTimeout(timer);
  }, [submitMessage, statusPopup]);

  useEffect(() => {
    if (!menuOpen && activeGuideIndex === null && statusPopup === null && submitMessage === null) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
        setActiveResource(null);
        setActiveGuideIndex(null);
        setStatusPopup(null);
        setSubmitMessage(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen, activeGuideIndex, statusPopup, submitMessage]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (showGermanTest || showGermanPathway || showCvBuilder) return;

    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.02, rootMargin: '0px 0px -24px 0px' },
    );
    document.querySelectorAll('[data-reveal]').forEach((el) => revealObserver.observe(el));

    const trackedIds = SHOW_CERTIFICATE_SECTIONS
      ? ['programs', 'certificate', 'guides', 'about', 'services', 'packages', 'contact-form']
      : ['programs', 'guides', 'about', 'services', 'packages', 'contact-form'];

    const updateActiveSection = () => {
      if (Date.now() < navLockUntilRef.current) return;
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) {
        setActiveSection(trackedIds[trackedIds.length - 1]);
        return;
      }
      const offset = (headerRef.current?.offsetHeight ?? 88) + 32;
      let current = trackedIds[0];
      for (const id of trackedIds) {
        const el = document.getElementById(id);
        if (!el) continue;
        if (el.getBoundingClientRect().top <= offset) {
          current = id;
        }
      }
      setActiveSection(current);
    };

    updateActiveSection();
    window.addEventListener('scroll', updateActiveSection, { passive: true });
    window.addEventListener('resize', updateActiveSection, { passive: true });

    if (pendingScrollIdRef.current) {
      const targetId = pendingScrollIdRef.current;
      pendingScrollIdRef.current = null;
      window.setTimeout(() => {
        const el = document.getElementById(targetId);
        if (!el) return;
        const headerOffset = (headerRef.current?.offsetHeight ?? 88) + 12;
        const top = el.getBoundingClientRect().top + window.scrollY - headerOffset;
        window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
      }, 60);
    }

    return () => {
      revealObserver.disconnect();
      window.removeEventListener('scroll', updateActiveSection);
      window.removeEventListener('resize', updateActiveSection);
    };
  }, [showGermanTest, showGermanPathway, showCvBuilder]);

  const navigateToSection = (event: MouseEvent<HTMLAnchorElement>, sectionId: string) => {
    event.preventDefault();
    const wasMenuOpen = menuOpen;
    setMenuOpen(false);
    setActiveSection(sectionId === 'top' ? 'programs' : sectionId);
    navLockUntilRef.current = Date.now() + 700;

    const performScroll = () => {
      if (sectionId === 'top') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        window.history.replaceState(null, '', '#top');
        return;
      }
      const target = document.getElementById(sectionId);
      if (!target) return;
      const headerOffset = (headerRef.current?.offsetHeight ?? 88) + 12;
      const targetTop = target.getBoundingClientRect().top + window.scrollY - headerOffset;
      window.scrollTo({ top: Math.max(0, targetTop), behavior: 'smooth' });
      window.history.replaceState(null, '', `#${sectionId}`);
    };

    if (wasMenuOpen) {
      window.requestAnimationFrame(() => window.requestAnimationFrame(performScroll));
    } else {
      performScroll();
    }
  };

  if (showPolicy) {
    return (
      <PolicyPage
        language={language}
        type={showPolicy}
        onExit={() => {
          pendingScrollIdRef.current = 'programs';
          setShowPolicy(null);
        }}
      />
    );
  }

  if (showCvBuilder) {
    return (
      <CvBuilder
        language={language}
        onLanguageChange={setCurrentLanguage}
        onExit={() => {
          pendingScrollIdRef.current = 'programs';
          if (window.location.pathname === '/cv' || window.location.search.includes('view=cv')) {
            window.history.replaceState({}, '', '/');
          }
          setShowCvBuilder(false);
        }}
      />
    );
  }
  if (showGermanTest) {
    return (
      <GermanPlacementTest
        language={language}
        onLanguageChange={setCurrentLanguage}
        onExit={() => {
          pendingScrollIdRef.current = 'programs';
          if (window.location.pathname === '/test' || window.location.search.includes('test=1')) {
            window.history.replaceState({}, '', '/');
          }
          setShowGermanTest(false);
        }}
        onBookCourse={() => {
          pendingScrollIdRef.current = 'join-us';
          if (window.location.pathname === '/test' || window.location.search.includes('test=1')) {
            window.history.replaceState({}, '', '/');
          }
          setShowGermanTest(false);
        }}
      />
    );
  }
  if (showGermanPathway) {
    return (
      <GermanPathway
        language={language}
        direction={copy.direction}
        onLanguageChange={setCurrentLanguage}
        onExit={() => {
          pendingScrollIdRef.current = 'programs';
          if (window.location.pathname === '/pathway' || window.location.search.includes('view=pathway')) {
            window.history.replaceState({}, '', '/');
          }
          setShowGermanPathway(false);
        }}
        onJoin={() => {
          pendingScrollIdRef.current = 'join-us';
          if (window.location.pathname === '/pathway' || window.location.search.includes('view=pathway')) {
            window.history.replaceState({}, '', '/');
          }
          setShowGermanPathway(false);
        }}
      />
    );
  }

  return (
    <div dir={copy.direction} className="relative min-h-screen overflow-x-clip bg-[#f7fbfc] text-[#0b2d5b]">
      {!skylineBgFailed && (
        <div className="theme-skyline-mask pointer-events-none fixed inset-x-0 bottom-0 z-0 h-[360px] overflow-hidden sm:h-[450px] lg:h-[520px]" aria-hidden="true">
          <img
            src={germanySkyline}
            alt=""
            onError={() => setSkylineBgFailed(true)}
            className={`h-full w-full object-cover object-bottom opacity-[0.28] saturate-[0.95] ${copy.direction === 'rtl' ? 'scale-x-[-1]' : ''}`}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-transparent via-[#f7fbfc]/15 to-[#f7fbfc]/90" />
        </div>
      )}
      <ScrollProgress />

      <header
        ref={headerRef}
        className={`sticky top-0 z-30 border-b border-[#dcebef] bg-white/95 text-[#0b2d5b] backdrop-blur-md transition-shadow duration-200 ${
          scrolled ? 'shadow-md shadow-[#0b2d5b]/8' : ''
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-2.5 lg:px-8 xl:gap-6">
          <a
            href="#top"
            onClick={(e) => navigateToSection(e, 'top')}
            className="flex shrink-0 items-center"
            aria-label={`Lingoin ${copy.nav.tagline}`}
          >
            <img
              src="/assets/aistudio/lingoin_logo_3d_e8849b28.png"
              alt="Lingoin"
              className="h-11 w-auto object-contain sm:h-12 lg:h-[3.25rem] transition-transform duration-200 hover:scale-[1.02] filter drop-shadow-[0_1px_2px_rgba(11,45,91,0.06)]"
            />
          </a>

          <nav className="hidden items-center gap-5 text-sm font-semibold text-[#374151] lg:flex xl:gap-7">
            <a
              href="#programs"
              onClick={(e) => navigateToSection(e, 'programs')}
              className={`nav-link shrink-0 whitespace-nowrap ${activeSection === 'programs' ? 'active' : ''}`}
            >
              {copy.nav.programs}
            </a>
            {SHOW_CERTIFICATE_SECTIONS && (
              <a
                href="#certificate"
                onClick={(e) => navigateToSection(e, 'certificate')}
                className={`nav-link shrink-0 whitespace-nowrap ${activeSection === 'certificate' ? 'active' : ''}`}
              >
                {copy.nav.about}
              </a>
            )}
            <a
              href="#guides"
              onClick={(e) => navigateToSection(e, 'guides')}
              className={`nav-link shrink-0 whitespace-nowrap ${activeSection === 'guides' ? 'active' : ''}`}
            >
              {copy.nav.method}
            </a>
            <a
              href="#about"
              onClick={(e) => navigateToSection(e, 'about')}
              className={`nav-link shrink-0 whitespace-nowrap ${activeSection === 'about' ? 'active' : ''}`}
            >
              {copy.nav.packages}
            </a>
            <a
              href="#services"
              onClick={(e) => navigateToSection(e, 'services')}
              className={`nav-link shrink-0 whitespace-nowrap ${activeSection === 'services' ? 'active' : ''}`}
            >
              {copy.nav.services}
            </a>
            <a
              href="#packages"
              onClick={(e) => navigateToSection(e, 'packages')}
              className={`nav-link shrink-0 whitespace-nowrap ${activeSection === 'packages' ? 'active' : ''}`}
            >
              {copy.nav.guides}
            </a>
            <a
              href="#contact-form"
              onClick={(e) => navigateToSection(e, 'contact-form')}
              className={`nav-link shrink-0 whitespace-nowrap ${activeSection === 'contact-form' ? 'active' : ''}`}
            >
              {copy.nav.contact}
            </a>
          </nav>

          <div className="hidden shrink-0 items-center gap-2.5 lg:flex xl:gap-3">
            <div className="flex items-center gap-1.5">
              <a
                href="https://www.instagram.com/lingoin_/"
                target="_blank"
                rel="noreferrer"
                className="social !h-9 !w-9"
                aria-label="Instagram"
                title="Instagram"
              >
                <Instagram size={16} />
              </a>
              <a
                href="https://www.facebook.com/people/Lingoin/61597052251451/"
                target="_blank"
                rel="noreferrer"
                className="social !h-9 !w-9"
                aria-label="Facebook"
                title="Facebook"
              >
                <Facebook size={16} />
              </a>
            </div>
            <div className="language-switcher" aria-label="Choose language">
              {(Object.keys(languageLabels) as Language[]).map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => setCurrentLanguage(item)}
                  title={languageNames[item]}
                  className={language === item ? 'language-option active' : 'language-option'}
                >
                  {languageLabels[item]}
                </button>
              ))}
            </div>
            <a
              href="#join-us"
              onClick={(e) => navigateToSection(e, 'join-us')}
              className="shrink-0 whitespace-nowrap rounded-full bg-[#14b8a6] px-5 py-2.5 text-sm font-bold text-white shadow-md shadow-[#14b8a6]/20 transition hover:-translate-y-0.5 hover:bg-[#0d9e8f]"
            >
              {copy.nav.start}
            </a>
          </div>

          <div className="flex shrink-0 items-center gap-2 lg:hidden">
            <a
              href="https://www.instagram.com/lingoin_/"
              target="_blank"
              rel="noreferrer"
              className="social !h-9 !w-9"
              aria-label="Instagram"
              title="Instagram"
            >
              <Instagram size={16} />
            </a>
            <a
              href="https://www.facebook.com/people/Lingoin/61597052251451/"
              target="_blank"
              rel="noreferrer"
              className="social !h-9 !w-9"
              aria-label="Facebook"
              title="Facebook"
            >
              <Facebook size={16} />
            </a>
            <button
              type="button"
              onClick={() => setMenuOpen((open) => !open)}
              className="grid h-10 w-10 place-items-center rounded-xl border border-[#dcebef] text-[#0b2d5b]"
              aria-label={copy.nav.menu}
              aria-expanded={menuOpen}
            >
              {menuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        {menuOpen && (
          <nav className="border-t border-white/10 bg-[#08254b] px-5 py-5 text-white lg:hidden">
            <div className="flex flex-col gap-3.5 text-sm font-semibold">
              <div className="flex gap-2 border-b border-white/15 pb-4">
                {(Object.keys(languageLabels) as Language[]).map((item) => (
                  <button
                    key={item}
                    type="button"
                    onClick={() => setCurrentLanguage(item)}
                    className={language === item ? 'language-option mobile active' : 'language-option mobile'}
                  >
                    {languageLabels[item]}
                  </button>
                ))}
              </div>
              <a href="#programs" className="py-1" onClick={(e) => navigateToSection(e, 'programs')}>
                {copy.nav.programs}
              </a>
              {SHOW_CERTIFICATE_SECTIONS && (
                <a href="#certificate" className="py-1" onClick={(e) => navigateToSection(e, 'certificate')}>
                  {copy.nav.about}
                </a>
              )}
              <a href="#guides" className="py-1" onClick={(e) => navigateToSection(e, 'guides')}>
                {copy.nav.method}
              </a>
              <a href="#about" className="py-1" onClick={(e) => navigateToSection(e, 'about')}>
                {copy.nav.packages}
              </a>
              <a href="#services" className="py-1" onClick={(e) => navigateToSection(e, 'services')}>
                {copy.nav.services}
              </a>
              <a href="#packages" className="py-1" onClick={(e) => navigateToSection(e, 'packages')}>
                {copy.nav.guides}
              </a>
              <a href="#contact-form" className="py-1" onClick={(e) => navigateToSection(e, 'contact-form')}>
                {copy.nav.contact}
              </a>
            </div>
          </nav>
        )}
      </header>

      <main id="top">
        {/* Hero */}
        <section
          className={`hero-grid relative z-10 overflow-hidden bg-[#0b2d5b] pb-24 pt-5 text-white lg:pb-32 ${
            copy.direction === 'rtl' ? 'lg:pt-32' : 'lg:pt-20'
          }`}
        >
          <div
            className="pointer-events-none absolute inset-0 hidden overflow-hidden lg:block"
            aria-hidden="true"
          >
            {copy.direction === 'ltr' ? (
              <>
                <div className="absolute inset-y-0 right-0 w-[70%] overflow-hidden">
                  {!heroBgFailed && (
                    <img
                      src={heroBg}
                      alt=""
                      referrerPolicy="no-referrer"
                      onError={() => setHeroBgFailed(true)}
                      className="h-full w-full object-cover object-[58%_center] opacity-95"
                    />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-r from-[#0b2d5b] via-[#0b2d5b]/80 via-[26%] to-[#0b2d5b]/10" />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-[#0b2d5b]/55 via-transparent to-[#0b2d5b]/30" />
                <div className="hero-glow-flow absolute inset-0 bg-[radial-gradient(circle_at_78%_30%,rgba(20,184,166,0.18),transparent_50%)]" />
              </>
            ) : (
              <>
                <div className="absolute inset-y-0 left-0 w-[60%] overflow-hidden">
                  {!heroBgFailed && (
                    <img
                      src={heroBg}
                      alt=""
                      referrerPolicy="no-referrer"
                      onError={() => setHeroBgFailed(true)}
                      className="h-full w-full object-cover object-[72%_center] opacity-95"
                    />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-l from-[#0b2d5b] via-[#0b2d5b]/78 via-[16%] to-[#0b2d5b]/5" />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-[#0b2d5b]/55 via-transparent to-[#0b2d5b]/30" />
                <div className="hero-glow-flow absolute inset-0 bg-[radial-gradient(circle_at_22%_30%,rgba(20,184,166,0.18),transparent_50%)]" />
              </>
            )}
          </div>
          <div className="hero-noise pointer-events-none absolute inset-0" aria-hidden="true" />
          <div className="hero-orb orb-one" aria-hidden="true" />
          <div className="hero-orb orb-two" aria-hidden="true" />

          <div
            dir="ltr"
            className={`relative z-20 mb-6 flex px-5 lg:absolute lg:top-16 lg:mb-0 lg:px-0 ${
              language === 'ar' ? 'justify-start lg:left-6' : 'justify-end lg:right-6'
            }`}
          >
            <a
              href="#join-us"
              dir="rtl"
              className="hero-announcement-float block w-full max-w-[320px] rounded-2xl bg-gradient-to-br from-[#fbbf24] via-[#f59e0b] to-[#eab308] px-5 py-4 text-right text-[#0b2d5b] shadow-[0_20px_42px_rgba(6,27,56,0.42)] ring-1 ring-white/45 transition-[filter,box-shadow] duration-300 hover:brightness-105"
            >
              <span className="block text-[15.5px] font-extrabold leading-snug tracking-tight text-[#0b2d5b] sm:text-base">
                📢 التسجيل مفتوح الآن
              </span>
              <span className="my-2.5 block h-px w-full bg-[#0b2d5b]/15" />
              <span className="block text-[13.5px] font-bold leading-snug text-[#0b2d5b] sm:text-sm">
                انطلاق مجموعات جديدة بتاريخ{' '}
                <span dir="ltr" className="inline-block font-black tabular-nums">
                  28.12.2026
                </span>
              </span>
              <span className="mt-1.5 block text-xs font-bold text-[#0b2d5b]/80 sm:text-[13px]">
                سارعوا بالتسجيل، فالمقاعد محدودة.
              </span>
            </a>
          </div>

          <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-12 px-5 lg:grid-cols-[1.35fr_.65fr] lg:gap-8 lg:px-8">
            <div className="min-w-0 max-w-[50rem]">
              <p className="mb-3 text-xs font-extrabold tracking-[0.12em] text-[#8ff4e8]">{copy.hero.eyebrow}</p>
              <h1 className="text-balance max-w-xl text-[2.2rem] font-extrabold leading-[1.15] tracking-[-0.025em] text-white drop-shadow-sm sm:text-[2.75rem] lg:text-[3.4rem]">
                {copy.hero.titleBefore}
                <br />
                <span className="relative mt-1.5 inline-block pb-4 text-[#8ff4e8]">
                  {copy.hero.titleAccent}
                  <span
                    dir="ltr"
                    className="pointer-events-none absolute inset-x-0 bottom-0.5 flex items-center"
                    aria-hidden="true"
                  >
                    <span className="relative block h-[7px] w-full -rotate-[1.6deg] -skew-x-12 overflow-hidden rounded-full ring-2 ring-white/40 shadow-[0_8px_26px_rgba(20,184,166,0.4)] sm:h-[8px]">
                      <span className="grid h-full w-full grid-cols-3">
                        <span className="bg-gradient-to-r from-[#090d16] via-[#111827] to-[#1e293b]" />
                        <span className="bg-gradient-to-r from-[#dc2626] to-[#ef4444]" />
                        <span className="bg-gradient-to-r from-[#f59e0b] to-[#fbbf24]" />
                      </span>
                      <span className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-white/50" />
                      <span className="flag-line-sheen pointer-events-none absolute inset-y-0 -left-1/3 w-1/3 bg-gradient-to-r from-transparent via-white/65 to-transparent" />
                    </span>
                    <span className="pointer-events-none absolute inset-x-1 -bottom-1.5 -z-10 h-3 -rotate-[1.6deg] rounded-full bg-gradient-to-r from-[#14b8a6]/40 via-[#ef4444]/60 to-[#f59e0b]/70 opacity-70 blur-[8px]" />
                  </span>
                </span>
                {copy.hero.titleAfter ? ` ${copy.hero.titleAfter}` : ''}
              </h1>

              <p className="mt-4 max-w-xl text-[0.96rem] leading-7 text-blue-100/95 sm:text-[1.06rem] sm:leading-8">{copy.hero.description}</p>

              <div className="mt-8 flex flex-col gap-3.5 sm:flex-row">
                <a
                  href="#programs"
                  className="group inline-flex min-h-[52px] items-center justify-center gap-3 whitespace-nowrap rounded-full bg-[#f59e0b] px-7 py-3.5 font-extrabold text-[#0b2d5b] shadow-xl shadow-[#f59e0b]/25 transition hover:-translate-y-0.5 hover:bg-[#ffb41d]"
                >
                  <span>{copy.hero.programs}</span>
                  <ForwardArrow
                    size={18}
                    className={`transition-transform ${
                      copy.direction === 'rtl' ? 'group-hover:-translate-x-1' : 'group-hover:translate-x-1'
                    }`}
                  />
                </a>
                <a
                  href="#values-purpose"
                  className="inline-flex min-h-[52px] items-center justify-center gap-3 whitespace-nowrap rounded-full border border-white/30 bg-white/5 px-7 py-3.5 font-bold text-white backdrop-blur-sm transition hover:bg-white/15"
                >
                  <span className="grid h-7 w-7 place-items-center rounded-full bg-white/15">
                    <Target size={14} />
                  </span>
                  <span>{copy.hero.method}</span>
                </a>
              </div>

              <div className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-4 border-t border-white/15 pt-7 text-sm text-blue-100">
                <div className="tabular-nums">
                  <StatCounter value={15} prefix="+" />
                  <span className="mt-0.5 block text-xs font-medium text-blue-200">{copy.hero.years}</span>
                </div>
                <div className="h-9 w-px bg-white/20" aria-hidden="true" />
                <div className="tabular-nums">
                  <StatCounter value={750} prefix="+" />
                  <span className="mt-0.5 block text-xs font-medium text-blue-200">{copy.hero.learners}</span>
                </div>
                <div className="h-9 w-px bg-white/20" aria-hidden="true" />
                <div className="tabular-nums">
                  <StatCounter value={5} suffix=" / 5" />
                  <span className="mt-0.5 block text-xs font-medium text-blue-200">{copy.hero.rating}</span>
                </div>
              </div>
            </div>

            {!heroBgFailed && (
              <div className="overflow-hidden rounded-[1.75rem] border border-white/15 bg-[#08254b] shadow-2xl shadow-[#061b38]/40 lg:hidden">
                <img
                  src={heroBg}
                  alt={copy.hero.cardOnline}
                  referrerPolicy="no-referrer"
                  onError={() => setHeroBgFailed(true)}
                  className="aspect-[16/10] w-full object-cover object-[68%_35%]"
                />
              </div>
            )}
          </div>

          <div
            className="absolute bottom-0 left-0 right-0 z-10 h-10 bg-[#f7fbfc]"
            style={{ clipPath: 'polygon(0 100%, 100% 0, 100% 100%)' }}
          />
        </section>

        {/* Programs, Online Format & German Levels */}
        <section id="programs" className="relative z-10 mx-auto max-w-7xl px-5 py-12 lg:px-8 lg:py-16">
          <div className="grid items-center gap-12 lg:grid-cols-[1.08fr_.92fr]">
            <div>
              <h2 className="text-balance max-w-2xl text-2xl font-extrabold leading-tight text-[#0b2d5b] sm:text-3xl lg:text-4xl">
                {germanOnline.title}
              </h2>
              <p className="mt-4 max-w-xl text-base font-medium leading-8 text-slate-700 sm:text-lg">
                {germanOnline.lead}
              </p>

              <div className="mt-7 grid gap-5 border-t border-[#dcebef] pt-6 sm:grid-cols-2">
                <div className="flex items-start gap-3.5">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[#0b2d5b] text-[#8ff4e8]">
                    <Users size={18} />
                  </span>
                  <p className="text-sm leading-6 text-slate-600">{germanOnline.liveLessons}</p>
                </div>
                <div className="flex items-start gap-3.5">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[#8ff4e8] text-[#0b2d5b]">
                    <MapPin size={18} />
                  </span>
                  <p className="text-sm leading-6 text-slate-600">{germanOnline.cities}</p>
                </div>
              </div>

              <a
                href="#contact-form"
                onClick={(e) => navigateToSection(e, 'contact-form')}
                className="group mt-6 inline-flex min-h-[52px] max-w-xl cursor-pointer items-center justify-center gap-3 rounded-full bg-[#f59e0b] px-7 py-3.5 font-extrabold text-[#0b2d5b] shadow-xl shadow-[#f59e0b]/25 transition hover:-translate-y-0.5 hover:bg-[#ffb41d]"
              >
                <svg
                  viewBox="-1 -5 26 29"
                  className="h-6 w-6 shrink-0 -rotate-[20deg] transition-transform group-hover:scale-105"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.1"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M8 -1.5v-2" />
                  <path d="M5.5 -0.5L4 -2" />
                  <path d="M10.5 -0.5L12 -2" />
                  <path d="M4.5 2h-2" />
                  <path d="M22 14a8 8 0 0 1-8 8" />
                  <path d="M18 11v-1a2 2 0 0 0-2-2a2 2 0 0 0-2 2" />
                  <path d="M14 10V9a2 2 0 0 0-2-2a2 2 0 0 0-2 2v1" />
                  <path d="M10 9.5V4a2 2 0 0 0-2-2a2 2 0 0 0-2 2v10" />
                  <path d="M18 11a2 2 0 1 1 4 0v3a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15" />
                </svg>
                <span className="leading-snug">{germanOnline.closing}</span>
              </a>

              <div className="mt-5">
                <div className="relative inline-flex max-w-full items-center gap-3 overflow-hidden rounded-full border border-[#14b8a6]/35 bg-gradient-to-r from-[#e6faf7] via-white to-[#e6faf7] px-5 py-2.5 shadow-md shadow-[#14b8a6]/10">
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 240 12"
                    preserveAspectRatio="none"
                    className="pointer-events-none absolute inset-x-5 bottom-0.5 h-2.5 w-[calc(100%-2.5rem)]"
                  >
                    <path
                      d="M4 9 Q 120 1 236 9"
                      fill="none"
                      stroke="#14b8a6"
                      strokeOpacity="0.4"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                    />
                  </svg>
                  <span className="relative flex h-2.5 w-2.5 shrink-0" aria-hidden="true">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#14b8a6]/65" />
                    <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#0d8e83]" />
                  </span>
                  <div className="relative flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-extrabold tracking-wide sm:text-sm">
                    {germanOnline.kicker.split(' · ').map((item: string, idx: number) => (
                      <span key={item} className="inline-flex items-center gap-2.5">
                        {idx > 0 && (
                          <span aria-hidden="true" className="h-1 w-1 rounded-full bg-[#14b8a6]" />
                        )}
                        <span className={idx === 1 ? 'text-[#0d8e83]' : 'text-[#0b2d5b]'}>
                          {item}
                        </span>
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <a
                href="#join-us"
                className="mt-7 inline-flex min-h-[48px] items-center gap-2.5 whitespace-nowrap rounded-full bg-[#0b2d5b] px-6 py-3 text-sm font-extrabold text-white shadow-lg shadow-[#0b2d5b]/15 transition hover:-translate-y-0.5 hover:bg-[#08254b]"
              >
                <span>{germanOnline.cta}</span>
                <ForwardArrow size={16} />
              </a>
            </div>

            <div className="overflow-hidden rounded-[2rem] border border-[#dcebef] bg-white p-2.5 shadow-xl shadow-[#0b2d5b]/8 sm:p-3">
              <div className="relative aspect-[3/2] w-full overflow-hidden rounded-[1.5rem] bg-[#0b2d5b]">
                {!onlineCourseImgFailed ? (
                  <img
                    src="/assets/aistudio/Learn_German_Across_Morocco_v15_0abfc48d.png"
                    alt={germanOnline.title}
                    onError={() => setOnlineCourseImgFailed(true)}
                    className="h-full w-full object-cover object-center"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#0b2d5b] via-[#0e3970] to-[#14b8a6]/60 p-6 text-center text-white">
                    <Headphones size={34} className="text-[#8ff4e8]" />
                    <p className="text-sm font-bold">{germanOnline.title}</p>
                  </div>
                )}
              </div>
            </div>
          </div>

          <div data-reveal className="mt-16 flex flex-col justify-between gap-6 md:flex-row md:items-end lg:mt-20">
            <div>
              <span className="section-kicker">{copy.programs.kicker}</span>
              <h2 className="text-balance mt-3 text-3xl font-extrabold tracking-tight text-[#0b2d5b] sm:text-4xl">
                {copy.programs.title} <span className="text-[#14b8a6]">{copy.programs.accent}</span>
              </h2>
            </div>
            <a
              href="#german-levels"
              className="group inline-flex shrink-0 items-center gap-2 whitespace-nowrap text-sm font-bold text-[#0b2d5b] transition hover:text-[#14b8a6]"
            >
              <span>{copy.programs.all}</span>
              <ForwardArrow
                size={17}
                className={`transition-transform ${
                  copy.direction === 'rtl' ? 'group-hover:-translate-x-1' : 'group-hover:translate-x-1'
                }`}
              />
            </a>
          </div>

          {copy.programs.courses.length === 1 ? (
            <div data-reveal className="mt-10 grid items-stretch gap-6 lg:grid-cols-[1.05fr_.95fr]">
              {copy.programs.courses.map((course) => {
                const Icon = course.icon;
                return (
                  <article
                    key={course.title}
                    className="course-card group flex flex-col justify-between rounded-[2rem] border border-[#dcebef] bg-white p-7 shadow-sm transition hover:border-[#14b8a6] hover:shadow-xl hover:shadow-[#0b2d5b]/8 sm:p-9"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-4">
                        <div className="grid h-14 w-14 shrink-0 place-items-center overflow-hidden rounded-2xl bg-white shadow-md ring-1 ring-slate-200">
                          <img src="/images/germany-map-flag.jpg" alt="Germany Flag" className="h-full w-full object-cover" />
                        </div>
                        <div className="flex items-center gap-2 text-xs font-bold text-slate-500">
                          <span>{course.level}</span>
                          <span aria-hidden="true">·</span>
                          <span className="text-[#0d8e83]">{course.tag}</span>
                        </div>
                      </div>
                      <h3 className="mt-7 text-3xl font-extrabold text-[#0b2d5b]">{course.title}</h3>
                      <p className="mt-3 max-w-lg text-base leading-8 text-slate-600">{course.description}</p>
                    </div>

                    <div className="mt-8 border-t border-[#dcebef] pt-6">
                      <a
                        href="#join-us"
                        className="inline-flex min-h-[48px] items-center justify-center gap-2.5 whitespace-nowrap rounded-full bg-[#0b2d5b] px-6 py-3 text-sm font-extrabold text-white transition hover:bg-[#14b8a6]"
                      >
                        <span>{copy.programs.explore}</span>
                        <ForwardArrow size={16} />
                      </a>
                    </div>
                  </article>
                );
              })}

              <div className="flex flex-col justify-between gap-3.5 rounded-[2rem] border border-[#dcebef] bg-white p-5 shadow-sm sm:p-6">
                <div
                  className="flex flex-1 items-center justify-between gap-4 rounded-2xl border border-[#e6f0f3] bg-[#f7fbfc] px-5 py-4 text-start cursor-default"
                >
                  <div className="flex items-center gap-4">
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-[#0b2d5b] text-[#8ff4e8]">
                      <Globe2 size={20} />
                    </span>
                    <div>
                      <strong className="block text-base font-extrabold text-[#0b2d5b]">{copy.programs.pathwayTitle}</strong>
                      <span className="mt-0.5 block text-xs text-slate-500">{copy.programs.pathwaySubtitle}</span>
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => openSubView('test')}
                  className="group flex flex-1 items-center justify-between gap-4 rounded-2xl border border-[#e6f0f3] bg-[#f7fbfc] px-5 py-4 text-start transition hover:border-[#14b8a6] hover:bg-white hover:shadow-md"
                >
                  <div className="flex items-center gap-4">
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-[#14b8a6] text-white">
                      <GraduationCap size={20} />
                    </span>
                    <div>
                      <strong className="block text-base font-extrabold text-[#0b2d5b]">{copy.programs.testTitle}</strong>
                      <span className="mt-0.5 block text-xs text-slate-500">{copy.programs.testSubtitle}</span>
                    </div>
                  </div>
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-white text-[#0b2d5b] shadow-sm transition group-hover:bg-[#14b8a6] group-hover:text-white">
                    <ForwardArrow size={16} />
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => openSubView('cv')}
                  className="group flex flex-1 items-center justify-between gap-4 rounded-2xl border border-[#e6f0f3] bg-[#f7fbfc] px-5 py-4 text-start transition hover:border-[#14b8a6] hover:bg-white hover:shadow-md"
                >
                  <div className="flex items-center gap-4">
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-[#f59e0b] text-[#0b2d5b]">
                      <FileText size={20} />
                    </span>
                    <div>
                      <strong className="block text-base font-extrabold text-[#0b2d5b]">{copy.programs.cvTitle}</strong>
                      <span className="mt-0.5 block text-xs text-slate-500">{copy.programs.cvSubtitle}</span>
                    </div>
                  </div>
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-white text-[#0b2d5b] shadow-sm transition group-hover:bg-[#14b8a6] group-hover:text-white">
                    <FileText size={16} />
                  </span>
                </button>
              </div>
            </div>
          ) : (
            <div data-reveal className="mt-10 grid gap-5 lg:grid-cols-3">
              {copy.programs.courses.map((course) => {
                const Icon = course.icon;
                return (
                  <article
                    key={course.title}
                    className="course-card group rounded-3xl border border-[#dcebef] bg-white p-6 shadow-sm transition hover:-translate-y-1.5 hover:shadow-xl hover:shadow-[#0b2d5b]/10"
                  >
                    <div className="flex items-start justify-between">
                      <div className={`icon-box ${course.accent}`}>
                        <Icon size={25} />
                      </div>
                      <span className="text-xs font-bold text-slate-500">{course.tag}</span>
                    </div>
                    <p className="mt-7 text-xs font-bold tracking-wider text-slate-400">{course.level}</p>
                    <h3 className="mt-2 text-2xl font-extrabold text-[#0b2d5b]">{course.title}</h3>
                    <p className="mt-3 min-h-[52px] text-sm leading-7 text-slate-600">{course.description}</p>
                    <a
                      href="#join-us"
                      className="mt-7 flex items-center justify-between border-t border-slate-100 pt-5 text-sm font-bold text-[#0b2d5b]"
                    >
                      <span>{copy.programs.explore}</span>
                      <span className="grid h-9 w-9 place-items-center rounded-full bg-[#edf8f8] transition group-hover:bg-[#14b8a6] group-hover:text-white">
                        <ForwardArrow size={16} />
                      </span>
                    </a>
                  </article>
                );
              })}
            </div>
          )}

          <GermanLevelCards
            language={language}
            direction={copy.direction}
            onSelectLevelForBooking={(levelIndex) => {
              const targetCourse =
                levelIndex === 1 || levelIndex === 2
                  ? 'deutschkurs_a1_b1'
                  : levelIndex === 4
                  ? 'deutschkurs_b1_b2'
                  : levelIndex === 5
                  ? 'b1_b2_pruefungsvorbereitung'
                  : 'deutschkurs_b1_b2';
              const targetPkg =
                levelIndex === 1 || levelIndex === 2
                  ? 'essential'
                  : levelIndex === 4
                  ? 'small_group'
                  : levelIndex === 5
                  ? 'intensive'
                  : 'small_group';

              setForm((current) => ({
                ...current,
                currentLevel: copy.booking.levels[levelIndex] ?? '',
                language: targetCourse,
              }));
              setSelectedPackage(targetPkg);
              setSubmitMessage(null);
              document.body.style.overflow = '';
              navLockUntilRef.current = Date.now() + 700;
              window.requestAnimationFrame(() => {
                window.requestAnimationFrame(() => {
                  const target = document.getElementById('join-us');
                  if (!target) return;
                  const headerOffset = (headerRef.current?.offsetHeight ?? 88) + 12;
                  const targetTop = target.getBoundingClientRect().top + window.scrollY - headerOffset;
                  window.scrollTo({ top: Math.max(0, targetTop), behavior: 'smooth' });
                });
              });
            }}
          />
        </section>

        {SHOW_CERTIFICATE_SECTIONS && (
          <>
            <section id="certificate" className="relative z-10 py-12 lg:py-16">
              <div className="mx-auto max-w-7xl px-5 lg:px-8">
                <div data-reveal className="grid items-center gap-12 lg:grid-cols-[1fr_1fr] lg:gap-16">
                  <div className="order-2 lg:order-1">
                    <span className="section-kicker">{copy.certificate.kicker}</span>
                    <h2 className="mt-3 text-3xl font-extrabold leading-tight text-[#0b2d5b] sm:text-4xl">
                      {copy.certificate.titleBefore}{' '}
                      <span className="text-[#14b8a6]">{copy.certificate.titleAccent}</span>
                    </h2>
                    <p className="mt-5 max-w-lg text-base leading-8 text-slate-600">{copy.certificate.body}</p>
                    <div className="mt-8 space-y-5">
                      {copy.certificate.features.map((feature) => (
                        <div key={feature.title} className="flex gap-3">
                          <span className="check-dot">
                            <Check size={15} />
                          </span>
                          <div>
                            <h3 className="font-extrabold text-[#0b2d5b]">{feature.title}</h3>
                            <p className="mt-1 text-sm leading-6 text-slate-500">{feature.body}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                    <div className="mt-8 rounded-2xl bg-[#0b2d5b] p-5 text-white">
                      <div className="flex items-start gap-3">
                        <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[#f59e0b] text-[#0b2d5b]">
                          <Award size={20} />
                        </span>
                        <div>
                          <h3 className="text-sm font-extrabold">{copy.certificate.noteTitle}</h3>
                          <p className="mt-1.5 text-xs leading-6 text-blue-100">{copy.certificate.noteBody}</p>
                        </div>
                      </div>
                    </div>
                    <a
                      href="#join-us"
                      className="mt-8 inline-flex min-h-[52px] items-center justify-center gap-2 rounded-full bg-[#f59e0b] px-8 font-bold text-[#0b2d5b] transition hover:-translate-y-0.5 hover:bg-[#ffb41d]"
                    >
                      <span>{copy.certificate.cta}</span>
                      <ForwardArrow size={18} />
                    </a>
                  </div>
                  <div className="order-1 lg:order-2">
                    <div className="certificate-card relative mx-auto max-w-[440px]">
                      <div className="certificate-glow" />
                      <div className="relative overflow-hidden rounded-2xl border-4 border-[#0b2d5b] bg-white p-7 shadow-2xl shadow-[#0b2d5b]/20 sm:p-9">
                        <div className="certificate-border-inner" />
                        <div className="text-center">
                          <div className="mx-auto mt-2 h-px w-full bg-gradient-to-r from-transparent via-[#14b8a6] to-transparent" />
                          <img
                            src="/assets/aistudio/lingoin_logo_3d_e8849b28.png"
                            alt="Lingoin"
                            className="mx-auto mt-5 h-14 w-auto object-contain sm:h-16 filter drop-shadow-[0_1px_2px_rgba(11,45,91,0.06)]"
                          />
                          <h3 className="mt-3 font-serif text-2xl font-extrabold text-[#0b2d5b] sm:text-3xl">
                            {copy.certificate.certTitle}
                          </h3>
                          <div className="mx-auto mt-4 grid h-16 w-16 place-items-center rounded-full border-2 border-[#f59e0b] bg-[#fff7e8]">
                            <Award size={30} className="text-[#f59e0b]" />
                          </div>
                          <p className="mt-5 text-xs text-slate-500">{copy.certificate.certPresented}</p>
                          <p className="mt-2 text-lg font-extrabold text-[#0b2d5b]">{copy.certificate.certStudent}</p>
                          <p className="mt-4 inline-block text-sm font-bold text-[#14b8a6]">
                            {copy.certificate.certLevel}
                          </p>
                          <div className="mt-7 flex items-end justify-between gap-4 border-t border-slate-200 pt-5">
                            <div className="text-start">
                              <p className="text-[11px] font-semibold text-slate-500">{copy.certificate.certDate}</p>
                              <p className="mt-1 text-[10px] text-slate-400">{copy.certificate.certId}</p>
                            </div>
                            <div className="text-center">
                              <div className="mx-auto h-12 w-12 rounded-full border-2 border-[#0b2d5b] opacity-20" />
                              <p className="mt-1 text-[10px] font-bold text-[#0b2d5b]">{copy.certificate.certSign}</p>
                              <p className="text-[9px] text-slate-400">{copy.certificate.certSignTitle}</p>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="absolute -bottom-4 -right-3 z-20 flex items-center gap-2 rounded-xl bg-[#14b8a6] px-4 py-2.5 text-white shadow-lg sm:-right-5">
                        <CheckCircle2 size={18} />
                        <span className="text-xs font-extrabold">Verified</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            <section id="verify" className="bg-[#0b2d5b] py-20 text-white lg:py-28">
              <div className="mx-auto max-w-2xl px-5 lg:px-8">
                <div className="text-center">
                  <span className="text-xs font-extrabold uppercase tracking-[0.08em] text-[#14b8a6]">
                    {copy.verify.kicker}
                  </span>
                  <h2 className="mt-3 text-3xl font-extrabold sm:text-4xl">{copy.verify.title}</h2>
                  <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-blue-100">{copy.verify.subtitle}</p>
                </div>
                <div data-reveal className="mt-10 rounded-[2rem] bg-white/5 p-6 backdrop-blur sm:p-8">
                  <form onSubmit={handleVerify} className="flex flex-col gap-3 sm:flex-row">
                    <input
                      required
                      value={verifyId}
                      onChange={(e) => {
                        setVerifyId(e.target.value);
                        setVerifyResult('idle');
                      }}
                      type="text"
                      dir="ltr"
                      placeholder={copy.verify.placeholder}
                      className="min-h-[54px] flex-1 rounded-2xl border border-white/15 bg-white/10 px-5 text-sm font-semibold text-white outline-none transition placeholder:text-blue-200/60 focus:border-[#14b8a6]"
                    />
                    <button
                      type="submit"
                      disabled={verifyResult === 'searching'}
                      className="btn-shine relative min-h-[54px] overflow-hidden rounded-full bg-[#14b8a6] px-8 font-extrabold text-white shadow-lg shadow-[#14b8a6]/30 transition hover:bg-[#0da599] disabled:opacity-60"
                    >
                      {verifyResult === 'searching' ? copy.verify.searching : copy.verify.button}
                    </button>
                  </form>
                  <p className="mt-3 text-xs text-blue-200/70">{copy.verify.hint}</p>
                  {verifyResult === 'valid' && verifyData && (
                    <div className="certificate-result mt-6 overflow-hidden rounded-[2rem] border border-[#14b8a6]/35 bg-[#14b8a6]/10 p-6">
                      <div className="flex flex-wrap items-start justify-between gap-4">
                        <div className="flex items-center gap-3">
                          <span className="certificate-result-seal grid h-14 w-14 place-items-center rounded-2xl bg-[#f59e0b] text-[#0b2d5b]">
                            <Award size={28} />
                          </span>
                          <div>
                            <p className="text-[10px] font-extrabold uppercase tracking-[0.16em] text-[#8ff4e8]">
                              Lingoin · Certificate of Completion
                            </p>
                            <h3 className="mt-1 text-lg font-extrabold text-white">{copy.verify.validTitle}</h3>
                            <span className="mt-1 inline-flex items-center gap-1 text-[11px] font-extrabold text-[#8ff4e8]">
                              <CheckCircle2 size={12} /> {copy.verify.validBadge}
                            </span>
                          </div>
                        </div>
                        <div className="certificate-result-ribbon text-[10px] font-extrabold uppercase tracking-wider text-amber-200">
                          Official record
                        </div>
                      </div>
                      <div className="mt-5 grid gap-3 sm:grid-cols-2">
                        <div className="rounded-xl bg-white/5 p-3">
                          <p className="text-[10px] font-bold uppercase tracking-wider text-blue-200">
                            {copy.verify.studentLabel}
                          </p>
                          <p className="mt-1 text-sm font-extrabold text-white">{verifyData.student_name}</p>
                        </div>
                        <div className="rounded-xl bg-white/5 p-3">
                          <p className="text-[10px] font-bold uppercase tracking-wider text-blue-200">
                            {copy.verify.languageLabel}
                          </p>
                          <p className="mt-1 text-sm font-extrabold text-white">{verifyData.language}</p>
                        </div>
                        <div className="rounded-xl bg-white/5 p-3">
                          <p className="text-[10px] font-bold uppercase tracking-wider text-blue-200">
                            {copy.verify.levelLabel}
                          </p>
                          <p className="mt-1 text-sm font-extrabold text-white">{verifyData.level}</p>
                        </div>
                        <div className="rounded-xl bg-white/5 p-3">
                          <p className="text-[10px] font-bold uppercase tracking-wider text-blue-200">
                            {copy.verify.courseLabel}
                          </p>
                          <p className="mt-1 text-sm font-extrabold text-white">{verifyData.course_name}</p>
                        </div>
                        <div className="rounded-xl bg-white/5 p-3">
                          <p className="text-[10px] font-bold uppercase tracking-wider text-blue-200">
                            {copy.verify.dateLabel}
                          </p>
                          <p className="mt-1 text-sm font-extrabold text-white">{verifyData.issue_date}</p>
                        </div>
                        <div className="rounded-xl bg-white/5 p-3">
                          <p className="text-[10px] font-bold uppercase tracking-wider text-blue-200">
                            {copy.verify.idLabel}
                          </p>
                          <p className="mt-1 text-sm font-extrabold text-white" dir="ltr">
                            {verifyData.certificate_id}
                          </p>
                        </div>
                      </div>
                      <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-5">
                        <p className="text-xs text-blue-100">
                          This record matches the certificate details shown in the completion section.
                        </p>
                        <button
                          type="button"
                          onClick={() => {
                            setVerifyId('');
                            setVerifyResult('idle');
                            setVerifyData(null);
                          }}
                          className="text-xs font-bold text-[#8ff4e8] transition hover:text-white"
                        >
                          {copy.verify.tryAnother}
                        </button>
                      </div>
                    </div>
                  )}
                  {verifyResult === 'revoked' && (
                    <div className="mt-6 flex items-start gap-3 rounded-2xl border border-[#ef4444]/30 bg-[#ef4444]/10 p-5">
                      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[#ef4444] text-white">
                        <X size={20} />
                      </span>
                      <div>
                        <h3 className="font-extrabold text-white">{copy.verify.revokedTitle}</h3>
                        <p className="mt-1 text-sm text-blue-100">{copy.verify.revokedBody}</p>
                      </div>
                    </div>
                  )}
                  {verifyResult === 'not_found' && (
                    <div className="mt-6 flex items-start gap-3 rounded-2xl border border-[#f59e0b]/30 bg-[#f59e0b]/10 p-5">
                      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[#f59e0b] text-[#0b2d5b]">
                        <Search size={20} />
                      </span>
                      <div>
                        <h3 className="font-extrabold text-white">{copy.verify.notFoundTitle}</h3>
                        <p className="mt-1 text-sm text-blue-100">{copy.verify.notFoundBody}</p>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </section>
          </>
        )}

        {/* Guides / Library */}
        <section id="guides" className="relative z-10 py-12 lg:py-16">
          <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="section-kicker">{copy.articles.kicker}</span>
              <h2 className="text-balance mt-3 text-3xl font-extrabold text-[#0b2d5b] sm:text-4xl">
                {copy.articles.titleBefore} <span className="text-[#14b8a6]">{copy.articles.titleAccent}</span>
              </h2>
            </div>
            <button
              type="button"
              onClick={() => {
                setActiveResource(null);
                setActiveGuideIndex('all');
              }}
              className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap text-sm font-bold text-[#0b2d5b] transition hover:text-[#14b8a6]"
            >
              <span>{copy.articles.all}</span>
              <ForwardArrow size={17} />
            </button>
          </div>

          <div data-reveal className="mt-10 grid gap-6 md:grid-cols-3">
            {copy.articles.items.map((article, index) => {
              const CardIcon = [Clapperboard, BookOpen, Puzzle][index] ?? BookOpen;
              const cardImage = [libraryVideosImg, libraryReadingImg, libraryExercisesImg][index] ?? libraryReadingImg;
              return (
                <article
                  key={article.title}
                  className="article-card group flex flex-col overflow-hidden rounded-3xl border border-[#dcebef] bg-white"
                >
                  <button
                    type="button"
                    onClick={() => {
                      setActiveResource(null);
                      setActiveGuideIndex(index);
                    }}
                    className="relative block aspect-[4/3] w-full overflow-hidden bg-[#0b2d5b] text-start"
                    aria-label={`${article.category}: ${copy.articles.read}`}
                  >
                    <img
                      src={cardImage}
                      alt={`${article.category} — ${article.title}`}
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#061830]/75 via-[#061830]/10 to-[#061830]/35" />
                    <span className="absolute start-4 top-4 grid h-11 w-11 place-items-center rounded-2xl border border-white/30 bg-[#0b2d5b]/70 text-white shadow-lg shadow-black/20 backdrop-blur-sm transition-transform duration-300 group-hover:scale-105">
                      <CardIcon size={21} strokeWidth={2.1} />
                    </span>
                    <span className="absolute bottom-4 start-4 rounded-full border border-white/25 bg-[#0b2d5b]/75 px-3 py-1 font-mono text-xs font-extrabold tracking-widest tabular-nums text-white backdrop-blur-sm">
                      0{index + 1}
                    </span>
                    <span className="absolute end-4 top-4 grid h-9 w-9 place-items-center rounded-full border border-white/25 bg-[#0b2d5b]/60 text-white backdrop-blur-sm transition group-hover:bg-[#14b8a6]">
                      {copy.direction === 'rtl' ? <ArrowUpLeft size={18} /> : <ArrowUpRight size={18} />}
                    </span>
                  </button>
                  <div className="flex flex-1 flex-col p-6">
                    <div className="flex flex-wrap items-center gap-1.5 text-xs font-bold text-slate-500">
                      <span className="text-[#0d8e83]">{article.category}</span>
                      <span aria-hidden="true">-</span>
                      <span>{article.read}</span>
                    </div>
                    <h3 className="mt-3 flex-1 text-lg font-extrabold leading-7 text-[#0b2d5b]">{article.title}</h3>
                    <div className="mt-5 border-t border-slate-100 pt-4">
                      <button
                        type="button"
                        onClick={() => {
                          setActiveResource(null);
                          setActiveGuideIndex(index);
                        }}
                        className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#0b2d5b] transition hover:text-[#14b8a6]"
                      >
                        <span>{copy.articles.read}</span>
                        <ForwardArrow size={14} />
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          {activeGuideIndex !== null &&
            (activeGuideIndex === 'all' || Boolean(copy.articles.items[activeGuideIndex])) &&
            typeof document !== 'undefined' &&
            createPortal(
              <div
                className="fixed inset-0 z-[120] flex items-center justify-center overscroll-contain bg-[#061830]/65 p-4 backdrop-blur-sm"
                role="dialog"
                aria-modal="true"
                aria-labelledby="library-guide-title"
                onClick={() => {
                  setActiveResource(null);
                  setActiveGuideIndex(null);
                }}
              >
                <div
                  dir={copy.direction}
                  className={`flex max-h-[calc(100dvh-2rem)] w-full flex-col overflow-hidden rounded-[2rem] border border-[#dcebef] bg-white shadow-2xl transition-all ${
                    activeResource ? 'max-w-5xl' : 'max-w-2xl'
                  }`}
                  onClick={(event) => event.stopPropagation()}
                >
                {(() => {
                  const isAllView = activeGuideIndex === 'all';
                  const activeIdx = activeResource ? activeResource.guideIndex : isAllView ? null : activeGuideIndex;
                  const selectedArticle = activeIdx !== null ? copy.articles.items[activeIdx] : undefined;
                  const ModalIcon = activeIdx !== null ? ([Clapperboard, BookOpen, Puzzle][activeIdx] ?? BookOpen) : BookOpen;
                  const headerBg =
                    !selectedArticle || selectedArticle.color === 'navy'
                      ? 'bg-[#0b2d5b]'
                      : selectedArticle.color === 'teal'
                        ? 'bg-[#0d8e83]'
                        : 'bg-[#0e7490]';
                  const LinkArrow = copy.direction === 'rtl' ? ArrowUpLeft : ArrowUpRight;
                  const BackArrow = copy.direction === 'rtl' ? ArrowRight : ArrowLeft;
                  const embedded = activeResource ? getInPlatformEmbedUrl(activeResource.resource.url) : null;
                  const visibleSections =
                    isAllView
                      ? copy.articles.items.map((item, idx) => ({ article: item, index: idx }))
                      : typeof activeGuideIndex === 'number' && copy.articles.items[activeGuideIndex]
                        ? [{ article: copy.articles.items[activeGuideIndex]!, index: activeGuideIndex }]
                        : [];

                  return (
                    <>
                      <div className={`flex items-center justify-between gap-4 px-5 py-4 text-white sm:px-7 sm:py-5 ${headerBg}`}>
                        <div className="flex min-w-0 items-center gap-3.5">
                          {activeResource ? (
                            <button
                              type="button"
                              onClick={() => setActiveResource(null)}
                              aria-label={copy.articles.backToList}
                              title={copy.articles.backToList}
                              className="inline-flex h-10 shrink-0 items-center gap-1.5 rounded-full border border-white/25 bg-white/15 px-3 text-xs font-extrabold text-white transition hover:bg-white/25"
                            >
                              <BackArrow size={16} />
                              <span className="hidden sm:inline">{copy.articles.backToList}</span>
                            </button>
                          ) : (
                            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl border border-white/25 bg-white/15 text-white">
                              <ModalIcon size={21} />
                            </span>
                          )}
                          <div className="min-w-0">
                            <p className="truncate text-xs font-extrabold uppercase tracking-wider text-white/80">
                              {selectedArticle && activeIdx !== null
                                ? `0${activeIdx + 1} · ${selectedArticle.category}`
                                : copy.articles.kicker}
                            </p>
                            <h3 id="library-guide-title" className="mt-0.5 truncate text-base font-extrabold leading-snug sm:text-xl">
                              {activeResource
                                ? activeResource.resource.title
                                : selectedArticle
                                  ? selectedArticle.title
                                  : copy.articles.all}
                            </h3>
                          </div>
                        </div>
                        <div className="flex shrink-0 items-center gap-2">
                          {activeResource && (
                            <a
                              href={activeResource.resource.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex h-9 items-center gap-1.5 rounded-full border border-white/25 bg-white/10 px-3 text-xs font-bold text-white transition hover:bg-white/25"
                            >
                              <span className="hidden sm:inline">{copy.articles.openOriginal}</span>
                              <LinkArrow size={14} />
                            </a>
                          )}
                          <button
                            type="button"
                            onClick={() => {
                              setActiveResource(null);
                              setActiveGuideIndex(null);
                            }}
                            aria-label={copy.articles.closeLabel}
                            className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-white/20 bg-white/10 text-white transition hover:bg-white/25"
                          >
                            <X size={18} />
                          </button>
                        </div>
                      </div>

                      {activeResource && embedded ? (
                        <div className="bg-[#f7fbfc]">
                          {embedded.kind === 'video' ? (
                            <div className="aspect-video w-full bg-black">
                              <iframe
                                key={embedded.embedUrl}
                                src={embedded.embedUrl}
                                title={activeResource.resource.title}
                                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                                allowFullScreen
                                className="h-full w-full border-0"
                              />
                            </div>
                          ) : (
                            <div className="h-[68vh] min-h-[420px] w-full bg-white">
                              <iframe
                                key={embedded.embedUrl}
                                src={embedded.embedUrl}
                                title={activeResource.resource.title}
                                referrerPolicy="no-referrer-when-downgrade"
                                className="h-full w-full border-0"
                              />
                            </div>
                          )}

                          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#dcebef] bg-white px-5 py-3.5 sm:px-6">
                            <p className="text-xs font-medium text-slate-600">{activeResource.resource.subtitle}</p>
                            {selectedArticle && activeIdx !== null && (
                              <div className="flex flex-wrap items-center gap-1.5">
                                {selectedArticle.resources.map((item) => {
                                  const canEmbed = getInPlatformEmbedUrl(item.url) !== null;
                                  const isCurrent = item.url === activeResource.resource.url;
                                  if (!canEmbed) {
                                    return (
                                      <a
                                        key={item.url}
                                        href={item.url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center gap-1 rounded-full border border-[#dcebef] bg-[#f7fbfc] px-2.5 py-1 text-[11px] font-bold text-[#0b2d5b] transition hover:border-[#14b8a6]"
                                      >
                                        <span dir="ltr">{item.level}</span>
                                        <LinkArrow size={11} />
                                      </a>
                                    );
                                  }
                                  return (
                                    <button
                                      key={item.url}
                                      type="button"
                                      onClick={() => setActiveResource({ resource: item, guideIndex: activeIdx })}
                                      className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-[11px] font-extrabold transition ${
                                        isCurrent
                                          ? 'bg-[#0b2d5b] text-white'
                                          : 'border border-[#dcebef] bg-[#f7fbfc] text-[#0b2d5b] hover:border-[#14b8a6] hover:text-[#0d8e83]'
                                      }`}
                                    >
                                      <span dir="ltr">{item.level}</span>
                                    </button>
                                  );
                                })}
                              </div>
                            )}
                          </div>
                        </div>
                      ) : (
                        <div className="min-h-0 flex-1 touch-pan-y space-y-6 overflow-y-auto overscroll-y-contain bg-[#f7fbfc] p-5 [-webkit-overflow-scrolling:touch] sm:p-6">
                          {visibleSections.map(({ article: sectionArticle, index: sectionIdx }) => {
                            const SectionIcon = [Clapperboard, BookOpen, Puzzle][sectionIdx] ?? BookOpen;
                            return (
                              <div key={sectionArticle.category} className="space-y-3">
                                {isAllView && (
                                  <div className="flex items-center gap-2.5 px-1">
                                    <span className="grid h-7 w-7 shrink-0 place-items-center rounded-lg bg-[#0b2d5b] text-white">
                                      <SectionIcon size={14} />
                                    </span>
                                    <span className="text-xs font-extrabold uppercase tracking-wider text-[#0d8e83]">
                                      0{sectionIdx + 1} · {sectionArticle.category}
                                    </span>
                                  </div>
                                )}

                                {sectionArticle.resources.map((resource) => {
                                  const embeddedInfo = getInPlatformEmbedUrl(resource.url);
                                  const levelBadgeClass =
                                    resource.level === 'A1'
                                      ? 'bg-[#0b2d5b] text-[#8ff4e8]'
                                      : resource.level === 'A2'
                                        ? 'bg-[#14b8a6] text-white'
                                        : resource.level === 'B1'
                                          ? 'bg-[#f59e0b] text-[#0b2d5b]'
                                          : resource.level === 'B2'
                                            ? 'bg-[#0e7490] text-white'
                                            : resource.level === 'C1'
                                              ? 'bg-[#4f46e5] text-white'
                                              : 'bg-[#0b2d5b] text-[#8ff4e8]';

                                  const content = (
                                    <>
                                      <div className="flex min-w-0 items-start gap-3.5">
                                        <span
                                          dir="ltr"
                                          className={`mt-0.5 grid h-10 shrink-0 place-items-center rounded-xl font-extrabold tracking-wide ${
                                            resource.level.length > 2 ? 'min-w-[3.25rem] px-2 text-[11px]' : 'w-10 text-xs'
                                          } ${levelBadgeClass}`}
                                        >
                                          {resource.level}
                                        </span>
                                        <div className="min-w-0">
                                          <p className="text-sm font-extrabold text-[#0b2d5b] transition group-hover:text-[#0d8e83] sm:text-[15px]">
                                            {resource.title}
                                          </p>
                                          <p className="mt-1 text-xs leading-5 text-slate-600">{resource.subtitle}</p>
                                        </div>
                                      </div>
                                      <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[#edf8f8] px-3 py-1.5 text-xs font-extrabold text-[#0b2d5b] transition group-hover:bg-[#14b8a6] group-hover:text-white">
                                        <span>
                                          {embeddedInfo
                                            ? embeddedInfo.kind === 'video'
                                              ? copy.articles.watchHere
                                              : copy.articles.readHere
                                            : copy.articles.openResource}
                                        </span>
                                        {embeddedInfo ? (
                                          embeddedInfo.kind === 'video' ? (
                                            <Play size={13} />
                                          ) : (
                                            <BookOpen size={13} />
                                          )
                                        ) : (
                                          <LinkArrow size={14} />
                                        )}
                                      </span>
                                    </>
                                  );

                                  if (embeddedInfo) {
                                    return (
                                      <button
                                        key={resource.url}
                                        type="button"
                                        onClick={() => setActiveResource({ resource, guideIndex: sectionIdx })}
                                        className="group flex w-full items-center justify-between gap-4 rounded-2xl border border-[#dcebef] bg-white p-4 text-start transition hover:-translate-y-0.5 hover:border-[#14b8a6] hover:shadow-md"
                                      >
                                        {content}
                                      </button>
                                    );
                                  }

                                  return (
                                    <a
                                      key={resource.url}
                                      href={resource.url}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      className="group flex items-center justify-between gap-4 rounded-2xl border border-[#dcebef] bg-white p-4 transition hover:-translate-y-0.5 hover:border-[#14b8a6] hover:shadow-md"
                                    >
                                      {content}
                                    </a>
                                  );
                                })}
                              </div>
                            );
                          })}
                        </div>
                      )}
                    </>
                  );
                })()}
              </div>
            </div>,
            document.body,
          )}
          </div>
        </section>

        {/* About Us & Our Values & Purpose */}
        <section id="about" className="relative z-10 py-12 lg:py-16">
          <div className="mx-auto max-w-7xl px-5 lg:px-8">
            <div data-reveal className="mb-10 text-center sm:mb-12">
              <span className="section-kicker">{copy.about.kicker}</span>
              <h2 className="text-balance mt-2.5 text-3xl font-extrabold tracking-tight text-[#0b2d5b] sm:text-4xl">
                {copy.about.titleBefore} <span className="text-[#14b8a6]">{copy.about.titleAccent}</span>
              </h2>
              <p className="mx-auto mt-3 max-w-2xl text-sm leading-7 text-slate-600 sm:text-base">
                {copy.about.subtitle}
              </p>
            </div>

            <div
              data-reveal
              className="rounded-[2.25rem] border border-[#dcebef] bg-white p-3.5 shadow-[0_28px_70px_rgba(11,45,91,0.08)] sm:p-5"
            >
              <div className="grid items-stretch gap-4 sm:gap-5 lg:grid-cols-[.92fr_1.08fr]">
                <div className="flex flex-col justify-between rounded-[1.75rem] border border-[#dcebef]/80 bg-gradient-to-b from-[#f7fbfc] to-[#edf7f8] p-3.5 sm:p-4">
                  <div className="relative aspect-[6/7] w-full overflow-hidden rounded-[1.35rem] bg-[#f7fbfc] shadow-md shadow-[#0b2d5b]/10 ring-1 ring-[#dcebef]">
                    <img
                      src="/assets/aistudio/WhatsApp_Image_2026-12-12_at_15.08.49_73e2002f.jpeg"
                      alt={copy.teacherProfile.photoName}
                      width={1164}
                      height={1351}
                      decoding="async"
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover object-top"
                    />
                  </div>
                  <div className="mt-4 flex items-center justify-between gap-3 px-1 text-start">
                    <div className="min-w-0">
                      <p className="truncate text-lg font-extrabold text-[#0b2d5b]">{copy.teacherProfile.photoName}</p>
                      <p className="mt-0.5 truncate text-xs font-semibold text-slate-600">
                        {copy.teacherProfile.photoRole}
                      </p>
                    </div>
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[#0b2d5b] text-[#8ff4e8] shadow-sm">
                      <GraduationCap size={20} />
                    </span>
                  </div>
                  <div className="mt-4 grid grid-cols-3 divide-x divide-[#dcebef] border-t border-[#dcebef] pt-4 text-center rtl:divide-x-reverse">
                    {copy.teacherProfile.stats.map((stat) => (
                      <div key={stat.label} className="px-2">
                        <strong className="block text-base font-extrabold tabular-nums text-[#0b2d5b] sm:text-lg">
                          {stat.value}
                        </strong>
                        <span className="mt-0.5 block text-[11px] font-semibold text-slate-500">{stat.label}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="relative flex flex-col justify-center overflow-hidden rounded-[1.75rem] border border-[#dcebef]/80 bg-white p-6 text-slate-800 sm:p-8 lg:p-10">
                  <div className="relative z-10">
                    <p className="text-xs font-extrabold tracking-[0.04em] text-[#0d8e83] sm:text-sm">
                      {copy.teacherProfile.title}
                    </p>
                    <FittedFlagHeading
                      text={copy.teacherProfile.subtitle}
                      direction={copy.direction}
                      maxWidthClass="max-w-full"
                      variant="light"
                    />
                    <div className="mt-6 space-y-4 text-[14.5px] leading-7 text-slate-700 sm:text-[15.5px] sm:leading-8">
                      {copy.teacherProfile.paragraphs.map((lines, pIdx) => (
                        <p key={pIdx} className="font-medium">
                          {lines.join(' ')}
                        </p>
                      ))}
                    </div>
                    <blockquote className="mt-6 rounded-2xl border border-[#dcebef] border-s-4 border-s-[#14b8a6] bg-[#f7fbfc] p-5">
                      <p
                        className={
                          language === 'ar'
                            ? 'font-arabic-quote text-[17px] font-bold leading-[1.95] text-[#0b2d5b] sm:text-[19px]'
                            : 'text-sm font-semibold leading-7 text-[#0b2d5b] sm:text-[15px]'
                        }
                      >
                        {copy.teacherProfile.quote}
                      </p>
                      <footer className="mt-3 text-xs font-extrabold text-[#0d8e83] sm:text-sm">
                        {copy.teacherProfile.signature}
                      </footer>
                    </blockquote>
                  </div>
                </div>
              </div>
            </div>

            <div
              id="values-purpose"
              data-reveal
              className="relative mt-8 scroll-mt-24 overflow-hidden rounded-[2.25rem] border border-[#dcebef] bg-white p-6 shadow-[0_24px_60px_rgba(11,45,91,0.06)] sm:p-10 lg:p-12"
            >
              <div
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_92%_8%,rgba(20,184,166,0.08),transparent_42%),radial-gradient(circle_at_8%_92%,rgba(245,158,11,0.06),transparent_42%)]"
                aria-hidden="true"
              />
              <div className="relative z-10">
                <div className="mx-auto max-w-2xl text-center">
                  <div>
                    <span className="section-kicker">{copy.visionMission.kicker}</span>
                  </div>
                  <div className="mt-2.5 inline-block max-w-full">
                    <h3 className="text-balance text-2xl font-extrabold tracking-tight text-[#0b2d5b] sm:text-3xl">
                      {copy.visionMission.title}
                    </h3>
                    <HeadingUnderlineAccent variant="light" size="compact" className="mt-1.5" />
                  </div>
                </div>

                <div className="mt-9 grid gap-4 sm:grid-cols-2 sm:gap-5">
                  {copy.visionMission.items.map((item, idx) => {
                    const PillarIcon = [GraduationCap, BookOpen, Target, Globe2][idx] ?? GraduationCap;
                    return (
                      <div
                        key={item}
                        className="group relative flex flex-col justify-between rounded-2xl border border-[#dcebef] bg-[#f7fbfc]/85 p-5 transition duration-300 hover:-translate-y-0.5 hover:border-[#14b8a6] hover:bg-white hover:shadow-lg hover:shadow-[#0b2d5b]/8 sm:p-6"
                      >
                        <div>
                          <div className="flex items-center justify-between gap-3">
                            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-[#0b2d5b] text-[#8ff4e8] shadow-sm transition duration-300 group-hover:bg-[#14b8a6] group-hover:text-white">
                              <PillarIcon size={20} />
                            </span>
                            <span className="font-mono text-xs font-extrabold tracking-wider tabular-nums text-[#0d8e83]/75 transition group-hover:text-[#0d8e83]">
                              0{idx + 1}
                            </span>
                          </div>
                          <p className="mt-4 text-sm font-medium leading-7 text-slate-700 sm:text-[15px]">
                            {item}
                          </p>
                        </div>
                        <span
                          aria-hidden="true"
                          className="mt-5 block h-0.5 w-10 rounded-full bg-[#14b8a6]/30 transition-all duration-300 group-hover:w-16 group-hover:bg-[#14b8a6]"
                        />
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Services & Partners */}
        <section id="services" className="relative z-10 py-12 lg:py-16">
          <div className="mx-auto max-w-7xl px-5 lg:px-8">
            <div data-reveal className="mb-10 text-center sm:mb-12">
              <span className="section-kicker">{copy.serviceDetails.sectionKicker}</span>
              <h2 className="text-balance mt-2.5 text-3xl font-extrabold tracking-tight text-[#0b2d5b] sm:text-4xl">
                {copy.serviceDetails.sectionTitleBefore}
                {copy.serviceDetails.sectionTitleAccent ? (
                  <>
                    {' '}
                    <span className="text-[#14b8a6]">{copy.serviceDetails.sectionTitleAccent}</span>
                  </>
                ) : null}
              </h2>
              <p className="mx-auto mt-3 max-w-2xl text-sm leading-7 text-slate-600 sm:text-base">
                {copy.serviceDetails.sectionSubtitle}
              </p>
            </div>

            <div data-reveal className="grid items-stretch gap-7 lg:grid-cols-2">
              <div className="relative overflow-hidden rounded-[2rem] border border-[#dcebef] bg-white p-7 text-slate-900 shadow-[0_24px_60px_rgba(11,45,91,0.06)] sm:p-10">
                <div className="relative z-10">
                  <div className="flex items-center justify-between gap-4">
                    <span className="text-xs font-extrabold tracking-[0.08em] text-[#0d8e83]">
                      {copy.serviceDetails.teachingKicker}
                    </span>
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-[#0b2d5b] text-[#8ff4e8] shadow-sm">
                      <BookOpen size={20} />
                    </span>
                  </div>
                  <h3 className="text-balance mt-3 text-2xl font-extrabold leading-snug text-black">
                    {copy.serviceDetails.teachingTitle}
                  </h3>
                  <ul className="mt-7 space-y-3.5 text-sm font-medium leading-7 text-slate-800 sm:text-[15px]">
                    {copy.serviceDetails.teachingItems.map((item) => (
                      <li key={item} className="flex items-start gap-3">
                        <span className="mt-1 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-[#d6f5f1] text-[#0d8e83]">
                          <Check size={14} strokeWidth={3} />
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="relative overflow-hidden rounded-[2rem] border border-[#dcebef] bg-white p-7 text-slate-900 shadow-[0_24px_60px_rgba(11,45,91,0.06)] sm:p-10">
                <div className="relative z-10">
                  <div className="flex items-center justify-between gap-4">
                    <span className="text-xs font-extrabold tracking-[0.08em] text-[#0d8e83]">
                      {copy.serviceDetails.consultingKicker}
                    </span>
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-[#0b2d5b] text-[#8ff4e8] shadow-sm">
                      <BriefcaseBusiness size={20} />
                    </span>
                  </div>
                  <h3 className="text-balance mt-3 text-2xl font-extrabold leading-snug text-black">
                    {copy.serviceDetails.consultingTitle}
                  </h3>
                  <ul className="mt-7 space-y-3.5 text-sm font-medium leading-7 text-slate-800 sm:text-[15px]">
                    {copy.serviceDetails.consultingItems.map((item) => (
                      <li key={item} className="flex items-start gap-3">
                        <span className="mt-1 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-[#d6f5f1] text-[#0d8e83]">
                          <Check size={14} strokeWidth={3} />
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        <FaqSection
          kicker={copy.faq.kicker}
          titleBefore={copy.faq.titleBefore}
          titleAccent={copy.faq.titleAccent}
          subtitle={copy.faq.subtitle}
          items={copy.faq.items}
          direction={copy.direction}
        />

        {/* Booking Form & Online German Course */}
        <section id="join-us" className="relative z-10 px-5 py-12 lg:px-8 lg:py-16">
          <div className="mx-auto max-w-6xl">
            <div className="mb-10 text-center">
              <span className="section-kicker">{copy.booking.kicker}</span>
              <h2 className="text-balance mt-3 text-3xl font-extrabold text-[#0b2d5b] sm:text-4xl">
                {copy.booking.title}
              </h2>
            </div>

            <div
              id="packages"
              data-reveal
              className="rounded-[2rem] border border-[#dcebef] bg-white p-6 shadow-[0_20px_50px_rgba(11,45,91,0.06)] sm:p-9"
            >
              <div className="grid gap-3 border-b border-[#dcebef] pb-5 sm:grid-cols-[1fr_auto_1fr] sm:items-center">
                <div className="flex items-center gap-2 text-sm font-extrabold text-[#0b2d5b]">
                  <CalendarDays size={18} className="text-[#14b8a6]" />
                  <span>{copy.booking.selected}</span>
                </div>
                <span className="text-xs font-extrabold text-[#0b2d5b] sm:text-center">
                  {copy.booking.schedule}
                </span>
                <span className="text-xs font-bold text-[#0d8e83] sm:text-end">{copy.booking.priceLabel}</span>
              </div>

              <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
                {copy.booking.packages.map((item, index) => {
                  const pkgKey = packageKeys[index];
                  const isActive = selectedPackage === pkgKey;
                  const hasPricing = Boolean(item.price && item.duration);
                  return (
                    <button
                      key={item.name}
                      type="button"
                      onClick={() => {
                        setSelectedPackage(pkgKey);
                        if (packageToCourseValue[pkgKey]) {
                          updateForm('language', packageToCourseValue[pkgKey]);
                        }
                      }}
                      className={`flex flex-col justify-between rounded-2xl border p-4 text-start transition ${
                        isActive
                          ? 'border-[#0b2d5b] bg-[#0b2d5b] text-white shadow-md shadow-[#0b2d5b]/15'
                          : 'border-[#dcebef] bg-[#f7fbfc] text-[#0b2d5b] hover:border-[#14b8a6] hover:bg-white'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <span className="block text-sm font-extrabold leading-snug">{item.name}</span>
                          {item.subtitle && (
                            <span
                              className={`mt-1.5 block text-xs font-medium italic leading-snug ${
                                isActive ? 'text-[#8ff4e8]' : 'text-[#0d8e83]'
                              }`}
                            >
                              {item.subtitle}
                            </span>
                          )}
                        </div>
                        {item.badge && (
                          <span
                            className={`shrink-0 text-[10px] font-extrabold ${
                              isActive ? 'text-[#fbbf24]' : 'text-[#b45309]'
                            }`}
                          >
                            {item.badge}
                          </span>
                        )}
                      </div>
                      {hasPricing && (
                        <span
                          className={`mt-3 block text-xs font-bold tabular-nums ${
                            isActive ? 'text-[#8ff4e8]' : 'text-[#0d8e83]'
                          }`}
                        >
                          {item.price}{' '}
                          <span className={isActive ? 'text-blue-200' : 'text-slate-500'}>/ {item.duration}</span>
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>

              <p className="mt-5 flex items-center gap-2 text-xs text-slate-600">
                <Users size={15} className="shrink-0 text-[#14b8a6]" />
                <span>{copy.booking.cohort}</span>
              </p>

              <form id="contact-form" onSubmit={handleJoinSubmit} className="mt-8 grid gap-x-5 gap-y-5 sm:grid-cols-2">
                <label className="block text-sm font-bold text-[#0b2d5b]">
                  <span className="mb-2 block">{copy.booking.fullName}</span>
                  <input
                    required
                    minLength={2}
                    maxLength={120}
                    value={form.name}
                    onChange={(event) => updateForm('name', event.target.value)}
                    type="text"
                    autoComplete="name"
                    placeholder={copy.booking.fullName}
                    className="min-h-[52px] w-full rounded-2xl border border-[#dcebef] bg-[#f8fbfc] px-4 text-sm font-normal outline-none transition placeholder:text-slate-400 focus:border-[#14b8a6] focus:bg-white focus:ring-4 focus:ring-[#14b8a6]/10"
                  />
                </label>

                <label className="block text-sm font-bold text-[#0b2d5b]">
                  <span className="mb-2 block">{copy.booking.phone}</span>
                  <input
                    required
                    minLength={5}
                    maxLength={40}
                    value={form.phone}
                    onChange={(event) => updateForm('phone', event.target.value)}
                    type="tel"
                    autoComplete="tel"
                    dir="ltr"
                    placeholder="06 00 00 00 00"
                    className="min-h-[52px] w-full rounded-2xl border border-[#dcebef] bg-[#f8fbfc] px-4 text-sm font-normal outline-none transition placeholder:text-slate-400 focus:border-[#14b8a6] focus:bg-white focus:ring-4 focus:ring-[#14b8a6]/10"
                  />
                </label>

                <label className="block text-sm font-bold text-[#0b2d5b]">
                  <span className="mb-2 block">{copy.booking.language}</span>
                  <select
                    required
                    value={form.language}
                    onChange={(event) => {
                      const nextVal = event.target.value;
                      updateForm('language', nextVal);
                      if (courseValueToPackage[nextVal]) {
                        setSelectedPackage(courseValueToPackage[nextVal]);
                      }
                    }}
                    className="min-h-[52px] w-full rounded-2xl border border-[#dcebef] bg-[#f8fbfc] px-4 text-sm font-normal outline-none transition focus:border-[#14b8a6] focus:bg-white focus:ring-4 focus:ring-[#14b8a6]/10"
                  >
                    {copy.booking.courseOptions.map((item) => (
                      <option key={item.value} value={item.value}>
                        {item.label}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="block text-sm font-bold text-[#0b2d5b]">
                  <span className="mb-2 block">{copy.booking.level}</span>
                  <select
                    required
                    value={form.currentLevel}
                    onChange={(event) => updateForm('currentLevel', event.target.value)}
                    className="min-h-[52px] w-full rounded-2xl border border-[#dcebef] bg-[#f8fbfc] px-4 text-sm font-normal outline-none transition focus:border-[#14b8a6] focus:bg-white focus:ring-4 focus:ring-[#14b8a6]/10"
                  >
                    {copy.booking.levels.map((level) => (
                      <option key={level} value={level === copy.booking.levels[0] ? '' : level}>
                        {level}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="block text-sm font-bold text-[#0b2d5b]">
                  <span className="mb-2 block">{copy.booking.time}</span>
                  <select
                    required
                    value={form.classTime}
                    onChange={(event) => updateForm('classTime', event.target.value)}
                    className="min-h-[52px] w-full rounded-2xl border border-[#dcebef] bg-[#f8fbfc] px-4 text-sm font-normal outline-none transition focus:border-[#14b8a6] focus:bg-white focus:ring-4 focus:ring-[#14b8a6]/10"
                  >
                    {copy.booking.times.map((time) => (
                      <option key={time} value={time === copy.booking.times[0] ? '' : time}>
                        {time}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="block text-sm font-bold text-[#0b2d5b]">
                  <span className="mb-2 block">{copy.booking.email}</span>
                  <input
                    required
                    minLength={5}
                    maxLength={254}
                    value={form.emailAddress}
                    onChange={(event) => updateForm('emailAddress', event.target.value)}
                    type="email"
                    autoComplete="email"
                    dir="ltr"
                    placeholder="email@example.com"
                    className="min-h-[52px] w-full rounded-2xl border border-[#dcebef] bg-[#f8fbfc] px-4 text-sm font-normal outline-none transition placeholder:text-slate-400 focus:border-[#14b8a6] focus:bg-white focus:ring-4 focus:ring-[#14b8a6]/10"
                  />
                </label>

                <label className="block text-sm font-bold text-[#0b2d5b] sm:col-span-2">
                  <span className="mb-2 block">{copy.booking.notes}</span>
                  <textarea
                    maxLength={2000}
                    value={form.message}
                    onChange={(event) => updateForm('message', event.target.value)}
                    rows={4}
                    placeholder={copy.booking.notePlaceholder}
                    className="w-full resize-y rounded-2xl border border-[#dcebef] bg-[#f8fbfc] px-4 py-3.5 text-sm font-normal outline-none transition placeholder:text-slate-400 focus:border-[#14b8a6] focus:bg-white focus:ring-4 focus:ring-[#14b8a6]/10"
                  />
                </label>

                <div className="pointer-events-none absolute -left-[9999px] h-0 w-0 overflow-hidden opacity-0" aria-hidden="true">
                  <label>
                    Website
                    <input
                      type="text"
                      name="website"
                      tabIndex={-1}
                      autoComplete="off"
                      value={honeypot}
                      onChange={(event) => setHoneypot(event.target.value)}
                    />
                  </label>
                </div>

                <div className="sm:col-span-2">
                  <HumanVerification
                    language={language}
                    resetSignal={humanResetSignal}
                    onVerifiedChange={(ok, token) => {
                      setHumanVerified(ok);
                      setTurnstileToken(token);
                      if (ok && submitMessage === 'human') {
                        setSubmitMessage(null);
                      }
                    }}
                  />
                </div>

                <div className="sm:col-span-2">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="btn-shine relative mx-auto flex min-h-[46px] w-full items-center justify-center overflow-hidden rounded-full bg-[#14b8a6] px-5 text-sm font-extrabold text-white shadow-lg shadow-[#14b8a6]/25 transition hover:-translate-y-0.5 hover:bg-[#0d9e8f] disabled:cursor-not-allowed disabled:opacity-60 sm:w-1/2"
                  >
                    {isSubmitting ? '...' : copy.booking.submit}
                  </button>

                  <div className="mx-auto my-4 flex w-full items-center gap-4 text-xs font-bold text-slate-400 sm:w-1/2">
                    <span className="h-px flex-1 bg-slate-200" />
                    <span>{copy.booking.or}</span>
                    <span className="h-px flex-1 bg-slate-200" />
                  </div>

                  <a
                    href={buildWhatsAppBookingUrl()}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-shine relative mx-auto flex min-h-[46px] w-full items-center justify-center gap-2 overflow-hidden rounded-full bg-[#22c55e] px-5 py-2 text-center text-sm font-extrabold leading-snug text-white shadow-lg shadow-[#22c55e]/20 transition hover:-translate-y-0.5 hover:bg-[#16a34a] sm:w-1/2"
                  >
                    <MessageCircle size={18} className="shrink-0" />
                    <span>
                      {copy.booking.whatsapp} (<span dir="ltr">+49 176 86192579</span>)
                    </span>
                  </a>

                  {submitMessage && (
                    <div
                      role={submitMessage === 'success' ? 'status' : 'alert'}
                      aria-live="polite"
                      className={`mt-5 flex items-start gap-3.5 rounded-2xl border-2 px-5 py-4 shadow-sm ${
                        submitMessage === 'success'
                          ? 'border-[#10b981]/50 bg-[#ecfdf5] text-[#064e3b]'
                          : submitMessage === 'error'
                            ? 'border-[#f43f5e]/45 bg-[#fff1f2] text-[#881337]'
                            : 'border-[#f59e0b]/50 bg-[#fffbeb] text-[#92400e]'
                      }`}
                    >
                      {submitMessage === 'success' ? (
                        <CheckCircle2 size={22} className="mt-0.5 shrink-0 text-[#059669]" />
                      ) : (
                        <AlertCircle
                          size={22}
                          className={`mt-0.5 shrink-0 ${
                            submitMessage === 'error' ? 'text-[#e11d48]' : 'text-[#d97706]'
                          }`}
                        />
                      )}
                      <div className="min-w-0 flex-1">
                        <p className="text-sm font-extrabold">
                          {submitMessage === 'success'
                            ? copy.booking.feedback.successTitle
                            : submitMessage === 'error'
                              ? copy.booking.feedback.errorTitle
                              : copy.booking.feedback.warningTitle}
                        </p>
                        <p className="mt-0.5 text-sm font-medium leading-relaxed">
                          {submitMessage === 'success'
                            ? copy.booking.success
                            : submitMessage === 'missing'
                              ? copy.booking.missing
                              : submitMessage === 'human'
                                ? copy.booking.humanVerifyMissing
                                : copy.booking.error}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={dismissBookingStatus}
                        aria-label={copy.articles.closeLabel}
                        className="shrink-0 rounded-lg p-1 opacity-70 transition hover:bg-black/5 hover:opacity-100"
                      >
                        <X size={16} />
                      </button>
                    </div>
                  )}

                  {(submitMessage === 'missing' || submitMessage === 'human') &&
                    typeof document !== 'undefined' &&
                    createPortal(
                      <div
                        dir={copy.direction}
                        role="alert"
                        className="fixed inset-x-4 top-24 z-[115] mx-auto flex max-w-lg items-start gap-3 rounded-2xl border-2 border-[#f59e0b] bg-[#fffbeb] px-4 py-3.5 text-[#92400e] shadow-2xl shadow-[#0b2d5b]/15"
                      >
                        <AlertCircle size={20} className="mt-0.5 shrink-0 text-[#d97706]" />
                        <div className="min-w-0 flex-1">
                          <p className="text-sm font-extrabold">{copy.booking.feedback.warningTitle}</p>
                          <p className="mt-0.5 text-xs font-semibold leading-relaxed">
                            {submitMessage === 'missing' ? copy.booking.missing : copy.booking.humanVerifyMissing}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={dismissBookingStatus}
                          aria-label={copy.articles.closeLabel}
                          className="shrink-0 rounded-lg p-1 text-[#b45309] transition hover:bg-[#fde68a]/50"
                        >
                          <X size={16} />
                        </button>
                      </div>,
                      document.body,
                    )}

                  {statusPopup &&
                    typeof document !== 'undefined' &&
                    createPortal(
                      <div
                        dir={copy.direction}
                        className="fixed inset-0 z-[130] flex items-center justify-center overscroll-contain bg-[#061830]/65 p-4 backdrop-blur-sm"
                        role="alertdialog"
                        aria-modal="true"
                        aria-labelledby="booking-status-modal-title"
                        onClick={dismissBookingStatus}
                      >
                        <div
                          className="relative w-full max-w-md rounded-[2rem] border border-[#dcebef] bg-white p-7 text-center shadow-2xl sm:p-8"
                          onClick={(event) => event.stopPropagation()}
                        >
                          <button
                            type="button"
                            onClick={dismissBookingStatus}
                            aria-label={copy.articles.closeLabel}
                            className={`absolute top-5 grid h-9 w-9 place-items-center rounded-full border border-[#dcebef] bg-[#f8fbfc] text-slate-500 transition hover:border-[#14b8a6] hover:text-[#0b2d5b] ${
                              copy.direction === 'rtl' ? 'left-5' : 'right-5'
                            }`}
                          >
                            <X size={17} />
                          </button>

                          <div
                            className={`mx-auto grid h-16 w-16 place-items-center rounded-2xl ${
                              statusPopup === 'success'
                                ? 'bg-[#ecfdf5] text-[#059669] ring-4 ring-[#10b981]/15'
                                : 'bg-[#fff1f2] text-[#e11d48] ring-4 ring-[#f43f5e]/15'
                            }`}
                          >
                            {statusPopup === 'success' ? (
                              <CheckCircle2 size={34} />
                            ) : (
                              <AlertCircle size={34} />
                            )}
                          </div>

                          <h3
                            id="booking-status-modal-title"
                            className={`mt-5 text-2xl font-extrabold ${
                              statusPopup === 'success' ? 'text-[#0b2d5b]' : 'text-[#881337]'
                            }`}
                          >
                            {statusPopup === 'success'
                              ? copy.booking.feedback.successTitle
                              : copy.booking.feedback.errorTitle}
                          </h3>

                          <p className="mt-3 text-sm leading-7 text-slate-600">
                            {statusPopup === 'success'
                              ? copy.booking.feedback.successBody
                              : copy.booking.feedback.errorBody}
                          </p>

                          {statusPopup === 'success' && lastSubmittedSummary && (
                            <div className="mt-5 rounded-2xl border border-[#dcebef] bg-[#f7fbfc] px-4 py-3 text-start">
                              <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#0d8e83]">
                                {copy.booking.feedback.successCourseLabel}
                              </p>
                              <p className="mt-1 text-sm font-bold text-[#0b2d5b]">
                                {lastSubmittedSummary.course}
                              </p>
                              <p className="mt-0.5 text-xs font-medium text-slate-500">
                                {lastSubmittedSummary.name} · {lastSubmittedSummary.time}
                              </p>
                            </div>
                          )}

                          <div className="mt-6 flex flex-col gap-2.5">
                            {statusPopup === 'error' && (
                              <a
                                href={buildWhatsAppBookingUrl()}
                                target="_blank"
                                rel="noreferrer"
                                className="flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-[#22c55e] px-5 text-sm font-extrabold text-white shadow-lg shadow-[#22c55e]/20 transition hover:bg-[#16a34a]"
                              >
                                <MessageCircle size={18} />
                                <span>{copy.booking.feedback.errorWhatsapp}</span>
                              </a>
                            )}
                            <button
                              type="button"
                              onClick={dismissBookingStatus}
                              className={`min-h-[48px] w-full rounded-full px-6 text-sm font-extrabold transition ${
                                statusPopup === 'success'
                                  ? 'bg-[#0b2d5b] text-white shadow-lg shadow-[#0b2d5b]/15 hover:bg-[#14b8a6]'
                                  : 'border border-[#dcebef] bg-[#f8fbfc] text-[#0b2d5b] hover:border-[#0b2d5b]/30 hover:bg-white'
                              }`}
                            >
                              {statusPopup === 'success'
                                ? copy.booking.feedback.successClose
                                : copy.booking.feedback.errorRetry}
                            </button>
                          </div>
                        </div>
                      </div>,
                      document.body,
                    )}
                </div>
              </form>
            </div>
          </div>

          <div id="online-course" className="mt-10 sm:mt-12">
            <OnlineCourseRequirements language={language} />
          </div>
        </section>

        {/* Partners & Institutions */}
        <section id="partners" className="relative z-10 py-12 lg:py-16">
          <div className="mx-auto max-w-7xl px-5 lg:px-8">
            <div
              data-reveal
              className="rounded-[2rem] border border-[#dcebef] bg-white p-7 text-center shadow-sm sm:p-10 lg:p-12"
            >
              <p className="text-xs font-extrabold tracking-[0.08em] text-[#0d8e83]">{copy.partners.kicker}</p>
              <h3 className="mt-2 text-2xl font-extrabold text-[#0b2d5b] sm:text-3xl">{copy.partners.title}</h3>
              <p className="mx-auto mt-3 max-w-2xl text-sm leading-7 text-slate-600">{copy.partners.subtitle}</p>
              <PartnerLogos />
            </div>
          </div>
        </section>

        {/* Bottom CTA */}
        <section
          id="contact"
          className="relative z-10 mx-5 mb-16 mt-4 overflow-hidden rounded-[2rem] bg-[#0b2d5b] shadow-2xl shadow-[#0b2d5b]/15 lg:mx-auto lg:max-w-7xl"
        >
          {!skylineBgFailed && (
            <div className="pointer-events-none absolute inset-0" aria-hidden="true">
              <img
                src={germanySkyline}
                alt=""
                className={`h-full w-full object-cover object-bottom opacity-60 ${
                  copy.direction === 'rtl' ? 'scale-x-[-1]' : ''
                }`}
              />
              <div className="absolute inset-0 bg-gradient-to-b from-[#0b2d5b]/82 via-[#0b2d5b]/56 to-[#0b2d5b]/76" />
            </div>
          )}
          <div data-reveal className="relative px-6 py-14 text-center sm:px-12 lg:py-20">
            <div className="cta-orb" aria-hidden="true" />
            <span className="relative text-xs font-extrabold tracking-widest text-[#8ff4e8]">{copy.contact.kicker}</span>
            <h2 className="text-balance relative mx-auto mt-4 max-w-2xl text-3xl font-extrabold leading-tight text-white sm:text-4xl">
              {copy.contact.titleBefore} <span className="text-[#14b8a6]">{copy.contact.titleAccent}</span>
            </h2>
            <p className="relative mx-auto mt-4 max-w-xl text-sm leading-7 text-blue-100 sm:text-base">
              {copy.contact.description}
            </p>
            <div className="relative mx-auto mt-8">
              <a
                href="#join-us"
                className="inline-flex min-h-[52px] items-center justify-center rounded-full bg-[#f59e0b] px-8 font-extrabold text-[#0b2d5b] shadow-xl shadow-[#f59e0b]/25 transition hover:-translate-y-0.5 hover:bg-[#ffb41d]"
              >
                {copy.contact.join}
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="relative z-10 overflow-hidden border-t border-[#dcebef] bg-white/95 backdrop-blur-md">
        {!skylineBgFailed && (
          <div className="theme-skyline-mask pointer-events-none absolute inset-x-0 bottom-0 h-52 opacity-[0.14]" aria-hidden="true">
            <img
              src={germanySkyline}
              alt=""
              className={`h-full w-full object-cover object-bottom ${copy.direction === 'rtl' ? 'scale-x-[-1]' : ''}`}
            />
          </div>
        )}
        <div className="relative mx-auto grid max-w-7xl gap-10 px-5 py-12 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.1fr] lg:px-8">
          <div>
            <a
              href="#top"
              className="inline-flex items-center"
              aria-label={`Lingoin ${copy.nav.tagline}`}
            >
              <img
                src="/assets/aistudio/lingoin_logo_3d_e8849b28.png"
                alt="Lingoin"
                className="h-12 w-auto object-contain sm:h-14 lg:h-[4.25rem] transition-transform duration-200 hover:scale-[1.02] filter drop-shadow-[0_2px_4px_rgba(11,45,91,0.08)]"
              />
            </a>
            <p className="mt-5 max-w-xs text-sm leading-7 text-slate-600">{copy.footer.description}</p>
            <div className="mt-5 flex gap-2.5">
              <a
                href="https://www.instagram.com/lingoin_/"
                target="_blank"
                rel="noreferrer"
                className="social"
                aria-label="Instagram"
              >
                <Instagram size={16} />
              </a>
              <a
                href="https://www.facebook.com/people/Lingoin/61597052251451/"
                target="_blank"
                rel="noreferrer"
                className="social"
                aria-label="Facebook"
              >
                <Facebook size={16} />
              </a>
            </div>
          </div>

          <div>
            <h3 className="font-extrabold text-[#0b2d5b]">{copy.footer.quick}</h3>
            <div className="mt-5 space-y-3 text-sm text-slate-600">
              {copy.footer.nav.map((item, index) => (
                <a
                  key={item}
                  href={['#programs', '#guides', '#services', '#faq'][index]}
                  className="block transition hover:text-[#14b8a6]"
                >
                  {item}
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-extrabold text-[#0b2d5b]">{copy.footer.programs}</h3>
            <div className="mt-5 space-y-3 text-sm text-slate-600">
              {copy.footer.courseNames.map((item) => (
                <a key={item} href="#programs" className="block transition hover:text-[#14b8a6]">
                  {item}
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-extrabold text-[#0b2d5b]">{copy.footer.contact}</h3>
            <div className="mt-5 space-y-4 text-sm text-slate-600">
              <p className="flex items-center gap-2.5">
                <Mail size={16} className="shrink-0 text-[#14b8a6]" />
                <span>{copy.footer.email}</span>
              </p>
              <a
                href="https://wa.me/4917686192579"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2.5 transition hover:text-[#14b8a6]"
                aria-label="WhatsApp Germany"
              >
                <svg viewBox="0 0 32 32" fill="currentColor" className="h-4 w-4 shrink-0 text-[#22c55e]" aria-hidden="true">
                  <path d="M16.04 2.67A13.25 13.25 0 0 0 4.68 22.75L3.2 28.17l5.55-1.46a13.26 13.26 0 1 0 7.29-24.04Zm0 24.3c-2.03 0-4.02-.55-5.77-1.6l-.41-.25-3.29.86.88-3.2-.27-.42a10.94 10.94 0 1 1 8.86 4.61Zm6-8.2c-.33-.17-1.95-.96-2.25-1.07-.3-.11-.52-.17-.74.17-.22.33-.85 1.07-1.04 1.29-.19.22-.39.25-.72.08-.33-.17-1.39-.51-2.65-1.63-.98-.87-1.64-1.95-1.83-2.28-.19-.33-.02-.51.14-.68.15-.15.33-.39.5-.58.17-.19.22-.33.33-.55.11-.22.06-.41-.03-.58-.08-.17-.74-1.79-1.01-2.45-.27-.64-.54-.55-.74-.56h-.63c-.22 0-.58.08-.88.41-.3.33-1.15 1.12-1.15 2.73s1.18 3.17 1.34 3.39c.17.22 2.32 3.54 5.62 4.97.79.34 1.41.54 1.89.69.79.25 1.5.22 2.06.13.63-.09 1.95-.8 2.23-1.57.28-.77.28-1.43.19-1.57-.08-.14-.3-.22-.63-.39Z" />
                </svg>
                <span dir="ltr">{copy.footer.phones[0]}</span>
              </a>
              <p className="flex items-center gap-2.5">
                <Phone size={16} className="shrink-0 text-[#14b8a6]" />
                <span dir="ltr">{copy.footer.phones[1]}</span>
              </p>
              <p className="flex items-center gap-2.5">
                <MapPin size={16} className="shrink-0 text-[#14b8a6]" />
                <span>{copy.footer.locations[0]}</span>
              </p>
              <p className="flex items-center gap-2.5">
                <MapPin size={16} className="shrink-0 text-[#14b8a6]" />
                <span>{copy.footer.locations[1]}</span>
              </p>
            </div>
          </div>
        </div>
        <div className="relative flex flex-col items-center justify-between gap-3 border-t border-[#dcebef] px-5 py-5 text-center text-xs text-slate-500 sm:flex-row sm:flex-wrap lg:px-8">
          <span>{copy.footer.copyright}</span>
          <span className="inline-flex flex-wrap items-center justify-center gap-1.5">
            <span>{copy.footer.developedBy}</span>
            <a
              href="https://www.instagram.com/serveme_agency/"
              target="_blank"
              rel="noopener noreferrer"
              dir="ltr"
              className="inline-flex items-center gap-1 font-bold text-[#0b2d5b] underline-offset-4 transition hover:text-[#0d8e83] hover:underline"
            >
              <Instagram size={13} className="shrink-0 text-[#0d8e83]" />
              <span>serveme_agency</span>
            </a>
          </span>
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => {
                window.scrollTo({ top: 0 });
                setShowPolicy('privacy');
              }}
              className="transition hover:text-[#0b2d5b]"
            >
              {copy.footer.privacy}
            </button>
            <span>•</span>
            <button
              type="button"
              onClick={() => {
                window.scrollTo({ top: 0 });
                setShowPolicy('terms');
              }}
              className="transition hover:text-[#0b2d5b]"
            >
              {copy.footer.terms}
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
