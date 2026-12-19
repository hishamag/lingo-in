import { useEffect, useState } from 'react';
import germanySkyline from '@/assets/images/germany_skyline_hero_1796409944653.jpg';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  Beer,
  BookOpen,
  BriefcaseBusiness,
  Building2,
  Check,
  CheckCircle2,
  Clock3,
  Coffee,
  FileText,
  Globe2,
  GraduationCap,
  Headphones,
  Heart,
  Languages,
  MapPin,
  MessageCircle,
  Music,
  Plane,
  Stethoscope,
  Train,
  UtensilsCrossed,
  Wrench,
} from 'lucide-react';

type Language = 'en' | 'fr' | 'de' | 'ar';

type PathwayStep = {
  phase: string;
  title: string;
  duration: string;
  body: string;
  points: string[];
  icon: typeof Globe2;
};

type AusbildungField = {
  title: string;
  salary: string;
  duration: string;
  icon: typeof Stethoscope;
  description: string;
};

type ExamItem = {
  name: string;
  level: string;
  body: string;
  icon: typeof Award;
};

type CultureCard = {
  title: string;
  subtitle: string;
  body: string;
  icon: typeof Beer;
  accent: string;
};

type CultureTip = {
  flag: string;
  title: string;
  body: string;
};

type PathwayCopy = {
  back: string;
  badge: string;
  slogan: string;
  heroTitleBefore: string;
  heroTitleAccent: string;
  heroTitleAfter: string;
  heroSubtitle: string;
  startBtn: string;
  seePlanBtn: string;
  journeyCardTitle: string;
  journeyCardSubtitle: string;
  journeySteps: string[];
  stats: { value: string; label: string }[];
  pathwayKicker: string;
  pathwayTitleBefore: string;
  pathwayTitleAccent: string;
  pathwaySubtitle: string;
  whatYouLearn: string;
  steps: PathwayStep[];
  examsKicker: string;
  examsTitleBefore: string;
  examsTitleAccent: string;
  examsSubtitle: string;
  exams: ExamItem[];
  examCompareTitle: string;
  examCompareBody: string;
  ausbildungKicker: string;
  ausbildungTitleBefore: string;
  ausbildungTitleAccent: string;
  ausbildungSubtitle: string;
  ausbildungFields: AusbildungField[];
  goodToKnowLabel: string;
  goodToKnowBody: string;
  cultureKicker: string;
  cultureTitleBefore: string;
  cultureTitleAccent: string;
  cultureSubtitle: string;
  cultureCards: CultureCard[];
  cultureTipsTitle: string;
  cultureTipsSubtitle: string;
  cultureTips: CultureTip[];
  inEveryCourseLabel: string;
  inEveryCourseBody: string;
  visaKicker: string;
  visaTitleBefore: string;
  visaTitleAccent: string;
  visaSubtitle: string;
  visaFeatures: { icon: typeof FileText; title: string; body: string }[];
  embassyTitle: string;
  embassySubtitle: string;
  embassyDocs: string[];
  embassyTime: string;
  whyKicker: string;
  whyTitleBefore: string;
  whyTitleAccent: string;
  whyCards: { icon: typeof GraduationCap; title: string; body: string }[];
  ctaKicker: string;
  ctaTitleBefore: string;
  ctaTitleAccent: string;
  ctaSubtitle: string;
  ctaBook: string;
  footer: string;
};

const pathwayCopy: Record<Language, PathwayCopy> = {
  en: {
    back: 'Back to website',
    badge: 'German Pathway · Morocco → Germany',
    slogan: 'From zero German to your future in Germany.',
    heroTitleBefore: 'From zero German to your',
    heroTitleAccent: 'Ausbildung',
    heroTitleAfter: 'in Germany.',
    heroSubtitle:
      'A complete path: learn German (A1, A2, B1, B2, C1, B2 Pflege), prepare for Goethe and ÖSD exams, and get full support finding an Ausbildung contract and navigating the visa process — all guided by an experienced DaF/DaZ lecturer based in Germany.',
    startBtn: 'Start your pathway',
    seePlanBtn: 'See the full plan',
    journeyCardTitle: 'Your journey to Germany',
    journeyCardSubtitle: 'Step-by-step guidance',
    journeySteps: ['Learn German A1 → B2', 'Pass Goethe or ÖSD B1', 'Find your Ausbildung', 'Visa interview & departure'],
    stats: [
      { value: '6 months', label: 'Zero to B1 with daily practice' },
      { value: '€1,100+', label: 'Monthly salary during Ausbildung' },
      { value: '3 years', label: 'Dual vocational training program' },
      { value: 'Goethe & ÖSD', label: 'Official exam preparation' },
    ],
    pathwayKicker: 'The complete pathway',
    pathwayTitleBefore: 'Five phases from',
    pathwayTitleAccent: 'A1 to Germany',
    pathwaySubtitle:
      'Each phase builds on the last. You move at your own pace, while the structure keeps you on track toward your goal.',
    whatYouLearn: 'What you will learn',
    steps: [
      {
        phase: 'Phase 1',
        title: 'A1 · Foundations',
        duration: '8–10 weeks',
        body: 'Start from zero. Learn the alphabet, numbers, greetings, and everyday vocabulary. Build confidence with simple introductions and basic conversations.',
        points: ['German pronunciation and alphabet', 'Greetings and self-introduction', 'Numbers, days, and time', 'Basic sentence structure'],
        icon: BookOpen,
      },
      {
        phase: 'Phase 2',
        title: 'A2 · Everyday communication',
        duration: '8–10 weeks',
        body: 'Handle daily situations: shopping, ordering food, asking directions, and talking about family and work. Grammar becomes practical, not abstract.',
        points: ['Past and future tenses', 'Shopping and directions', 'Describing routines and plans', 'Simple writing: emails and messages'],
        icon: MessageCircle,
      },
      {
        phase: 'Phase 3',
        title: 'B1 · Independent communication',
        duration: '8–10 weeks',
        body: 'Express opinions, describe experiences, and handle travel situations. This is the level required for most visa applications and Ausbildung programs.',
        points: ['Goethe or ÖSD B1 exam preparation', 'Opinions, arguments, and discussions', 'Travel and workplace scenarios', 'Writing letters and formal emails'],
        icon: Headphones,
      },
      {
        phase: 'Phase 4',
        title: 'B2 · Professional fluency',
        duration: '12–14 weeks',
        body: 'Communicate fluently in professional and academic settings. Understand complex texts and participate in detailed discussions about your field.',
        points: ['Advanced grammar and idioms', 'Professional and workplace German', 'Interview and application coaching', 'Exam preparation for Goethe or ÖSD B2'],
        icon: BriefcaseBusiness,
      },
      {
        phase: 'Phase 5',
        title: 'Ausbildung & visa support',
        duration: 'Ongoing',
        body: 'We guide you through finding an Ausbildung contract, preparing documents, and navigating the visa interview at the German embassy in Rabat.',
        points: ['CV (Lebenslauf) and cover letter (Anschreiben)', 'Embassy interview preparation', 'Contract review and employer matching', 'Visa application guidance'],
        icon: Plane,
      },
    ],
    examsKicker: 'Official certifications',
    examsTitleBefore: 'Exam preparation that',
    examsTitleAccent: 'opens doors',
    examsSubtitle:
      'We prepare you for the two most recognized German language certificates required for Ausbildung and visa applications.',
    exams: [
      {
        name: 'Goethe-Zertifikat',
        level: 'A1, A2, B1, B2, C1, B2 Pflege',
        body: 'The most recognized German language certificate worldwide. Accepted by all German embassies and authorities for visa and Ausbildung applications.',
        icon: Award,
      },
      {
        name: 'ÖSD Zertifikat',
        level: 'A1, A2, B1, B2, C1, B2 Pflege',
        body: 'Internationally recognized Austrian/DACH German certificate accepted by German and Austrian authorities for visas, Ausbildung, and healthcare careers, with modular exam options.',
        icon: FileText,
      },
    ],
    examCompareTitle: 'Goethe vs. ÖSD — which should you choose?',
    examCompareBody:
      'Both are equally recognized by German authorities. Goethe-Zertifikat offers testing centers in Rabat and Casablanca, while ÖSD Zertifikat (co-developed with Goethe for B1) provides flexible exam dates and modular retake options across Reading, Listening, Writing, and Speaking. We help you choose based on your timeline and strengths.',
    ausbildungKicker: 'Ausbildung opportunities',
    ausbildungTitleBefore: 'Top fields for',
    ausbildungTitleAccent: 'Moroccan learners',
    ausbildungSubtitle:
      'Ausbildung (dual vocational training) lets you earn while you learn. You split your time between a company and a vocational school, gaining a recognized German qualification in 3 years.',
    ausbildungFields: [
      {
        title: 'Nursing & healthcare',
        salary: '€1,100–1,300 / month',
        duration: '3 years',
        icon: Stethoscope,
        description:
          'The highest-demand Ausbildung in Germany. Moroccan nursing diplomas are recognized, making this a fast track to working in German hospitals and care facilities.',
      },
      {
        title: 'IT & software',
        salary: '€900–1,200 / month',
        duration: '3 years',
        icon: Globe2,
        description:
          'Train as an IT specialist (Fachinformatiker) in application development or system integration. Strong job market and excellent career progression.',
      },
      {
        title: 'Electrical & mechanical',
        salary: '€800–1,100 / month',
        duration: '3–3.5 years',
        icon: Wrench,
        description:
          'Mechatronics, electronics, and industrial mechanics. Germany’s manufacturing sector needs skilled technicians for Industry 4.0 and renewable energy.',
      },
      {
        title: 'Hospitality & tourism',
        salary: '€750–1,000 / month',
        duration: '3 years',
        icon: Building2,
        description:
          'Hotel management, restaurant services, and tourism. A practical path for learners who enjoy customer-facing roles and international environments.',
      },
    ],
    goodToKnowLabel: 'Good to know:',
    goodToKnowBody:
      'During Ausbildung, you earn a monthly training salary (Ausbildungsvergütung) from your employer. After completing the program, most trainees receive a permanent job offer from the same company.',
    cultureKicker: 'More than the language',
    cultureTitleBefore: 'Discover',
    cultureTitleAccent: 'German culture',
    cultureSubtitle:
      'Language is only half the journey. Understanding how Germans live, work, and celebrate helps you feel at home — and it makes passing the embassy interview and settling in much easier.',
    cultureCards: [
      {
        title: 'Feste & Feiertage',
        subtitle: 'Festivals & holidays',
        body: 'Oktoberfest, Karneval, Christmas markets (Weihnachtsmärkte), and Easter traditions. Every region in Germany has its own proud local celebrations.',
        icon: Beer,
        accent: '#f59e0b',
      },
      {
        title: 'Kaffee & Kuchen',
        subtitle: 'Coffee & cake culture',
        body: 'A beloved Sunday afternoon ritual. Friends and family gather for coffee and a slice of cake — Germany has over 3,000 types of cake to discover.',
        icon: Coffee,
        accent: '#14b8a6',
      },
      {
        title: 'Brotkultur',
        subtitle: 'Bread culture',
        body: 'Germany has more than 3,000 varieties of bread and is UNESCO-recognized for its bread culture. Bakeries (Bäckereien) are on nearly every corner.',
        icon: BookOpen,
        accent: '#06b6d4',
      },
      {
        title: 'Essen & Trinken',
        subtitle: 'Food & drink',
        body: 'Pretzels (Brezeln), regional dishes, and Berlin-born döner kebab — German culinary life blends hearty local classics with diverse modern street food.',
        icon: UtensilsCrossed,
        accent: '#f59e0b',
      },
      {
        title: 'Musik & Kunst',
        subtitle: 'Music & art',
        body: 'From Bach and Beethoven to world-class museums and cultural festivals, Germany offers a vibrant arts scene in every major city.',
        icon: Music,
        accent: '#14b8a6',
      },
      {
        title: 'Direktheit & Pünktlichkeit',
        subtitle: 'Directness & punctuality',
        body: 'Germans value honesty and being on time. It is not rude — it is respect. Understanding this helps you fit in at work and in daily life.',
        icon: Clock3,
        accent: '#06b6d4',
      },
    ],
    cultureTipsTitle: 'Cultural tips for everyday life',
    cultureTipsSubtitle: 'Practical things every newcomer should know',
    cultureTips: [
      {
        flag: 'Sie vs. du',
        title: 'Formal and informal',
        body: 'Germans distinguish between the formal "Sie" and the informal "du". Using the wrong one can cause awkward moments — we teach you when to switch.',
      },
      {
        flag: 'Recycling',
        title: 'Pfand system',
        body: 'Bottles and cans carry a deposit (Pfand) of 25 cents. You return them to any supermarket for a refund. Recycling is taken seriously in Germany.',
      },
      {
        flag: 'Sunday',
        title: 'Ruhetag — quiet day',
        body: 'Sundays are rest days. Shops are closed, and noise should be kept to a minimum. It is a day for family, walks, and relaxation.',
      },
      {
        flag: 'Health',
        title: 'Krankenversicherung',
        body: 'Health insurance is mandatory. As an Azubi, you are covered by statutory health insurance. We explain how the German system works.',
      },
    ],
    inEveryCourseLabel: 'In every course:',
    inEveryCourseBody:
      'We weave cultural insights into language lessons — how to greet, how to behave at a German workplace, and how to feel at home from day one in Germany.',
    visaKicker: 'Visa & documents',
    visaTitleBefore: 'Full support for your',
    visaTitleAccent: 'embassy interview',
    visaSubtitle:
      'Getting the visa is often the hardest part. We prepare you for every document and every question so you walk into the German embassy in Rabat with confidence.',
    visaFeatures: [
      { icon: FileText, title: 'CV (Lebenslauf) in DIN 5008 format', body: 'A properly formatted German CV that meets employer expectations.' },
      { icon: FileText, title: 'Cover letter (Anschreiben)', body: 'A persuasive motivation letter tailored to each employer.' },
      { icon: MessageCircle, title: 'Embassy interview coaching', body: 'Practice the most common German questions asked at the Rabat embassy.' },
      { icon: CheckCircle2, title: 'Contract review', body: 'We review your Ausbildung contract before you sign.' },
    ],
    embassyTitle: 'German embassy in Rabat',
    embassySubtitle: 'Visa interview location for Morocco',
    embassyDocs: [
      'Language certificate (Goethe B1 or ÖSD B1)',
      'Ausbildung contract signed by employer',
      'Valid passport and biometric photos',
      'Proof of financial means or blocked account',
      'Health insurance confirmation',
      'CV and motivation letter in German',
    ],
    embassyTime: 'Typical processing time: 6–12 weeks after interview',
    whyKicker: 'Why our pathway works',
    whyTitleBefore: 'Led by someone',
    whyTitleAccent: 'in Germany',
    whyCards: [
      {
        icon: GraduationCap,
        title: 'Experienced DaF/DaZ leadership',
        body: 'Guided by an M.A. DaF lecturer from Universität Bielefeld with 15+ years of teaching experience in Germany and abroad.',
      },
      {
        icon: Languages,
        title: 'German-first teaching',
        body: 'Classes emphasize speaking and listening from day one — exactly the skills the embassy interview and workplace demand.',
      },
      {
        icon: Train,
        title: 'End-to-end guidance',
        body: 'From your first German word to your visa interview, one team supports you through every step of the journey.',
      },
    ],
    ctaKicker: 'Ready to start?',
    ctaTitleBefore: 'Your future in Germany',
    ctaTitleAccent: 'starts here',
    ctaSubtitle:
      'Book your course. We will assess your level, answer your questions, and build a personalized plan for your pathway to Germany.',
    ctaBook: 'Book my course',
    footer: '© 2026 Lingoin Online German Academy. All rights reserved.',
  },
  fr: {
    back: 'Retour au site',
    badge: 'Parcours Allemagne · Maroc → Allemagne',
    slogan: 'De zéro en allemand jusqu’à votre avenir en Allemagne.',
    heroTitleBefore: 'De zéro en allemand jusqu’à votre',
    heroTitleAccent: 'Ausbildung',
    heroTitleAfter: 'en Allemagne.',
    heroSubtitle:
      'Un parcours complet : apprenez l’allemand (A1, A2, B1, B2, C1, B2 Pflege), préparez les examens Goethe et ÖSD, et bénéficiez d’un accompagnement pour trouver un contrat d’Ausbildung et réussir votre demande de visa.',
    startBtn: 'Commencer mon parcours',
    seePlanBtn: 'Voir le plan complet',
    journeyCardTitle: 'Votre voyage vers l’Allemagne',
    journeyCardSubtitle: 'Accompagnement étape par étape',
    journeySteps: [
      'Apprendre l’allemand A1 → B2',
      'Réussir le Goethe ou ÖSD B1',
      'Trouver votre contrat d’Ausbildung',
      'Entretien de visa & départ',
    ],
    stats: [
      { value: '6 mois', label: 'De zéro à B1 avec pratique régulière' },
      { value: '1 100 €+', label: 'Salaire mensuel durant l’Ausbildung' },
      { value: '3 ans', label: 'Formation professionnelle duale' },
      { value: 'Goethe & ÖSD', label: 'Préparation officielle aux examens' },
    ],
    pathwayKicker: 'Le parcours complet',
    pathwayTitleBefore: 'Cinq étapes de',
    pathwayTitleAccent: 'A1 jusqu’en Allemagne',
    pathwaySubtitle:
      'Chaque phase s’appuie sur la précédente pour vous mener avec méthode vers la maîtrise linguistique et votre projet professionnel.',
    whatYouLearn: 'Ce que vous allez maîtriser',
    steps: [
      {
        phase: 'Étape 1',
        title: 'A1 · Fondations',
        duration: '8–10 semaines',
        body: 'Démarrez de zéro. Maîtrisez la prononciation, les chiffres, les salutations et le vocabulaire du quotidien pour engager vos premières conversations.',
        points: ['Prononciation et alphabet allemands', 'Salutations et présentation personnelle', 'Chiffres, jours et heure', 'Structure de phrase de base'],
        icon: BookOpen,
      },
      {
        phase: 'Étape 2',
        title: 'A2 · Communication quotidienne',
        duration: '8–10 semaines',
        body: 'Gérez les situations courantes : achats, restaurant, déplacements, famille et travail grâce à une grammaire pratique.',
        points: ['Temps du passé et du futur', 'Achats et orientation', 'Décrire ses habitudes et projets', 'Rédaction simple : e-mails et messages'],
        icon: MessageCircle,
      },
      {
        phase: 'Étape 3',
        title: 'B1 · Autonomie linguistique',
        duration: '8–10 semaines',
        body: 'Exprimez vos opinions, racontez vos expériences et préparez l’examen exigé pour la majorité des visas et contrats d’Ausbildung.',
        points: ['Préparation Goethe ou ÖSD B1', 'Opinions, arguments et discussions', 'Situations de voyage et de travail', 'Rédaction de lettres et e-mails formels'],
        icon: Headphones,
      },
      {
        phase: 'Étape 4',
        title: 'B2 · Aisance professionnelle',
        duration: '12–14 semaines',
        body: 'Communiquez avec fluidité dans un cadre professionnel ou universitaire, comprenez des textes complexes et argumentez avec précision.',
        points: ['Grammaire avancée et expressions', 'Allemand professionnel et médical', 'Coaching entretiens et candidatures', 'Préparation Goethe ou ÖSD B2'],
        icon: BriefcaseBusiness,
      },
      {
        phase: 'Étape 5',
        title: 'Ausbildung & accompagnement visa',
        duration: 'Continu',
        body: 'Nous vous aidons à trouver un contrat de formation professionnelle, préparer vos documents et réussir l’entretien à l’ambassade d’Allemagne à Rabat.',
        points: ['CV (Lebenslauf) et lettre (Anschreiben)', 'Simulation d’entretien à l’ambassade', 'Relecture de contrat et mise en relation', 'Orientation complète pour le visa'],
        icon: Plane,
      },
    ],
    examsKicker: 'Certifications officielles',
    examsTitleBefore: 'Une préparation qui',
    examsTitleAccent: 'ouvre toutes les portes',
    examsSubtitle:
      'Nous vous préparons aux deux diplômes d’allemand les plus reconnus pour les dossiers d’Ausbildung et de visa.',
    exams: [
      {
        name: 'Goethe-Zertifikat',
        level: 'A1, A2, B1, B2, C1, B2 Pflege',
        body: 'Le certificat d’allemand le plus reconnu dans le monde, accepté par toutes les ambassades et autorités allemandes.',
        icon: Award,
      },
      {
        name: 'ÖSD Zertifikat',
        level: 'A1, A2, B1, B2, C1, B2 Pflege',
        body: 'Certificat officiel autrichien/DACH reconnu par l’Allemagne et l’Autriche pour les visas, l’Ausbildung et les carrières de santé, avec option modulaire.',
        icon: FileText,
      },
    ],
    examCompareTitle: 'Goethe ou ÖSD — lequel choisir ?',
    examCompareBody:
      'Les deux certificats ont la même reconnaissance officielle en Allemagne. Goethe-Zertifikat dispose de centres à Rabat et Casablanca, tandis que l’ÖSD propose des sessions flexibles et un format modulaire (Lesen, Hören, Schreiben, Sprechen). Nous vous conseillons selon votre calendrier.',
    ausbildungKicker: 'Opportunités d’Ausbildung',
    ausbildungTitleBefore: 'Les filières phares pour',
    ausbildungTitleAccent: 'les apprenants marocains',
    ausbildungSubtitle:
      'L’Ausbildung (formation duale) vous permet d’être rémunéré tout en apprenant entre entreprise et école professionnelle pendant 3 ans.',
    ausbildungFields: [
      {
        title: 'Soins infirmiers & santé',
        salary: '1 100–1 300 € / mois',
        duration: '3 ans',
        icon: Stethoscope,
        description:
          'Le secteur le plus demandé en Allemagne, offrant une intégration rapide dans les hôpitaux et établissements de soins.',
      },
      {
        title: 'Informatique & logiciel',
        salary: '900–1 200 € / mois',
        duration: '3 ans',
        icon: Globe2,
        description:
          'Formation de spécialiste IT (Fachinformatiker) en développement applicatif ou systèmes et réseaux, avec d’excellentes perspectives.',
      },
      {
        title: 'Électrique & mécanique',
        salary: '800–1 100 € / mois',
        duration: '3–3,5 ans',
        icon: Wrench,
        description:
          'Mécatronique, électronique et mécanique industrielle pour répondre à la forte demande de l’industrie allemande.',
      },
      {
        title: 'Hôtellerie & tourisme',
        salary: '750–1 000 € / mois',
        duration: '3 ans',
        icon: Building2,
        description:
          'Gestion hôtelière, restauration et tourisme dans un environnement dynamique et international.',
      },
    ],
    goodToKnowLabel: 'Bon à savoir :',
    goodToKnowBody:
      'Pendant l’Ausbildung, vous percevez une indemnité mensuelle de formation (Ausbildungsvergütung) et la grande majorité des diplômés décrochent ensuite un CDI.',
    cultureKicker: 'Plus qu’une langue',
    cultureTitleBefore: 'Découvrir la',
    cultureTitleAccent: 'culture allemande',
    cultureSubtitle:
      'Comprendre le mode de vie et les codes professionnels en Allemagne facilite votre intégration et votre entretien à l’ambassade.',
    cultureCards: [
      {
        title: 'Feste & Feiertage',
        subtitle: 'Fêtes & traditions',
        body: 'Oktoberfest, Carnaval, marchés de Noël (Weihnachtsmärkte) : chaque région possède ses traditions conviviales.',
        icon: Beer,
        accent: '#f59e0b',
      },
      {
        title: 'Kaffee & Kuchen',
        subtitle: 'Café & pâtisseries',
        body: 'Le rendez-vous du dimanche après-midi autour d’un café et d’une part de gâteau dans une atmosphère chaleureuse.',
        icon: Coffee,
        accent: '#14b8a6',
      },
      {
        title: 'Brotkultur',
        subtitle: 'Culture du pain',
        body: 'Plus de 3 000 variétés de pains inscrites au patrimoine de l’UNESCO, avec des boulangeries artisanales à chaque coin de rue.',
        icon: BookOpen,
        accent: '#06b6d4',
      },
      {
        title: 'Essen & Trinken',
        subtitle: 'Gastronomie',
        body: 'Brezels, plats régionaux et döner berlinois : la cuisine allemande mêle spécialités traditionnelles et cuisine urbaine.',
        icon: UtensilsCrossed,
        accent: '#f59e0b',
      },
      {
        title: 'Musik & Kunst',
        subtitle: 'Musique & arts',
        body: 'De Bach et Beethoven aux musées renommés, la vie culturelle est présente dans toutes les grandes villes.',
        icon: Music,
        accent: '#14b8a6',
      },
      {
        title: 'Direktheit & Pünktlichkeit',
        subtitle: 'Franchise & ponctualité',
        body: 'La ponctualité et la communication directe sont synonymes de respect au travail comme dans la vie quotidienne.',
        icon: Clock3,
        accent: '#06b6d4',
      },
    ],
    cultureTipsTitle: 'Conseils pratiques au quotidien',
    cultureTipsSubtitle: 'Les repères essentiels pour bien démarrer',
    cultureTips: [
      {
        flag: 'Sie vs. du',
        title: 'Vouvoiement et tutoiement',
        body: 'Savoir quand utiliser "Sie" (formel) ou "du" (informel) évite les maladresses — nous vous l’enseignons dès le début.',
      },
      {
        flag: 'Recyclage',
        title: 'Système Pfand (consigne)',
        body: 'Les bouteilles et canettes portent une consigne de 25 centimes remboursée dans les supermarchés.',
      },
      {
        flag: 'Dimanche',
        title: 'Ruhetag — jour de repos',
        body: 'Le dimanche, les commerces sont fermés et le calme est respecté pour se reposer en famille.',
      },
      {
        flag: 'Santé',
        title: 'Krankenversicherung',
        body: 'L’assurance maladie est obligatoire ; en tant qu’Azubi, vous êtes affilié à l’assurance légale allemande.',
      },
    ],
    inEveryCourseLabel: 'Dans chaque cours :',
    inEveryCourseBody:
      'Nous intégrons des repères culturels concrets pour savoir se présenter, travailler en équipe en Allemagne et réussir son intégration dès le premier jour.',
    visaKicker: 'Visa & dossiers',
    visaTitleBefore: 'Préparation complète pour',
    visaTitleAccent: 'l’entretien à l’ambassade',
    visaSubtitle:
      'Nous vous préparons à chaque document et aux questions clés de l’entretien de visa à l’ambassade d’Allemagne à Rabat.',
    visaFeatures: [
      { icon: FileText, title: 'CV (Lebenslauf) norme DIN 5008', body: 'Un CV allemand conforme aux attentes des employeurs.' },
      { icon: FileText, title: 'Lettre de motivation (Anschreiben)', body: 'Une lettre convaincante et adaptée à chaque candidature.' },
      { icon: MessageCircle, title: 'Coaching entretien ambassade', body: 'Entraînement sur les questions fréquemment posées à Rabat.' },
      { icon: CheckCircle2, title: 'Vérification du contrat', body: 'Relecture de votre contrat d’Ausbildung avant signature.' },
    ],
    embassyTitle: 'Ambassade d’Allemagne à Rabat',
    embassySubtitle: 'Pièces principales du dossier de visa',
    embassyDocs: [
      'Certificat de langue (Goethe B1 ou ÖSD B1)',
      'Contrat d’Ausbildung signé par l’employeur',
      'Passeport valide et photos biométriques',
      'Justificatif de ressources ou compte bloqué',
      'Attestation d’assurance maladie',
      'CV et lettre de motivation en allemand',
    ],
    embassyTime: 'Délai habituel de traitement : 6 à 12 semaines après l’entretien',
    whyKicker: 'Pourquoi ça fonctionne',
    whyTitleBefore: 'Encadré depuis',
    whyTitleAccent: 'l’Allemagne',
    whyCards: [
      {
        icon: GraduationCap,
        title: 'Direction académique DaF/DaZ',
        body: 'Sous la direction d’un enseignant diplômé de l’Université de Bielefeld fort de plus de 15 ans d’expérience.',
      },
      {
        icon: Languages,
        title: 'Immersion orale dès le début',
        body: 'Nos séances privilégient la prise de parole et l’écoute active — essentielles pour l’ambassade et l’entreprise.',
      },
      {
        icon: Train,
        title: 'Suivi de bout en bout',
        body: 'De votre premier mot en allemand jusqu’à l’entretien de visa, une seule équipe vous accompagne.',
      },
    ],
    ctaKicker: 'Prêt à commencer ?',
    ctaTitleBefore: 'Votre avenir en Allemagne',
    ctaTitleAccent: 'commence ici',
    ctaSubtitle:
      'Réservez votre cours. Nous évaluerons votre niveau et construirons un plan personnalisé vers votre objectif.',
    ctaBook: 'Réserver mon cours',
    footer: '© 2026 Lingoin Académie d’allemand en ligne. Tous droits réservés.',
  },
  de: {
    back: 'Zurück zur Startseite',
    badge: 'Deutschland-Weg · Marokko → Deutschland',
    slogan: 'Von null Deutsch bis zu deiner Zukunft in Deutschland.',
    heroTitleBefore: 'Von null Deutsch bis zu deiner',
    heroTitleAccent: 'Ausbildung',
    heroTitleAfter: 'in Deutschland.',
    heroSubtitle:
      'Ein kompletter Weg: Lerne Deutsch (A1, A2, B1, B2, C1, B2 Pflege), bereite dich gezielt auf Goethe- und ÖSD-Prüfungen vor und erhalte volle Unterstützung bei der Suche nach Ausbildungsverträgen und der Visumsvorbereitung.',
    startBtn: 'Meinen Weg starten',
    seePlanBtn: 'Gesamtplan ansehen',
    journeyCardTitle: 'Dein Weg nach Deutschland',
    journeyCardSubtitle: 'Schritt-für-Schritt-Begleitung',
    journeySteps: [
      'Deutsch lernen A1 → B2',
      'Goethe oder ÖSD B1 bestehen',
      'Ausbildungsvertrag finden',
      'Visumsinterview & Ausreise',
    ],
    stats: [
      { value: '6 Monate', label: 'Von null auf B1 mit konsequentem Training' },
      { value: '1.100 €+', label: 'Monatliche Vergütung in der Ausbildung' },
      { value: '3 Jahre', label: 'Duale Berufsausbildung' },
      { value: 'Goethe & ÖSD', label: 'Offizielle Prüfungsvorbereitung' },
    ],
    pathwayKicker: 'Der komplette Weg',
    pathwayTitleBefore: 'Fünf Phasen von',
    pathwayTitleAccent: 'A1 bis Deutschland',
    pathwaySubtitle:
      'Jede Phase baut systematisch auf der vorherigen auf, sodass du sicher dein Sprach- und Karriereziel erreichst.',
    whatYouLearn: 'Was du lernen wirst',
    steps: [
      {
        phase: 'Phase 1',
        title: 'A1 · Grundlagen',
        duration: '8–10 Wochen',
        body: 'Starte bei null: Aussprache, Zahlen, Begrüßungen und Alltagsvokabular für sichere erste Gespräche.',
        points: ['Deutsche Aussprache und Alphabet', 'Begrüßung und Selbstvorstellung', 'Zahlen, Wochentage und Uhrzeit', 'Einfacher Satzbau'],
        icon: BookOpen,
      },
      {
        phase: 'Phase 2',
        title: 'A2 · Alltagskommunikation',
        duration: '8–10 Wochen',
        body: 'Meistere Alltagssituationen wie Einkaufen, Wegbeschreibungen, Familie und Beruf mit praxisnaher Grammatik.',
        points: ['Vergangenheit und Zukunft', 'Einkaufen und Orientierung', 'Alltag und Pläne beschreiben', 'Kurze E-Mails und Nachrichten'],
        icon: MessageCircle,
      },
      {
        phase: 'Phase 3',
        title: 'B1 · Selbstständige Sprachverwendung',
        duration: '8–10 Wochen',
        body: 'Drücke eigene Meinungen aus, berichte über Erfahrungen und erreiche das Niveau für Visum und Ausbildung.',
        points: ['Vorbereitung auf Goethe oder ÖSD B1', 'Meinungen und Diskussionen', 'Reise- und Berufssituationen', 'Formelle Briefe und E-Mails'],
        icon: Headphones,
      },
      {
        phase: 'Phase 4',
        title: 'B2 · Berufliche Sprachsicherheit',
        duration: '12–14 Wochen',
        body: 'Kommuniziere fließend im Berufs- und Studienalltag, verstehe Fachtexte und überzeuge in Vorstellungsgesprächen.',
        points: ['Fortgeschrittene Grammatik & Redemittel', 'Berufs- und Fachsprache', 'Bewerbungs- & Interviewtraining', 'Vorbereitung auf Goethe oder ÖSD B2'],
        icon: BriefcaseBusiness,
      },
      {
        phase: 'Phase 5',
        title: 'Ausbildung & Visumsbegleitung',
        duration: 'Laufend',
        body: 'Wir unterstützen dich bei der Suche nach einem Ausbildungsvertrag, bei den Bewerbungsunterlagen und beim Botschaftsinterview in Rabat.',
        points: ['Lebenslauf & Anschreiben', 'Training fürs Botschaftsinterview', 'Vertragsprüfung & Arbeitgeberkontakt', 'Orientierung zum Visumsprozess'],
        icon: Plane,
      },
    ],
    examsKicker: 'Offizielle Zertifikate',
    examsTitleBefore: 'Prüfungsvorbereitung, die',
    examsTitleAccent: 'Türen öffnet',
    examsSubtitle:
      'Wir bereiten dich gezielt auf die beiden wichtigsten Deutschzertifikate für Ausbildung und Visum vor.',
    exams: [
      {
        name: 'Goethe-Zertifikat',
        level: 'A1, A2, B1, B2, C1, B2 Pflege',
        body: 'Weltweit anerkanntes Sprachzertifikat, akzeptiert von allen deutschen Botschaften und Behörden.',
        icon: Award,
      },
      {
        name: 'ÖSD Zertifikat',
        level: 'A1, A2, B1, B2, C1, B2 Pflege',
        body: 'International anerkanntes DACH-Zertifikat für Visum, Ausbildung und Pflegeberufe mit flexiblen Modulprüfungen.',
        icon: FileText,
      },
    ],
    examCompareTitle: 'Goethe oder ÖSD — was passt besser?',
    examCompareBody:
      'Beide Zertifikate sind in Deutschland gleichwertig anerkannt. Goethe bietet Zentren in Rabat und Casablanca, während ÖSD flexible Termine und modulare Wiederholungsmöglichkeiten bietet. Wir beraten dich passend zu deinem Zeitplan.',
    ausbildungKicker: 'Ausbildungschancen',
    ausbildungTitleBefore: 'Top-Berufsfelder für',
    ausbildungTitleAccent: 'Lernende aus Marokko',
    ausbildungSubtitle:
      'In der dualen Ausbildung verbindest du Betrieb und Berufsschule und erhältst bereits während der 3 Jahre ein festes Gehalt.',
    ausbildungFields: [
      {
        title: 'Pflege & Gesundheit',
        salary: '1.100–1.300 € / Monat',
        duration: '3 Jahre',
        icon: Stethoscope,
        description:
          'Der gefragteste Ausbildungsbereich in Deutschland mit hervorragenden Perspektiven in Kliniken und Pflegeeinrichtungen.',
      },
      {
        title: 'IT & Software',
        salary: '900–1.200 € / Monat',
        duration: '3 Jahre',
        icon: Globe2,
        description:
          'Ausbildung zum Fachinformatiker für Anwendungsentwicklung oder Systemintegration mit sehr starken Karrierechancen.',
      },
      {
        title: 'Elektro & Mechanik',
        salary: '800–1.100 € / Monat',
        duration: '3–3,5 Jahre',
        icon: Wrench,
        description:
          'Mechatronik, Elektronik und Industriemechanik für moderne Industrie- und Energietechnik.',
      },
      {
        title: 'Hotellerie & Tourismus',
        salary: '750–1.000 € / Monat',
        duration: '3 Jahre',
        icon: Building2,
        description:
          'Hotelmanagement, Gastronomie und Tourismus für kommunikationsstarke Talente.',
      },
    ],
    goodToKnowLabel: 'Gut zu wissen:',
    goodToKnowBody:
      'Während der Ausbildung bekommst du eine monatliche Ausbildungsvergütung — und nach dem Abschluss erhalten die meisten Azubis direkt einen festen Arbeitsvertrag.',
    cultureKicker: 'Mehr als nur Sprache',
    cultureTitleBefore: 'Entdecke die',
    cultureTitleAccent: 'deutsche Kultur',
    cultureSubtitle:
      'Wer versteht, wie Menschen in Deutschland leben und arbeiten, fühlt sich schneller zu Hause und überzeugt auch im Botschaftsgespräch.',
    cultureCards: [
      {
        title: 'Feste & Feiertage',
        subtitle: 'Traditionen & Feste',
        body: 'Oktoberfest, Karneval und Weihnachtsmärkte prägen die Jahreszeiten und das soziale Leben.',
        icon: Beer,
        accent: '#f59e0b',
      },
      {
        title: 'Kaffee & Kuchen',
        subtitle: 'Sonntagsritual',
        body: 'Am Sonntagnachmittag trifft man sich mit Familie und Freunden gemütlich zu Kaffee und Kuchen.',
        icon: Coffee,
        accent: '#14b8a6',
      },
      {
        title: 'Brotkultur',
        subtitle: 'UNESCO-Kulturerbe',
        body: 'Über 3.000 Brotsorten machen deutsche Bäckereien zu einem wichtigen Teil des Alltags.',
        icon: BookOpen,
        accent: '#06b6d4',
      },
      {
        title: 'Essen & Trinken',
        subtitle: 'Kulinarik',
        body: 'Von Brezeln und regionalen Spezialitäten bis zum Berliner Döner — vielfältig und bodenständig.',
        icon: UtensilsCrossed,
        accent: '#f59e0b',
      },
      {
        title: 'Musik & Kunst',
        subtitle: 'Kulturleben',
        body: 'Von Bach und Beethoven bis zu erstklassigen Museen bietet Deutschland ein reiches Kulturangebot.',
        icon: Music,
        accent: '#14b8a6',
      },
      {
        title: 'Direktheit & Pünktlichkeit',
        subtitle: 'Arbeitskultur',
        body: 'Ehrlichkeit und Pünktlichkeit gelten im Beruf und Alltag als Zeichen von Respekt und Verlässlichkeit.',
        icon: Clock3,
        accent: '#06b6d4',
      },
    ],
    cultureTipsTitle: 'Kulturtipps für den Alltag',
    cultureTipsSubtitle: 'Praktisches Wissen für einen erfolgreichen Start',
    cultureTips: [
      {
        flag: 'Sie vs. du',
        title: 'Formell und informell',
        body: 'Wir zeigen dir genau, wann man im Beruf und Alltag das höfliche „Sie“ oder das persönliche „du“ verwendet.',
      },
      {
        flag: 'Recycling',
        title: 'Pfandsystem',
        body: 'Auf viele Flaschen und Dosen gibt es 25 Cent Pfand, die du bei der Rückgabe im Supermarkt zurückbekommst.',
      },
      {
        flag: 'Sonntag',
        title: 'Ruhetag',
        body: 'Sonntags sind Geschäfte geschlossen und man genießt Ruhezeit mit Familie und Freunden.',
      },
      {
        flag: 'Gesundheit',
        title: 'Krankenversicherung',
        body: 'In Deutschland besteht Krankenversicherungspflicht; als Azubi bist du automatisch gesetzlich versichert.',
      },
    ],
    inEveryCourseLabel: 'In jedem Kurs:',
    inEveryCourseBody:
      'Wir verbinden Sprachunterricht mit interkultureller Praxis — für sicheres Auftreten am Arbeitsplatz ab dem ersten Tag.',
    visaKicker: 'Visum & Dokumente',
    visaTitleBefore: 'Volle Unterstützung fürs',
    visaTitleAccent: 'Botschaftsinterview',
    visaSubtitle:
      'Wir bereiten dich auf alle Unterlagen und typischen Fragen vor, damit du souverän bei der deutschen Botschaft in Rabat auftrittst.',
    visaFeatures: [
      { icon: FileText, title: 'Lebenslauf nach DIN 5008', body: 'Professionell gestalteter deutscher Lebenslauf für Arbeitgeber.' },
      { icon: FileText, title: 'Anschreiben', body: 'Überzeugendes Motivationsschreiben passend zur Wunschstelle.' },
      { icon: MessageCircle, title: 'Botschaftstraining', body: 'Gezieltes Üben der wichtigsten Interviewfragen auf Deutsch.' },
      { icon: CheckCircle2, title: 'Vertragsprüfung', body: 'Sorgfältige Durchsicht deines Ausbildungsvertrags vor Unterschrift.' },
    ],
    embassyTitle: 'Deutsche Botschaft in Rabat',
    embassySubtitle: 'Wichtige Unterlagen im Überblick',
    embassyDocs: [
      'Sprachzertifikat (Goethe B1 oder ÖSD B1)',
      'Unterschriebener Ausbildungsvertrag',
      'Gültiger Reisepass und biometrische Fotos',
      'Finanzierungsnachweis oder Sperrkonto',
      'Nachweis der Krankenversicherung',
      'Lebenslauf und Motivationsschreiben auf Deutsch',
    ],
    embassyTime: 'Übliche Bearbeitungszeit: 6–12 Wochen nach dem Interview',
    whyKicker: 'Warum unser Weg funktioniert',
    whyTitleBefore: 'Geleitet mit Erfahrung',
    whyTitleAccent: 'aus Deutschland',
    whyCards: [
      {
        icon: GraduationCap,
        title: 'DaF/DaZ-Fachkompetenz',
        body: 'Unter der Leitung eines Absolventen der Universität Bielefeld mit über 15 Jahren Unterrichtserfahrung.',
      },
      {
        icon: Languages,
        title: 'Fokus auf aktives Sprechen',
        body: 'Von der ersten Stunde an trainierst du Sprechen und Hören — genau das, was im Interview zählt.',
      },
      {
        icon: Train,
        title: 'Begleitung bis zum Ziel',
        body: 'Vom ersten deutschen Wort bis zum Visumstermin steht dir ein eingespieltes Team zur Seite.',
      },
    ],
    ctaKicker: 'Bereit für den Start?',
    ctaTitleBefore: 'Deine Zukunft in Deutschland',
    ctaTitleAccent: 'beginnt hier',
    ctaSubtitle:
      'Buche deinen Kurs. Wir schätzen dein Niveau ein, beantworten deine Fragen und planen deinen persönlichen Weg nach Deutschland.',
    ctaBook: 'Meinen Kurs buchen',
    footer: '© 2026 Lingoin Online-Deutschakademie. Alle Rechte vorbehalten.',
  },
  ar: {
    back: 'العودة إلى الموقع',
    badge: 'المسار نحو ألمانيا · المغرب ← ألمانيا',
    slogan: 'من الصفر في الألمانية إلى مستقبلك في ألمانيا.',
    heroTitleBefore: 'من الصفر في الألمانية إلى',
    heroTitleAccent: 'الأوسبيلدونغ',
    heroTitleAfter: 'في ألمانيا.',
    heroSubtitle:
      'مسار متكامل: تعلّم اللغة الألمانية (A1, A2, B1, B2, C1, B2 Pflege)، استعد لامتحانات Goethe وÖSD، واحصل على مرافقة شاملة لإيجاد عقد التكوين المهني والاستعداد لمقابلة التأشيرة.',
    startBtn: 'ابدأ مسارك الآن',
    seePlanBtn: 'اكتشف الخطة الكاملة',
    journeyCardTitle: 'رحلتك نحو ألمانيا',
    journeyCardSubtitle: 'مرافقة خطوة بخطوة',
    journeySteps: [
      'تعلم الألمانية من A1 إلى B2',
      'اجتياز امتحان Goethe أو ÖSD B1',
      'إيجاد عقد التكوين المهني',
      'مقابلة التأشيرة والسفر',
    ],
    stats: [
      { value: '6 أشهر', label: 'من الصفر إلى B1 مع الممارسة المنتظمة' },
      { value: '1,100 €+', label: 'منحة شهرية أثناء التكوين المهني' },
      { value: '3 سنوات', label: 'برنامج التكوين المهني المزدوج' },
      { value: 'Goethe & ÖSD', label: 'تحضير رسمي للامتحانات المعتمدة' },
    ],
    pathwayKicker: 'المسار المتكامل',
    pathwayTitleBefore: 'خمس مراحل من',
    pathwayTitleAccent: 'A1 إلى ألمانيا',
    pathwaySubtitle:
      'كل مرحلة تبني على ما قبلها بخطة عملية واضحة تضمن تقدمك بثبات نحو هدفك الأكاديمي والمهني.',
    whatYouLearn: 'ماذا ستتعلم في هذه المرحلة',
    steps: [
      {
        phase: 'المرحلة 1',
        title: 'A1 · التأسيس من الصفر',
        duration: '8–10 أسابيع',
        body: 'ابدأ من الصفر وتعلّم النطق الصحيح، الأرقام، التحيات ومفردات الحياة اليومية لبناء الثقة في التحدث.',
        points: ['النطق الألماني والحروف', 'التحية والتعريف بالنفس', 'الأرقام والأيام والوقت', 'بناء الجمل الأساسية'],
        icon: BookOpen,
      },
      {
        phase: 'المرحلة 2',
        title: 'A2 · التواصل اليومي',
        duration: '8–10 أسابيع',
        body: 'تتعامل مع مواقف الحياة اليومية: التسوق، طلب الطعام، السؤال عن الاتجاهات والحديث عن العائلة والعمل.',
        points: ['صيغ الماضي والمستقبل', 'التسوق والاتجاهات', 'وصف الروتين والخطط', 'كتابة رسائل وإيميلات بسيطة'],
        icon: MessageCircle,
      },
      {
        phase: 'المرحلة 3',
        title: 'B1 · الاستقلالية اللغوية',
        duration: '8–10 أسابيع',
        body: 'عبّر عن رأيك وناقش مواقف السفر والعمل، وهو المستوى الأساسي المطلوب لمعظم عقود الأوسبيلدونغ والتأشيرة.',
        points: ['التحضير لامتحان Goethe أو ÖSD B1', 'تقديم الرأي والحجج', 'مواقف السفر ومكان العمل', 'كتابة الرسائل الرسمية'],
        icon: Headphones,
      },
      {
        phase: 'المرحلة 4',
        title: 'B2 · الطلاقة المهنية',
        duration: '12–14 أسبوعاً',
        body: 'تواصل بطلاقة في البيئة المهنية والأكاديمية، وافهم النصوص التخصصية واستعد لمقابلات العمل.',
        points: ['القواعد المتقدمة والتعابير', 'ألمانية العمل والقطاع الطبي', 'التدريب على مقابلات العمل', 'التحضير لامتحان Goethe أو ÖSD B2'],
        icon: BriefcaseBusiness,
      },
      {
        phase: 'المرحلة 5',
        title: 'عقود التكوين المهني ودعم التأشيرة',
        duration: 'مواكبة مستمرة',
        body: 'نرافقك في إيجاد عقد التكوين المهني، إعداد الملف والوثائق، والتدرب على مقابلة السفارة الألمانية بالرباط.',
        points: ['السيرة الذاتية ورسالة التحفيز', 'التدريب على مقابلة السفارة', 'مراجعة العقد والتواصل مع المشغلين', 'توجيه ملف التأشيرة'],
        icon: Plane,
      },
    ],
    examsKicker: 'الشهادات الرسمية',
    examsTitleBefore: 'تحضير للامتحانات',
    examsTitleAccent: 'يفتح لك الأبواب',
    examsSubtitle:
      'نؤهلك لاجتياز أشهر شهادتين معتمدتين في اللغة الألمانية لملفات التكوين المهني والتأشيرة.',
    exams: [
      {
        name: 'Goethe-Zertifikat',
        level: 'A1, A2, B1, B2, C1, B2 Pflege',
        body: 'الشهادة الأكثر شهرة عالمياً والمعتمدة لدى جميع السفارات والمؤسسات الألمانية.',
        icon: Award,
      },
      {
        name: 'ÖSD Zertifikat',
        level: 'A1, A2, B1, B2, C1, B2 Pflege',
        body: 'شهادة رسمية معتمدة في ألمانيا والنمسا للتأشيرة والأوسبيلدونغ والمهن الصحية مع مرونة الوحدات المستقلة.',
        icon: FileText,
      },
    ],
    examCompareTitle: 'Goethe أم ÖSD — أيهما تختار؟',
    examCompareBody:
      'كلا الشهادتين معتمدتان رسمياً لدى السلطات الألمانية. يضم معهد Goethe مراكز بالرباط والدار البيضاء، بينما يوفر ÖSD مواعيد مرنة وإمكانية إعادة كل وحدة على حدة. نساعدك على اختيار الأنسب لجدولك.',
    ausbildungKicker: 'فرص التكوين المهني',
    ausbildungTitleBefore: 'أبرز التخصصات المطلوبة',
    ausbildungTitleAccent: 'للمتعلمين المغاربة',
    ausbildungSubtitle:
      'التكوين المهني المزدوج (Ausbildung) يجمع بين التطبيق داخل المؤسسة والدراسة النظرية مع دخل شهري طيلة 3 سنوات.',
    ausbildungFields: [
      {
        title: 'التمريض والرعاية الصحية',
        salary: '1,100–1,300 € / شهر',
        duration: '3 سنوات',
        icon: Stethoscope,
        description:
          'أكثر التخصصات طلباً في ألمانيا مع فرص قوية في المستشفيات ومراكز الرعاية الصحية.',
      },
      {
        title: 'المعلوميات والبرمجة',
        salary: '900–1,200 € / شهر',
        duration: '3 سنوات',
        icon: Globe2,
        description:
          'التخصص في تطوير التطبيقات أو إدارة الأنظمة المعلوماتية في سوق عمل واعد.',
      },
      {
        title: 'الكهرباء والميكانيك',
        salary: '800–1,100 € / شهر',
        duration: '3–3.5 سنوات',
        icon: Wrench,
        description:
          'الميكاترونيك والإلكترونيك والميكانيك الصناعي في قلب الصناعة الألمانية.',
      },
      {
        title: 'الفندقة والسياحة',
        salary: '750–1,000 € / شهر',
        duration: '3 سنوات',
        icon: Building2,
        description:
          'إدارة الفنادق والخدمات السياحية في بيئة عمل حيوية ودولية.',
      },
    ],
    goodToKnowLabel: 'معلومة مهمة:',
    goodToKnowBody:
      'أثناء التكوين المهني تتقاضى راتباً تدريبياً شهرياً، وبعد التخرج يحصل أغلب المتدربين على عقد عمل دائم في نفس المؤسسة.',
    cultureKicker: 'أكثر من مجرد لغة',
    cultureTitleBefore: 'اكتشف',
    cultureTitleAccent: 'الثقافة الألمانية',
    cultureSubtitle:
      'فهم أسلوب الحياة وثقافة العمل في ألمانيا يساعدك على الاندماج السريع والنجاح في مقابلة السفارة.',
    cultureCards: [
      {
        title: 'الأعياد والتقاليد',
        subtitle: 'Feste & Feiertage',
        body: 'المهرجانات التقليدية وأسواق الشتاء تعكس التنوع الثقافي لكل منطقة ألمانية.',
        icon: Beer,
        accent: '#f59e0b',
      },
      {
        title: 'القهوة والكعك',
        subtitle: 'Kaffee & Kuchen',
        body: 'عادة ألمانية محبوبة يوم الأحد تجمع العائلة والأصدقاء حول القهوة والحلويات.',
        icon: Coffee,
        accent: '#14b8a6',
      },
      {
        title: 'ثقافة الخبز',
        subtitle: 'Brotkultur',
        body: 'تشتهر ألمانيا بأكثر من 3000 نوع من الخبز المصنف ضمن التراث الثقافي لليونسكو.',
        icon: BookOpen,
        accent: '#06b6d4',
      },
      {
        title: 'المطبخ الألماني',
        subtitle: 'Essen & Trinken',
        body: 'مزيج من الأطباق الألمانية التقليدية والمأكولات العصرية الشهيرة في برلين والمدن الكبرى.',
        icon: UtensilsCrossed,
        accent: '#f59e0b',
      },
      {
        title: 'الموسيقى والفن',
        subtitle: 'Musik & Kunst',
        body: 'من باخ وبيتهوفن إلى المتاحف العالمية، تزخر المدن الألمانية بحياة فنية غنية.',
        icon: Music,
        accent: '#14b8a6',
      },
      {
        title: 'الصراحة والانضباط',
        subtitle: 'Direktheit & Pünktlichkeit',
        body: 'الالتزام بالوقت والوضوح في التواصل يعبران عن الاحترام والاحترافية في العمل.',
        icon: Clock3,
        accent: '#06b6d4',
      },
    ],
    cultureTipsTitle: 'نصائح ثقافية للحياة اليومية',
    cultureTipsSubtitle: 'مفاتيح عملية تساعدك منذ اليوم الأول',
    cultureTips: [
      {
        flag: 'Sie vs. du',
        title: 'الصيغة الرسمية والودية',
        body: 'نعلّمك متى تستخدم صيغة الاحترام "Sie" ومتى تستخدم "du" في العمل والحياة اليومية.',
      },
      {
        flag: 'إعادة التدوير',
        title: 'نظام Pfand',
        body: 'القنينات والعبوات تحمل قيمة تأمين تُسترجع بسهولة عند إرجاعها إلى المتاجر.',
      },
      {
        flag: 'الأحد',
        title: 'يوم الهدوء (Ruhetag)',
        body: 'تُغلق المتاجر يوم الأحد ويُخصّص للراحة والهدوء والأنشطة العائلية.',
      },
      {
        flag: 'الصحة',
        title: 'التأمين الصحي',
        body: 'التأمين الصحي إلزامي في ألمانيا، ويشملك التغطية القانونية تلقائياً كمتدرب في الأوسبيلدونغ.',
      },
    ],
    inEveryCourseLabel: 'في كل دورة:',
    inEveryCourseBody:
      'ندمج المهارات الثقافية والمهنية داخل دروس اللغة لتكون مستعداً للتواصل بثقة منذ أول يوم لك في ألمانيا.',
    visaKicker: 'التأشيرة والوثائق',
    visaTitleBefore: 'دعم متكامل لمقابلة',
    visaTitleAccent: 'السفارة الألمانية',
    visaSubtitle:
      'نرافقك في تجهيز كل وثيقة والتدرب على أسئلة المقابلة لتدخل السفارة الألمانية بالرباط بكل ثقة.',
    visaFeatures: [
      { icon: FileText, title: 'السيرة الذاتية وفق معيار DIN 5008', body: 'سيرة ذاتية ألمانية احترافية مطابقة لمعايير المشغلين.' },
      { icon: FileText, title: 'رسالة التحفيز (Anschreiben)', body: 'رسالة تقديم مقنعة ومصممة حسب التخصص والفرصة.' },
      { icon: MessageCircle, title: 'التدريب على مقابلة السفارة', body: 'محاكاة عملية لأكثر الأسئلة طرحاً في سفارة الرباط.' },
      { icon: CheckCircle2, title: 'مراجعة العقد', body: 'مراجعة بنود عقد التكوين المهني قبل التوقيع.' },
    ],
    embassyTitle: 'السفارة الألمانية بالرباط',
    embassySubtitle: 'الوثائق الأساسية لملف التأشيرة',
    embassyDocs: [
      'شهادة اللغة (Goethe B1 أو ÖSD B1)',
      'عقد التكوين المهني موقّع من المؤسسة الألمانية',
      'جواز سفر ساري المفعول وصور بيومترية',
      'إثبات الموارد المالية أو الحساب البنكي المغلق',
      'شهادة التأمين الصحي',
      'السيرة الذاتية ورسالة التحفيز بالألمانية',
    ],
    embassyTime: 'المدة المعتادة للمعالجة: من 6 إلى 12 أسبوعاً بعد المقابلة',
    whyKicker: 'لماذا ينجح هذا المسار',
    whyTitleBefore: 'بإشراف وخبرة ميدانية',
    whyTitleAccent: 'في ألمانيا',
    whyCards: [
      {
        icon: GraduationCap,
        title: 'تأطير أكاديمي متخصص',
        body: 'بإشراف أستاذ حاصل على ماستر في تعليم الألمانية كلغة أجنبية من جامعة بيليفيلد بخبرة تفوق 15 سنة.',
      },
      {
        icon: Languages,
        title: 'أولوية للممارسة والتحدث',
        body: 'تركيز عملي على المحادثة والاستماع من الحصة الأولى لمواجهة مقابلات العمل والسفارة بثقة.',
      },
      {
        icon: Train,
        title: 'مرافقة من البداية للنهاية',
        body: 'من أول كلمة ألمانية وحتى موعد التأشيرة، فريق واحد يواكبك في كل خطوة.',
      },
    ],
    ctaKicker: 'جاهز للانطلاق؟',
    ctaTitleBefore: 'مستقبلك في ألمانيا',
    ctaTitleAccent: 'يبدأ من هنا',
    ctaSubtitle:
      'احجز دورتك الآن، وسنساعدك على تحديد مستواك وبناء خطة واضحة لمسارك نحو ألمانيا.',
    ctaBook: 'احجز دورتي',
    footer: '© 2026 Lingoin أكاديمية تعليم اللغة الألمانية عن بعد. كل الحقوق محفوظة.',
  },
};

const LANGUAGE_LABELS: Record<Language, string> = {
  en: 'EN',
  fr: 'FR',
  de: 'DE',
  ar: 'AR',
};

const LANGUAGE_NAMES: Record<Language, string> = {
  en: 'English',
  fr: 'Français',
  de: 'Deutsch',
  ar: 'العربية',
};

type GermanPathwayProps = {
  language: Language;
  direction?: 'ltr' | 'rtl';
  onLanguageChange?: (language: Language) => void;
  onExit: () => void;
  onJoin: () => void;
};

export function GermanPathway({
  language,
  direction: _directionProp,
  onLanguageChange,
  onExit,
  onJoin,
}: GermanPathwayProps) {
  const [activeLanguage, setActiveLanguage] = useState<Language>(language);
  const [activePhase, setActivePhase] = useState(0);

  useEffect(() => {
    setActiveLanguage(language);
  }, [language]);

  const ui = pathwayCopy[activeLanguage];
  const direction: 'ltr' | 'rtl' = activeLanguage === 'ar' ? 'rtl' : 'ltr';
  const BackArrow = direction === 'rtl' ? ArrowRight : ArrowLeft;
  const ForwardArrow = direction === 'rtl' ? ArrowLeft : ArrowRight;

  const handleLanguageSelect = (nextLanguage: Language) => {
    setActiveLanguage(nextLanguage);
    onLanguageChange?.(nextLanguage);
  };

  return (
    <div dir={direction} className="relative min-h-screen overflow-hidden bg-[#f7fbfc] text-[#0b2d5b]">
      <div className="theme-skyline-mask pointer-events-none fixed inset-x-0 bottom-0 z-0 h-[360px] overflow-hidden sm:h-[450px] lg:h-[520px]" aria-hidden="true">
        <img
          src={germanySkyline}
          alt=""
          className={`h-full w-full object-cover object-bottom opacity-[0.28] saturate-[0.95] ${direction === 'rtl' ? 'scale-x-[-1]' : ''}`}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-transparent via-[#f7fbfc]/15 to-[#f7fbfc]/90" />
      </div>
      <header className="sticky top-0 z-30 border-b border-[#dcebef] bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-5 py-3.5 lg:px-8">
          <button type="button" onClick={onExit} className="flex items-center gap-3 text-start">
            <img src="/assets/aistudio/lingoin_logo_3d_e8849b28.png" alt="Lingoin" className="h-11 w-auto object-contain sm:h-12 lg:h-[3.25rem] transition-transform duration-200 hover:scale-[1.02] filter drop-shadow-[0_1px_2px_rgba(11,45,91,0.06)]" />
          </button>
          <div className="flex flex-wrap items-center gap-3">
            <div className="language-switcher" aria-label="Choose language">
              {(Object.keys(LANGUAGE_LABELS) as Language[]).map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => handleLanguageSelect(item)}
                  title={LANGUAGE_NAMES[item]}
                  className={activeLanguage === item ? 'language-option active' : 'language-option'}
                >
                  {LANGUAGE_LABELS[item]}
                </button>
              ))}
            </div>
            <button type="button" onClick={onExit} className="inline-flex items-center gap-2 whitespace-nowrap text-sm font-bold text-slate-500 transition hover:text-[#0b2d5b]">
              <BackArrow size={16} />
              <span>{ui.back}</span>
            </button>
          </div>
        </div>
      </header>

      <main className="relative z-10">
        {/* Hero */}
        <section className="hero-grid relative z-10 bg-[#0b2d5b] py-16 text-white lg:py-24">
          <div className="hero-orb orb-one" /><div className="hero-orb orb-two" />
          <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 lg:grid-cols-[1.1fr_.9fr] lg:px-8">
            <div>
              <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-amber-300/30 bg-amber-300/10 px-4 py-2 text-xs font-bold text-amber-200">
                <Globe2 size={14} /> {ui.badge}
              </div>
              <p className="mb-4 text-sm font-bold text-[#8ff4e8]">{ui.slogan}</p>
              <h1 className="max-w-2xl text-4xl font-extrabold leading-[1.15] tracking-tight sm:text-5xl lg:text-[4rem]">
                {ui.heroTitleBefore} <span className="text-[#14b8a6]">{ui.heroTitleAccent}</span> {ui.heroTitleAfter}
              </h1>
              <p className="mt-6 max-w-xl text-base leading-8 text-blue-100 sm:text-lg">
                {ui.heroSubtitle}
              </p>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <button type="button" onClick={onJoin} className="group inline-flex items-center justify-center gap-3 rounded-full bg-[#f59e0b] px-7 py-4 font-bold text-[#0b2d5b] shadow-xl shadow-[#f59e0b]/20 transition hover:-translate-y-1 hover:bg-[#ffb41d]">
                  <span>{ui.startBtn}</span>
                  <ForwardArrow size={18} className={`transition ${direction === 'rtl' ? 'group-hover:-translate-x-1' : 'group-hover:translate-x-1'}`} />
                </button>
                <a href="#pathway" className="inline-flex items-center justify-center gap-3 rounded-full border border-white/30 px-7 py-4 font-bold text-white transition hover:bg-white/10">
                  <span className="grid h-7 w-7 place-items-center rounded-full bg-white/15"><BookOpen size={14} /></span>
                  <span>{ui.seePlanBtn}</span>
                </a>
              </div>
            </div>
            <div className="relative mx-auto w-full max-w-[440px] lg:mx-0">
              <div className="rounded-[2rem] bg-white p-6 text-[#0b2d5b] shadow-2xl shadow-[#061b38]/40">
                <div className="flex items-center gap-3">
                  <span className="grid h-12 w-12 place-items-center rounded-xl bg-[#0b2d5b] text-[#14b8a6]"><Plane size={24} /></span>
                  <div>
                    <p className="font-extrabold">{ui.journeyCardTitle}</p>
                    <p className="text-xs text-slate-500">{ui.journeyCardSubtitle}</p>
                  </div>
                </div>
                <div className="mt-6 space-y-3">
                  {ui.journeySteps.map((step, i) => (
                    <div key={step} className="flex items-center gap-3 rounded-2xl bg-[#f1f8fa] p-3">
                      <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-[#14b8a6] text-sm font-extrabold text-white">{i + 1}</span>
                      <span className="text-sm font-bold">{step}</span>
                      <Check size={16} className="ms-auto text-[#14b8a6]" strokeWidth={3} />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Stats */}
        <section className="relative z-10 border-b border-[#dcebef] bg-white/75 py-10">
          <div className="mx-auto grid max-w-7xl gap-6 px-5 sm:grid-cols-2 lg:grid-cols-4 lg:px-8">
            {ui.stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <strong className="block text-2xl font-extrabold text-[#0b2d5b] sm:text-3xl">{stat.value}</strong>
                <span className="mt-1 block text-xs font-semibold text-slate-500 sm:text-sm">{stat.label}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Pathway steps */}
        <section id="pathway" className="relative z-10 bg-[#f7fbfc]/58 py-20 lg:py-28">
          <div className="mx-auto max-w-7xl px-5 lg:px-8">
            <div className="text-center">
              <span className="section-kicker">{ui.pathwayKicker}</span>
              <h2 className="mt-3 text-3xl font-extrabold text-[#0b2d5b] sm:text-4xl">
                {ui.pathwayTitleBefore} <span className="text-[#14b8a6]">{ui.pathwayTitleAccent}</span>
              </h2>
              <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-slate-500">{ui.pathwaySubtitle}</p>
            </div>

            <div className="mt-12 grid gap-6 lg:grid-cols-[.85fr_1.15fr]">
              {/* Phase tabs */}
              <div className="flex flex-col gap-3">
                {ui.steps.map((step, index) => {
                  const Icon = step.icon;
                  const isActive = activePhase === index;
                  return (
                    <button
                      key={step.title}
                      type="button"
                      onClick={() => setActivePhase(index)}
                      className={`flex items-start gap-4 rounded-2xl border p-4 text-start transition ${isActive ? 'border-[#14b8a6] bg-[#0b2d5b] text-white shadow-lg shadow-[#0b2d5b]/15' : 'border-[#dcebef] bg-white text-[#0b2d5b] hover:border-[#14b8a6]'}`}
                    >
                      <span className={`grid h-11 w-11 shrink-0 place-items-center rounded-xl ${isActive ? 'bg-[#14b8a6] text-white' : 'bg-[#edf8f8] text-[#14b8a6]'}`}>
                        <Icon size={21} />
                      </span>
                      <div className="min-w-0 flex-1">
                        <p className={`text-[10px] font-extrabold uppercase tracking-wider ${isActive ? 'text-[#8ff4e8]' : 'text-slate-400'}`}>{step.phase} · {step.duration}</p>
                        <p className="mt-1 font-extrabold">{step.title}</p>
                      </div>
                      {isActive && <ForwardArrow size={18} className="mt-2 shrink-0 text-[#8ff4e8]" />}
                    </button>
                  );
                })}
              </div>

              {/* Active phase detail */}
              <div className="rounded-[2rem] bg-white p-6 shadow-xl shadow-[#0b2d5b]/8 sm:p-8">
                {ui.steps.map((step, index) => {
                  if (index !== activePhase) return null;
                  const Icon = step.icon;
                  return (
                    <div key={step.title}>
                      <div className="flex items-center gap-4">
                        <span className="grid h-14 w-14 place-items-center rounded-2xl bg-[#0b2d5b] text-[#14b8a6]"><Icon size={28} /></span>
                        <div>
                          <p className="text-xs font-extrabold uppercase tracking-wider text-slate-400">{step.phase} · {step.duration}</p>
                          <h3 className="text-2xl font-extrabold text-[#0b2d5b]">{step.title}</h3>
                        </div>
                      </div>
                      <p className="mt-6 text-sm leading-8 text-slate-600">{step.body}</p>
                      <h4 className="mt-7 text-sm font-extrabold text-[#0b2d5b]">{ui.whatYouLearn}</h4>
                      <div className="mt-4 grid gap-3 sm:grid-cols-2">
                        {step.points.map((point) => (
                          <div key={point} className="flex items-start gap-3 rounded-xl bg-[#f1f8fa] p-3">
                            <span className="check-dot"><Check size={14} /></span>
                            <span className="text-sm font-semibold text-slate-700">{point}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* Exam preparation */}
        <section className="bg-white py-20 lg:py-28">
          <div className="mx-auto max-w-7xl px-5 lg:px-8">
            <div className="text-center">
              <span className="section-kicker">{ui.examsKicker}</span>
              <h2 className="mt-3 text-3xl font-extrabold text-[#0b2d5b] sm:text-4xl">
                {ui.examsTitleBefore} <span className="text-[#14b8a6]">{ui.examsTitleAccent}</span>
              </h2>
              <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-slate-500">{ui.examsSubtitle}</p>
            </div>
            <div className="mt-10 grid gap-6 md:grid-cols-2">
              {ui.exams.map((exam) => {
                const Icon = exam.icon;
                return (
                  <div key={exam.name} className="rounded-[2rem] border border-[#dcebef] bg-[#f7fbfc] p-6 sm:p-8">
                    <div className="flex items-center justify-between">
                      <span className="grid h-12 w-12 place-items-center rounded-2xl bg-[#0b2d5b] text-[#14b8a6]"><Icon size={24} /></span>
                      <span className="rounded-full bg-[#e8faf8] px-4 py-1.5 text-xs font-extrabold text-[#0d8e83]">{exam.level}</span>
                    </div>
                    <h3 className="mt-6 text-xl font-extrabold text-[#0b2d5b]">{exam.name}</h3>
                    <p className="mt-3 text-sm leading-7 text-slate-600">{exam.body}</p>
                  </div>
                );
              })}
            </div>
            <div className="mt-8 rounded-[2rem] bg-[#eaf6f7] p-6 sm:p-8">
              <div className="flex items-start gap-4">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-[#14b8a6] text-white"><CheckCircle2 size={24} /></span>
                <div>
                  <h3 className="font-extrabold text-[#0b2d5b]">{ui.examCompareTitle}</h3>
                  <p className="mt-2 text-sm leading-7 text-slate-600">{ui.examCompareBody}</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Ausbildung fields */}
        <section className="bg-[#0b2d5b] py-20 text-white lg:py-28">
          <div className="mx-auto max-w-7xl px-5 lg:px-8">
            <div className="text-center">
              <span className="text-xs font-extrabold uppercase tracking-[.08em] text-[#14b8a6]">{ui.ausbildungKicker}</span>
              <h2 className="mt-3 text-3xl font-extrabold sm:text-4xl">
                {ui.ausbildungTitleBefore} <span className="text-[#14b8a6]">{ui.ausbildungTitleAccent}</span>
              </h2>
              <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-blue-100">{ui.ausbildungSubtitle}</p>
            </div>
            <div className="mt-10 grid gap-5 sm:grid-cols-2">
              {ui.ausbildungFields.map((field) => {
                const Icon = field.icon;
                return (
                  <div key={field.title} className="rounded-[2rem] border border-white/10 bg-white/5 p-6 backdrop-blur transition hover:bg-white/10">
                    <div className="flex items-center justify-between">
                      <span className="grid h-12 w-12 place-items-center rounded-2xl bg-[#14b8a6] text-white"><Icon size={24} /></span>
                      <div className="text-end">
                        <p className="text-sm font-extrabold text-[#8ff4e8]">{field.salary}</p>
                        <p className="text-xs text-blue-200">{field.duration}</p>
                      </div>
                    </div>
                    <h3 className="mt-5 text-lg font-extrabold">{field.title}</h3>
                    <p className="mt-2 text-sm leading-7 text-blue-100">{field.description}</p>
                  </div>
                );
              })}
            </div>
            <div className="mt-8 rounded-[2rem] bg-[#f59e0b]/10 p-6 text-center">
              <p className="text-sm leading-7 text-amber-100">
                <strong className="text-amber-200">{ui.goodToKnowLabel}</strong> {ui.goodToKnowBody}
              </p>
            </div>
          </div>
        </section>

        {/* German culture section */}
        <section className="bg-[#f7fbfc] py-20 lg:py-28">
          <div className="mx-auto max-w-7xl px-5 lg:px-8">
            <div className="text-center">
              <span className="section-kicker">{ui.cultureKicker}</span>
              <h2 className="mt-3 text-3xl font-extrabold text-[#0b2d5b] sm:text-4xl">
                {ui.cultureTitleBefore} <span className="text-[#14b8a6]">{ui.cultureTitleAccent}</span>
              </h2>
              <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-slate-500">{ui.cultureSubtitle}</p>
            </div>

            <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {ui.cultureCards.map((card) => {
                const Icon = card.icon;
                return (
                  <div key={card.title} className="group relative overflow-hidden rounded-[2rem] border border-[#dcebef] bg-white p-6 shadow-sm transition hover:-translate-y-1.5 hover:shadow-xl hover:shadow-[#0b2d5b]/8">
                    <div className="culture-wave" style={{ background: `linear-gradient(135deg, ${card.accent}22, ${card.accent}08)` }} />
                    <div className="relative">
                      <span className="grid h-14 w-14 place-items-center rounded-2xl text-white" style={{ backgroundColor: card.accent }}><Icon size={26} /></span>
                      <h3 className="mt-5 text-lg font-extrabold text-[#0b2d5b]">{card.title}</h3>
                      <p className="mt-0.5 text-xs font-bold uppercase tracking-wider" style={{ color: card.accent }}>{card.subtitle}</p>
                      <p className="mt-3 text-sm leading-7 text-slate-600">{card.body}</p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-12 rounded-[2rem] bg-[#0b2d5b] p-6 text-white sm:p-10">
              <div className="flex items-center gap-3">
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-[#14b8a6] text-white"><Heart size={24} /></span>
                <div>
                  <h3 className="text-xl font-extrabold">{ui.cultureTipsTitle}</h3>
                  <p className="mt-1 text-sm text-blue-200">{ui.cultureTipsSubtitle}</p>
                </div>
              </div>
              <div className="mt-7 grid gap-4 sm:grid-cols-2">
                {ui.cultureTips.map((tip) => (
                  <div key={tip.flag} className="flex gap-4 rounded-2xl bg-white/5 p-4 backdrop-blur transition hover:bg-white/10">
                    <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-[#14b8a6]/20 px-1 text-center text-[11px] font-extrabold leading-tight text-[#8ff4e8]">{tip.flag}</span>
                    <div>
                      <h4 className="font-extrabold text-white">{tip.title}</h4>
                      <p className="mt-1 text-sm leading-6 text-blue-100">{tip.body}</p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-7 flex flex-col items-center gap-4 rounded-2xl bg-[#f59e0b]/10 p-5 text-center sm:flex-row sm:text-start">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-[#f59e0b] text-[#0b2d5b]"><Globe2 size={24} /></span>
                <p className="text-sm leading-7 text-amber-100">
                  <strong className="text-amber-200">{ui.inEveryCourseLabel}</strong> {ui.inEveryCourseBody}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Visa & documents support */}
        <section className="bg-white py-20 lg:py-28">
          <div className="mx-auto max-w-7xl px-5 lg:px-8">
            <div className="grid gap-12 lg:grid-cols-[.9fr_1.1fr] lg:items-center">
              <div>
                <span className="section-kicker">{ui.visaKicker}</span>
                <h2 className="mt-3 text-3xl font-extrabold text-[#0b2d5b] sm:text-4xl">
                  {ui.visaTitleBefore} <span className="text-[#14b8a6]">{ui.visaTitleAccent}</span>
                </h2>
                <p className="mt-5 max-w-xl text-base leading-8 text-slate-600">{ui.visaSubtitle}</p>
                <div className="mt-8 space-y-4">
                  {ui.visaFeatures.map((item) => {
                    const Icon = item.icon;
                    return (
                      <div key={item.title} className="flex gap-4">
                        <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-[#eaf6f7] text-[#14b8a6]"><Icon size={20} /></span>
                        <div>
                          <h3 className="font-extrabold text-[#0b2d5b]">{item.title}</h3>
                          <p className="mt-1 text-sm leading-6 text-slate-500">{item.body}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
              <div className="rounded-[2rem] bg-[#eaf6f7] p-6 sm:p-8">
                <div className="flex items-center gap-3">
                  <span className="grid h-12 w-12 place-items-center rounded-2xl bg-[#0b2d5b] text-[#14b8a6]"><MapPin size={24} /></span>
                  <div>
                    <h3 className="font-extrabold text-[#0b2d5b]">{ui.embassyTitle}</h3>
                    <p className="text-xs text-slate-500">{ui.embassySubtitle}</p>
                  </div>
                </div>
                <div className="mt-6 space-y-3">
                  {ui.embassyDocs.map((doc, i) => (
                    <div key={doc} className="flex items-center gap-3 rounded-xl bg-white p-3 shadow-sm">
                      <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-[#14b8a6] text-sm font-extrabold text-white">{i + 1}</span>
                      <span className="text-sm font-semibold text-slate-700">{doc}</span>
                    </div>
                  ))}
                </div>
                <p className="mt-5 flex items-center gap-2 text-xs text-slate-500">
                  <Clock3 size={15} className="text-[#14b8a6]" />
                  <span>{ui.embassyTime}</span>
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Why our pathway works */}
        <section className="relative z-10 bg-[#eaf6f7]/62 py-20 lg:py-28">
          <div className="mx-auto max-w-7xl px-5 lg:px-8">
            <div className="text-center">
              <span className="section-kicker">{ui.whyKicker}</span>
              <h2 className="mt-3 text-3xl font-extrabold text-[#0b2d5b] sm:text-4xl">
                {ui.whyTitleBefore} <span className="text-[#14b8a6]">{ui.whyTitleAccent}</span>
              </h2>
            </div>
            <div className="mt-10 grid gap-5 sm:grid-cols-3">
              {ui.whyCards.map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.title} className="rounded-[2rem] bg-white/95 p-6 shadow-sm">
                    <span className="grid h-14 w-14 place-items-center rounded-2xl bg-[#0b2d5b] text-[#14b8a6]"><Icon size={26} /></span>
                    <h3 className="mt-6 text-lg font-extrabold text-[#0b2d5b]">{item.title}</h3>
                    <p className="mt-2 text-sm leading-7 text-slate-600">{item.body}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="relative z-10 overflow-hidden bg-[#0b2d5b] py-20 text-center text-white lg:py-28">
          <div className="pointer-events-none absolute inset-0" aria-hidden="true">
            <img
              src={germanySkyline}
              alt=""
              className={`h-full w-full object-cover object-bottom opacity-55 ${direction === 'rtl' ? 'scale-x-[-1]' : ''}`}
            />
            <div className="absolute inset-0 bg-gradient-to-b from-[#0b2d5b]/80 via-[#0b2d5b]/52 to-[#0b2d5b]/72" />
          </div>
          <div className="relative z-10 mx-auto max-w-3xl px-5">
            <div className="cta-orb" style={{ right: '50%', top: '-180px', transform: 'translateX(50%)' }} />
            <span className="relative text-xs font-bold tracking-widest text-cyan-200">{ui.ctaKicker}</span>
            <h2 className="relative mx-auto mt-4 max-w-2xl text-3xl font-extrabold leading-tight sm:text-4xl">
              {ui.ctaTitleBefore} <span className="text-[#14b8a6]">{ui.ctaTitleAccent}</span>
            </h2>
            <p className="relative mx-auto mt-4 max-w-xl text-sm leading-7 text-blue-100">{ui.ctaSubtitle}</p>
            <div className="relative mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <button type="button" onClick={onJoin} className="inline-flex min-h-[52px] items-center justify-center rounded-full bg-[#f59e0b] px-8 font-bold text-[#0b2d5b] transition hover:-translate-y-0.5 hover:bg-[#ffb41d]">
                {ui.ctaBook}
              </button>
              <button type="button" onClick={onExit} className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-full border border-white/30 px-8 font-bold text-white transition hover:bg-white/10">
                <BackArrow size={17} />
                <span>{ui.back}</span>
              </button>
            </div>
          </div>
        </section>
      </main>

      <footer className="relative z-10 border-t border-[#dcebef] bg-white/95 py-8 text-center text-xs text-slate-400">
        {ui.footer}
      </footer>
    </div>
  );
}
