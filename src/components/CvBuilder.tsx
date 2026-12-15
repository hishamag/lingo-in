import { type ChangeEvent, useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BadgeCheck,
  BriefcaseBusiness,
  Camera,
  Download,
  GraduationCap,
  Heart,
  Languages,
  Plus,
  Save,
  Star,
  Trash2,
  User,
  X,
} from 'lucide-react';
import html2canvas from 'html2canvas';
import { jsPDF } from 'jspdf';
import { supabase } from '@/lib/supabase';
import germanySkyline from '@/assets/images/germany_skyline_hero_1796409944653.jpg';

export type CvLanguage = 'en' | 'fr' | 'de' | 'ar';

type EducationEntry = { id: string; school: string; degree: string; period: string; details: string };
type ExperienceEntry = { id: string; role: string; employer: string; period: string; details: string };
type LanguageEntry = { id: string; name: string; level: string; certificate: string };

type CvData = {
  fullName: string;
  jobTitle: string;
  email: string;
  phone: string;
  address: string;
  birthDate: string;
  birthPlace: string;
  nationality: string;
  photoDataUrl: string;
  summary: string;
  education: EducationEntry[];
  experience: ExperienceEntry[];
  languages: LanguageEntry[];
  skills: string;
  certificates: string;
  hobbies: string;
  city: string;
};

type CvCopy = {
  dir: 'ltr' | 'rtl';
  headerTag: string;
  backToSite: string;
  saveBtn: string;
  downloadBtn: string;
  kicker: string;
  heroTitleBefore: string;
  heroTitleAccent: string;
  heroTitleAfter: string;
  heroSubtitle: string;
  draftSavedAt: string;
  personalSection: string;
  nameLabel: string;
  namePlaceholder: string;
  addressLabel: string;
  addressPlaceholder: string;
  phoneLabel: string;
  phonePlaceholder: string;
  emailLabel: string;
  emailPlaceholder: string;
  birthDateLabel: string;
  birthPlaceLabel: string;
  birthPlacePlaceholder: string;
  targetRoleLabel: string;
  targetRolePlaceholder: string;
  cityLabel: string;
  cityPlaceholder: string;
  photoLabel: string;
  uploadPhoto: string;
  changePhoto: string;
  removePhoto: string;
  photoHint: string;
  photoTypeError: string;
  photoLoadError: string;
  educationSection: string;
  addBtn: string;
  educationHint: string;
  removeEducationAria: string;
  eduPeriodPlaceholder: string;
  eduDegreePlaceholder: string;
  eduSchoolPlaceholder: string;
  eduDetailsPlaceholder: string;
  experienceSection: string;
  experienceHint: string;
  removeExperienceAria: string;
  expPeriodPlaceholder: string;
  expRolePlaceholder: string;
  expEmployerPlaceholder: string;
  expDetailsPlaceholder: string;
  languagesSection: string;
  languagesHint: string;
  languagePlaceholder: string;
  languageCertPlaceholder: string;
  removeLanguageAria: string;
  skillsSection: string;
  computerSkillsLabel: string;
  computerSkillsPlaceholder: string;
  otherSkillsLabel: string;
  otherSkillsPlaceholder: string;
  hobbiesSection: string;
  hobbiesLabel: string;
  hobbiesPlaceholder: string;
  reviewTitle: string;
  reviewBody: string;
  reviewSendBtn: string;
  reviewSendingBtn: string;
  reviewSentBtn: string;
  reviewSentNote: string;
  reviewErrorName: string;
  reviewErrorInvalidContact: string;
  reviewErrorMissingContact: string;
  reviewErrorSend: string;
  reviewErrorRetry: string;
  livePreview: string;
  previewFormat: string;
};

const LANGUAGE_LABELS: Record<CvLanguage, string> = {
  en: 'EN',
  fr: 'FR',
  de: 'DE',
  ar: 'AR',
};

const LANGUAGE_NAMES: Record<CvLanguage, string> = {
  en: 'English',
  fr: 'Français',
  de: 'Deutsch',
  ar: 'العربية',
};

const CV_COPY: Record<CvLanguage, CvCopy> = {
  en: {
    dir: 'ltr',
    headerTag: 'CV BUILDER · LEBENSLAUF',
    backToSite: 'Back to website',
    saveBtn: 'Save',
    downloadBtn: 'Download PDF',
    kicker: 'Free tool · Ausbildung & job applications',
    heroTitleBefore: 'Your',
    heroTitleAccent: 'German Lebenslauf',
    heroTitleAfter: 'template',
    heroSubtitle:
      'German employers and Ausbildung companies expect a clear, structured tabular Lebenslauf. Fill in your details below and watch the official template update in real time — download the PDF when ready, or send it to us for a free review.',
    draftSavedAt: 'Draft saved at',
    personalSection: 'Personal details (Persönliche Daten)',
    nameLabel: 'Name *',
    namePlaceholder: 'First and last name',
    addressLabel: 'Address (Anschrift)',
    addressPlaceholder: 'Street, postal code, city, country',
    phoneLabel: 'Phone / WhatsApp (Telefon)',
    phonePlaceholder: '+212 600 000 000',
    emailLabel: 'Email (E-Mail)',
    emailPlaceholder: 'you@example.com',
    birthDateLabel: 'Date of birth (Geburtsdatum)',
    birthPlaceLabel: 'Place of birth (Geburtsort)',
    birthPlacePlaceholder: 'e.g. Casablanca',
    targetRoleLabel: 'Target role / field (optional)',
    targetRolePlaceholder: 'e.g. Pflege · Ausbildung',
    cityLabel: 'Place for signature (Ort)',
    cityPlaceholder: 'City shown at the bottom',
    photoLabel: 'Photo (Foto)',
    uploadPhoto: 'Upload photo',
    changePhoto: 'Change photo',
    removePhoto: 'Remove photo',
    photoHint: 'Optional portrait photo shown in the top-right Foto frame.',
    photoTypeError: 'Please choose a valid image file (JPG, PNG, or WebP).',
    photoLoadError: 'Could not load that image. Please try another photo.',
    educationSection: 'Education (Bildungsweg)',
    addBtn: 'Add',
    educationHint: 'Schools, diplomas, and expected graduation — newest first (e.g. MM/YYYY or MM/YYYY – MM/YYYY).',
    removeEducationAria: 'Remove education entry',
    eduPeriodPlaceholder: 'Period (e.g. 09/2020 – 06/2024)',
    eduDegreePlaceholder: 'Degree or school level',
    eduSchoolPlaceholder: 'School / university, city (optional)',
    eduDetailsPlaceholder: 'Grade or focus (optional)',
    experienceSection: 'Practical experience (Praxiserfahrung)',
    experienceHint: 'Internships, jobs, clinical placements, and volunteering — newest first.',
    removeExperienceAria: 'Remove experience entry',
    expPeriodPlaceholder: 'Period (e.g. 07/2023 – 05/2025)',
    expRolePlaceholder: 'Internship / role (e.g. Praktikum)',
    expEmployerPlaceholder: 'Company / hospital, city',
    expDetailsPlaceholder: 'Tasks / Aufgaben (optional)',
    languagesSection: 'Languages (Sprachkenntnisse)',
    languagesHint: 'List your languages and levels (e.g. Deutsch B1/B2, Englisch, Französisch, Arabisch Muttersprache).',
    languagePlaceholder: 'Language',
    languageCertPlaceholder: 'Note / certificate (optional)',
    removeLanguageAria: 'Remove language',
    skillsSection: 'Computer skills & other (Kenntnisse)',
    computerSkillsLabel: 'Computerkenntnisse (separate with commas)',
    computerSkillsPlaceholder: 'e.g. Microsoft Office (gute Kenntnisse in Word, Excel, PowerPoint)',
    otherSkillsLabel: 'Sonstiges — Certificates, driving license & other',
    otherSkillsPlaceholder: 'e.g. Führerschein der Klasse B, Goethe-Zertifikat B1 (2025)',
    hobbiesSection: 'Hobbies & interests (Hobbys & Interessen)',
    hobbiesLabel: 'Hobbys & Interessen',
    hobbiesPlaceholder: 'e.g. Lesen, Filme, Reisen, Sport',
    reviewTitle: 'Free CV review',
    reviewBody:
      'Send your CV to the Lingoin team and we will check it against German application standards — free, before you apply.',
    reviewSendBtn: 'Send my CV for review',
    reviewSendingBtn: 'Sending...',
    reviewSentBtn: 'Sent — we will contact you',
    reviewSentNote: 'Your full CV PDF has been sent to our team. We will reach out soon.',
    reviewErrorName: 'Please enter your full name first.',
    reviewErrorInvalidContact: 'Please enter a valid email address or phone / WhatsApp number.',
    reviewErrorMissingContact: 'Please enter your email or phone / WhatsApp number so we can reply to you.',
    reviewErrorSend: 'Sending failed. Please check your details and try again.',
    reviewErrorRetry: 'Sending failed. Please try again.',
    livePreview: 'Live preview',
    previewFormat: 'A4 · Lebenslauf',
  },
  fr: {
    dir: 'ltr',
    headerTag: 'CRÉATEUR DE CV · LEBENSLAUF',
    backToSite: 'Retour au site',
    saveBtn: 'Enregistrer',
    downloadBtn: 'Télécharger PDF',
    kicker: 'Outil gratuit · Candidatures Ausbildung & emploi',
    heroTitleBefore: 'Votre modèle de',
    heroTitleAccent: 'Lebenslauf allemand',
    heroTitleAfter: '',
    heroSubtitle:
      'Les employeurs allemands attendent un Lebenslauf structuré et tabulaire. Remplissez vos informations ci-dessous pour voir le modèle officiel se mettre à jour en direct — téléchargez le PDF ou envoyez-le-nous pour une relecture gratuite.',
    draftSavedAt: 'Brouillon enregistré à',
    personalSection: 'Informations personnelles (Persönliche Daten)',
    nameLabel: 'Nom complet *',
    namePlaceholder: 'Prénom et nom',
    addressLabel: 'Adresse (Anschrift)',
    addressPlaceholder: 'Rue, code postal, ville, pays',
    phoneLabel: 'Téléphone / WhatsApp (Telefon)',
    phonePlaceholder: '+212 600 000 000',
    emailLabel: 'E-mail (E-Mail)',
    emailPlaceholder: 'vous@exemple.com',
    birthDateLabel: 'Date de naissance (Geburtsdatum)',
    birthPlaceLabel: 'Lieu de naissance (Geburtsort)',
    birthPlacePlaceholder: 'ex. Casablanca',
    targetRoleLabel: 'Poste / domaine visé (optionnel)',
    targetRolePlaceholder: 'ex. Pflege · Ausbildung infirmier',
    cityLabel: 'Ville pour la signature (Ort)',
    cityPlaceholder: 'Ville affichée en bas du CV',
    photoLabel: 'Photo (Foto)',
    uploadPhoto: 'Ajouter une photo',
    changePhoto: 'Changer la photo',
    removePhoto: 'Supprimer',
    photoHint: 'Photo d’identité optionnelle affichée dans le cadre Foto en haut à droite.',
    photoTypeError: 'Veuillez choisir une image valide (JPG, PNG ou WebP).',
    photoLoadError: 'Impossible de charger cette image. Essayez une autre photo.',
    educationSection: 'Formation (Bildungsweg)',
    addBtn: 'Ajouter',
    educationHint: 'Écoles, diplômes et obtention prévue — du plus récent au plus ancien (ex. MM/AAAA – MM/AAAA).',
    removeEducationAria: 'Supprimer cette formation',
    eduPeriodPlaceholder: 'Période (ex. 09/2020 – 06/2024)',
    eduDegreePlaceholder: 'Diplôme ou niveau scolaire',
    eduSchoolPlaceholder: 'École / université, ville (optionnel)',
    eduDetailsPlaceholder: 'Mention ou spécialité (optionnel)',
    experienceSection: 'Expérience pratique (Praxiserfahrung)',
    experienceHint: 'Stages, emplois, stages cliniques et bénévolat — du plus récent au plus ancien.',
    removeExperienceAria: 'Supprimer cette expérience',
    expPeriodPlaceholder: 'Période (ex. 07/2023 – 05/2025)',
    expRolePlaceholder: 'Stage / poste (ex. Praktikum)',
    expEmployerPlaceholder: 'Entreprise / hôpital, ville',
    expDetailsPlaceholder: 'Missions / Aufgaben (optionnel)',
    languagesSection: 'Langues (Sprachkenntnisse)',
    languagesHint: 'Indiquez vos langues et niveaux (ex. Deutsch B1/B2, Englisch, Französisch, Arabisch Muttersprache).',
    languagePlaceholder: 'Langue',
    languageCertPlaceholder: 'Note / certificat (optionnel)',
    removeLanguageAria: 'Supprimer cette langue',
    skillsSection: 'Informatique & autres (Kenntnisse)',
    computerSkillsLabel: 'Computerkenntnisse (séparer par des virgules)',
    computerSkillsPlaceholder: 'ex. Microsoft Office (gute Kenntnisse in Word, Excel, PowerPoint)',
    otherSkillsLabel: 'Sonstiges — Certificats, permis de conduire & divers',
    otherSkillsPlaceholder: 'ex. Führerschein der Klasse B, Goethe-Zertifikat B1 (2025)',
    hobbiesSection: 'Loisirs & centres d’intérêt (Hobbys & Interessen)',
    hobbiesLabel: 'Hobbys & Interessen',
    hobbiesPlaceholder: 'ex. Lesen, Filme, Reisen, Sport',
    reviewTitle: 'Relecture gratuite du CV',
    reviewBody:
      'Envoyez votre CV à l’équipe Lingoin : nous le vérifions gratuitement selon les standards de candidature allemands avant votre envoi.',
    reviewSendBtn: 'Envoyer mon CV pour relecture',
    reviewSendingBtn: 'Envoi en cours...',
    reviewSentBtn: 'Envoyé — nous vous contacterons',
    reviewSentNote: 'Votre CV complet en PDF a bien été transmis à notre équipe.',
    reviewErrorName: 'Veuillez d’abord saisir votre nom complet.',
    reviewErrorInvalidContact: 'Veuillez saisir un e-mail ou un numéro WhatsApp valide.',
    reviewErrorMissingContact: 'Veuillez indiquer votre e-mail ou téléphone / WhatsApp pour que nous puissions vous répondre.',
    reviewErrorSend: 'Échec de l’envoi. Veuillez vérifier vos informations et réessayer.',
    reviewErrorRetry: 'Échec de l’envoi. Veuillez réessayer.',
    livePreview: 'Aperçu en direct',
    previewFormat: 'A4 · Lebenslauf',
  },
  de: {
    dir: 'ltr',
    headerTag: 'LEBENSLAUF-GENERATOR',
    backToSite: 'Zurück zur Website',
    saveBtn: 'Speichern',
    downloadBtn: 'PDF herunterladen',
    kicker: 'Kostenloses Tool · Ausbildung & Bewerbung',
    heroTitleBefore: 'Deine deutsche',
    heroTitleAccent: 'Lebenslauf-Vorlage',
    heroTitleAfter: '',
    heroSubtitle:
      'Deutsche Arbeitgeber und Ausbildungsbetriebe erwarten einen klaren, tabellarischen Lebenslauf. Fülle unten deine Daten aus und sieh dir die offizielle Vorlage live an — lade das PDF herunter oder sende es uns zur kostenlosen Prüfung.',
    draftSavedAt: 'Entwurf gespeichert um',
    personalSection: 'Persönliche Daten',
    nameLabel: 'Name *',
    namePlaceholder: 'Vor- und Nachname',
    addressLabel: 'Anschrift',
    addressPlaceholder: 'Straße, PLZ, Stadt, Land',
    phoneLabel: 'Telefon / WhatsApp',
    phonePlaceholder: '+212 600 000 000',
    emailLabel: 'E-Mail',
    emailPlaceholder: 'name@beispiel.de',
    birthDateLabel: 'Geburtsdatum',
    birthPlaceLabel: 'Geburtsort',
    birthPlacePlaceholder: 'z. B. Casablanca',
    targetRoleLabel: 'Wunschberuf / Bereich (optional)',
    targetRolePlaceholder: 'z. B. Pflege · Ausbildung',
    cityLabel: 'Ort für die Unterschrift',
    cityPlaceholder: 'Ort unten im Lebenslauf',
    photoLabel: 'Bewerbungsfoto (Foto)',
    uploadPhoto: 'Foto hochladen',
    changePhoto: 'Foto ändern',
    removePhoto: 'Entfernen',
    photoHint: 'Optionales Porträtfoto für das Foto-Feld oben rechts.',
    photoTypeError: 'Bitte wähle eine gültige Bilddatei (JPG, PNG oder WebP).',
    photoLoadError: 'Das Bild konnte nicht geladen werden. Bitte versuche ein anderes Foto.',
    educationSection: 'Bildungsweg',
    addBtn: 'Hinzufügen',
    educationHint: 'Schulen, Abschlüsse und voraussichtlicher Abschluss — aktuellster Eintrag zuerst (z. B. MM/JJJJ – MM/JJJJ).',
    removeEducationAria: 'Eintrag entfernen',
    eduPeriodPlaceholder: 'Zeitraum (z. B. 09/2020 – 06/2024)',
    eduDegreePlaceholder: 'Abschluss oder Schulform',
    eduSchoolPlaceholder: 'Schule / Universität, Ort (optional)',
    eduDetailsPlaceholder: 'Note oder Schwerpunkt (optional)',
    experienceSection: 'Praxiserfahrung',
    experienceHint: 'Praktika, Jobs, Klinikpraktika und Ehrenamt — aktuellster Eintrag zuerst.',
    removeExperienceAria: 'Erfahrung entfernen',
    expPeriodPlaceholder: 'Zeitraum (z. B. 07/2023 – 05/2025)',
    expRolePlaceholder: 'Tätigkeit / Praktikum',
    expEmployerPlaceholder: 'Unternehmen / Klinik, Ort',
    expDetailsPlaceholder: 'Aufgaben (optional)',
    languagesSection: 'Sprachkenntnisse',
    languagesHint: 'Gib deine Sprachen und Niveaustufen an (z. B. Deutsch B1/B2, Englisch, Französisch, Arabisch Muttersprache).',
    languagePlaceholder: 'Sprache',
    languageCertPlaceholder: 'Hinweis / Zertifikat (optional)',
    removeLanguageAria: 'Sprache entfernen',
    skillsSection: 'Kenntnisse & Fähigkeiten',
    computerSkillsLabel: 'Computerkenntnisse (mit Kommas trennen)',
    computerSkillsPlaceholder: 'z. B. Microsoft Office (gute Kenntnisse in Word, Excel, PowerPoint)',
    otherSkillsLabel: 'Sonstiges — Zertifikate, Führerschein & Weiteres',
    otherSkillsPlaceholder: 'z. B. Führerschein der Klasse B, Goethe-Zertifikat B1 (2025)',
    hobbiesSection: 'Hobbys & Interessen',
    hobbiesLabel: 'Hobbys & Interessen',
    hobbiesPlaceholder: 'z. B. Lesen, Filme, Reisen, Sport',
    reviewTitle: 'Kostenlose Lebenslauf-Prüfung',
    reviewBody:
      'Sende deinen Lebenslauf an das Lingoin-Team — wir prüfen ihn kostenlos nach deutschen Bewerbungsstandards, bevor du dich bewirbst.',
    reviewSendBtn: 'Lebenslauf zur Prüfung senden',
    reviewSendingBtn: 'Wird gesendet...',
    reviewSentBtn: 'Gesendet — wir melden uns',
    reviewSentNote: 'Dein vollständiger Lebenslauf wurde als PDF an unser Team gesendet.',
    reviewErrorName: 'Bitte gib zuerst deinen vollständigen Namen ein.',
    reviewErrorInvalidContact: 'Bitte gib eine gültige E-Mail-Adresse oder Telefon-/WhatsApp-Nummer an.',
    reviewErrorMissingContact: 'Bitte gib deine E-Mail oder Telefon-/WhatsApp-Nummer an, damit wir dir antworten können.',
    reviewErrorSend: 'Senden fehlgeschlagen. Bitte überprüfe deine Angaben.',
    reviewErrorRetry: 'Senden fehlgeschlagen. Bitte versuche es erneut.',
    livePreview: 'Live-Vorschau',
    previewFormat: 'A4 · Lebenslauf',
  },
  ar: {
    dir: 'rtl',
    headerTag: 'منشئ السيرة الذاتية · LEBENSLAUF',
    backToSite: 'العودة إلى الموقع',
    saveBtn: 'حفظ',
    downloadBtn: 'تحميل PDF',
    kicker: 'أداة مجانية · ملفات التكوين المهني والعمل بألمانيا',
    heroTitleBefore: 'قالب',
    heroTitleAccent: 'السيرة الذاتية الألمانية (Lebenslauf)',
    heroTitleAfter: '',
    heroSubtitle:
      'تعتمد الشركات ومؤسسات التكوين المهني في ألمانيا على قالب سيرة ذاتية واضح ومرتب. أدخل معلوماتك أدناه وشاهد القالب الرسمي يتحدث مباشرة باللغة الألمانية — ثم حمّل ملف PDF أو أرسله لفريقنا للمراجعة مجاناً.',
    draftSavedAt: 'تم حفظ المسودة في',
    personalSection: 'المعلومات الشخصية (Persönliche Daten)',
    nameLabel: 'الاسم الكامل *',
    namePlaceholder: 'الاسم الشخصي والعائلي (بالحروف اللاتينية)',
    addressLabel: 'العنوان (Anschrift)',
    addressPlaceholder: 'الشارع، الرمز البريدي، المدينة، المغرب',
    phoneLabel: 'الهاتف / واتساب (Telefon)',
    phonePlaceholder: '+212 600 000 000',
    emailLabel: 'البريد الإلكتروني (E-Mail)',
    emailPlaceholder: 'you@example.com',
    birthDateLabel: 'تاريخ الميلاد (Geburtsdatum)',
    birthPlaceLabel: 'مكان الميلاد (Geburtsort)',
    birthPlacePlaceholder: 'مثال: Casablanca',
    targetRoleLabel: 'المجال أو الوظيفة المطلوبة (اختياري)',
    targetRolePlaceholder: 'مثال: Pflege · Ausbildung',
    cityLabel: 'المدينة للتوقيع (Ort)',
    cityPlaceholder: 'المدينة التي تظهر أسفل السيرة الذاتية',
    photoLabel: 'الصورة الشخصية (Foto)',
    uploadPhoto: 'إضافة صورة',
    changePhoto: 'تغيير الصورة',
    removePhoto: 'حذف',
    photoHint: 'صورة اختيارية تظهر في إطار Foto أعلى يمين القالب.',
    photoTypeError: 'يرجى اختيار ملف صورة صالح (JPG أو PNG أو WebP).',
    photoLoadError: 'تعذر تحميل هذه الصورة. يرجى تجربة صورة أخرى.',
    educationSection: 'المسار الدراسي (Bildungsweg)',
    addBtn: 'إضافة',
    educationHint: 'المدارس والشهادات والدبلومات — من الأحدث إلى الأقدم (مثال: MM/YYYY – MM/YYYY).',
    removeEducationAria: 'حذف المؤهل الدراسي',
    eduPeriodPlaceholder: 'الفترة (مثال: 09/2020 – 06/2024)',
    eduDegreePlaceholder: 'الشهادة أو المستوى الدراسي',
    eduSchoolPlaceholder: 'المؤسسة / الجامعة، المدينة (اختياري)',
    eduDetailsPlaceholder: 'الميزة أو التخصص (اختياري)',
    experienceSection: 'الخبرة العملية والتدريب (Praxiserfahrung)',
    experienceHint: 'التداريب المهنية والعمل والتطوع — من الأحدث إلى الأقدم.',
    removeExperienceAria: 'حذف الخبرة',
    expPeriodPlaceholder: 'الفترة (مثال: 07/2023 – 05/2025)',
    expRolePlaceholder: 'التدريب أو المنصب (مثال: Praktikum)',
    expEmployerPlaceholder: 'الشركة / المستشفى، المدينة',
    expDetailsPlaceholder: 'المهام / Aufgaben (اختياري)',
    languagesSection: 'اللغات (Sprachkenntnisse)',
    languagesHint: 'أضف لغاتك ومستوياتك (مثال: Deutsch B1/B2، Englisch، Französisch، Arabisch Muttersprache).',
    languagePlaceholder: 'اللغة',
    languageCertPlaceholder: 'ملاحظة / شهادة (اختياري)',
    removeLanguageAria: 'حذف اللغة',
    skillsSection: 'المهارات المعلوماتية وغيرها (Kenntnisse)',
    computerSkillsLabel: 'مهارات الحاسوب (Computerkenntnisse)',
    computerSkillsPlaceholder: 'مثال: Microsoft Office (gute Kenntnisse in Word, Excel, PowerPoint)',
    otherSkillsLabel: 'معلومات إضافية (Sonstiges) — الشهادات ورخصة السياقة',
    otherSkillsPlaceholder: 'مثال: Führerschein der Klasse B, Goethe-Zertifikat B1 (2025)',
    hobbiesSection: 'الهوايات والاهتمامات (Hobbys & Interessen)',
    hobbiesLabel: 'Hobbys & Interessen',
    hobbiesPlaceholder: 'مثال: Lesen, Filme, Reisen, Sport',
    reviewTitle: 'مراجعة مجانية للسيرة الذاتية',
    reviewBody:
      'أرسل سيرتك الذاتية إلى فريق Lingoin وسنراجعها مجاناً وفق معايير التقديم الألمانية قبل إرسال ملفك.',
    reviewSendBtn: 'إرسال السيرة الذاتية للمراجعة',
    reviewSendingBtn: 'جاري الإرسال...',
    reviewSentBtn: 'تم الإرسال — سنتواصل معك',
    reviewSentNote: 'تم إرسال ملف PDF الكامل لسيرتك الذاتية إلى فريقنا بنجاح.',
    reviewErrorName: 'يرجى إدخال اسمك الكامل أولاً.',
    reviewErrorInvalidContact: 'يرجى إدخال بريد إلكتروني أو رقم هاتف / واتساب صحيح.',
    reviewErrorMissingContact: 'يرجى إدخال بريدك الإلكتروني أو رقم هاتفك / واتساب حتى نتمكن من التواصل معك.',
    reviewErrorSend: 'تعذر الإرسال. يرجى التحقق من بياناتك والمحاولة مجدداً.',
    reviewErrorRetry: 'تعذر الإرسال. يرجى المحاولة مرة أخرى.',
    livePreview: 'معاينة مباشرة',
    previewFormat: 'A4 · Lebenslauf',
  },
};

const levelOptions = [
  'A1',
  'A2',
  'B1',
  'B2',
  'C1',
  'C2',
  'Muttersprache',
  'Verhandlungssicher',
  'Fließend',
  'Grundlagen',
  'Native',
];

const emptyCv: CvData = {
  fullName: '',
  jobTitle: '',
  email: '',
  phone: '',
  address: '',
  birthDate: '',
  birthPlace: '',
  nationality: '',
  photoDataUrl: '',
  summary: '',
  education: [],
  experience: [],
  languages: [],
  skills: '',
  certificates: '',
  hobbies: '',
  city: '',
};

const storageKey = 'lingo-in-cv-draft';

function loadDraft(): CvData {
  try {
    const raw = localStorage.getItem(storageKey);
    if (!raw) return emptyCv;
    return { ...emptyCv, ...(JSON.parse(raw) as Partial<CvData>) };
  } catch {
    return emptyCv;
  }
}

function uid() {
  return Math.random().toString(36).slice(2, 10);
}

function splitList(value: string) {
  return value.split(/[,\n]/).map((item) => item.trim()).filter(Boolean);
}

function formatDate(iso: string) {
  if (!iso) return '';
  const [year, month, day] = iso.split('-');
  if (!year || !month || !day) return iso;
  return `${day}.${month}.${year}`;
}

function hasAnyUserInput(cv: CvData): boolean {
  return Boolean(
    cv.fullName.trim() ||
      cv.address.trim() ||
      cv.phone.trim() ||
      cv.email.trim() ||
      cv.birthDate ||
      cv.birthPlace.trim() ||
      cv.nationality.trim() ||
      cv.photoDataUrl ||
      cv.education.length > 0 ||
      cv.experience.length > 0 ||
      cv.languages.length > 0 ||
      cv.skills.trim() ||
      cv.certificates.trim() ||
      cv.hobbies.trim() ||
      cv.city.trim(),
  );
}

function formatCvForEmail(cv: CvData): string {
  const sections: string[] = [];

  const birthCombined = [formatDate(cv.birthDate), cv.birthPlace.trim()].filter(Boolean).join(', ');
  const personalLines = [
    `Name: ${cv.fullName.trim()}`,
    cv.jobTitle.trim() ? `Target role / field: ${cv.jobTitle.trim()}` : '',
    cv.address.trim() ? `Anschrift: ${cv.address.trim()}` : '',
    cv.phone.trim() ? `Telefon / WhatsApp: ${cv.phone.trim()}` : '',
    cv.email.trim() ? `E-Mail: ${cv.email.trim()}` : '',
    birthCombined ? `Geburtsdatum, -ort: ${birthCombined}` : '',
    cv.nationality.trim() ? `Nationalität: ${cv.nationality.trim()}` : '',
    cv.city.trim() ? `Ort: ${cv.city.trim()}` : '',
  ].filter(Boolean);

  if (personalLines.length > 0) {
    sections.push(`PERSÖNLICHE DATEN\n${personalLines.join('\n')}`);
  }

  const educationLines = cv.education
    .filter((entry) => entry.degree.trim() || entry.school.trim() || entry.period.trim() || entry.details.trim())
    .map((entry) => {
      const header = [
        entry.period.trim() ? `[${entry.period.trim()}]` : '',
        entry.degree.trim() || 'Abschluss',
        entry.school.trim() ? `— ${entry.school.trim()}` : '',
      ]
        .filter(Boolean)
        .join(' ');
      return entry.details.trim() ? `• ${header}\n  ${entry.details.trim()}` : `• ${header}`;
    });
  if (educationLines.length > 0) {
    sections.push(`BILDUNGSWEG\n${educationLines.join('\n')}`);
  }

  const experienceLines = cv.experience
    .filter((entry) => entry.role.trim() || entry.employer.trim() || entry.period.trim() || entry.details.trim())
    .map((entry) => {
      const header = [
        entry.period.trim() ? `[${entry.period.trim()}]` : '',
        entry.role.trim() || 'Tätigkeit',
        entry.employer.trim() ? `bei ${entry.employer.trim()}` : '',
      ]
        .filter(Boolean)
        .join(' ');
      return entry.details.trim() ? `• ${header}\n  Aufgaben: ${entry.details.trim()}` : `• ${header}`;
    });
  if (experienceLines.length > 0) {
    sections.push(`PRAXISERFAHRUNG\n${experienceLines.join('\n')}`);
  }

  const languageLines = cv.languages
    .filter((entry) => entry.name.trim())
    .map((entry) => {
      const detail = [entry.level, entry.certificate.trim()].filter(Boolean).join(', ');
      return `• ${entry.name.trim()} (${detail})`;
    });
  if (languageLines.length > 0) {
    sections.push(`SPRACHKENNTNISSE\n${languageLines.join('\n')}`);
  }

  if (cv.skills.trim()) {
    sections.push(`COMPUTERKENNTNISSE\n${cv.skills.trim()}`);
  }

  if (cv.certificates.trim()) {
    sections.push(`SONSTIGES\n${cv.certificates.trim()}`);
  }

  if (cv.hobbies.trim()) {
    sections.push(`HOBBYS & INTERESSEN\n${cv.hobbies.trim()}`);
  }

  if (cv.summary.trim()) {
    sections.push(`ADDITIONAL NOTES\n${cv.summary.trim()}`);
  }

  return sections.join('\n\n') || 'New CV submitted via Lingoin CV Builder.';
}

function buildCvPdfFilename(fullName: string): string {
  const safe = fullName
    .trim()
    .normalize('NFKD')
    .replace(/[^\w\s-]/g, '')
    .replace(/\s+/g, '_')
    .slice(0, 60);
  return `Lebenslauf_${safe || 'Lingoin'}.pdf`;
}

function arrayBufferToBase64(buffer: ArrayBuffer): string {
  const bytes = new Uint8Array(buffer);
  const chunkSize = 0x8000;
  let binary = '';
  for (let i = 0; i < bytes.length; i += chunkSize) {
    binary += String.fromCharCode(...bytes.subarray(i, i + chunkSize));
  }
  return btoa(binary);
}

async function resizePhotoFile(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Could not read image'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error('Invalid image file'));
      img.onload = () => {
        const maxW = 360;
        const maxH = 450;
        const scale = Math.min(maxW / img.width, maxH / img.height, 1);
        const w = Math.max(1, Math.round(img.width * scale));
        const h = Math.max(1, Math.round(img.height * scale));
        const canvas = document.createElement('canvas');
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(typeof reader.result === 'string' ? reader.result : '');
          return;
        }
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, w, h);
        ctx.drawImage(img, 0, 0, w, h);
        resolve(canvas.toDataURL('image/jpeg', 0.86));
      };
      img.src = typeof reader.result === 'string' ? reader.result : '';
    };
    reader.readAsDataURL(file);
  });
}

async function generateCvPdf(cv: CvData): Promise<{ pdf: jsPDF; filename: string }> {
  const filename = buildCvPdfFilename(cv.fullName);
  const element = document.getElementById('cv-print-area');
  const pdf = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4', compress: true });
  const removePlaceholders = hasAnyUserInput(cv);

  if (element) {
    try {
      const canvas = await html2canvas(element, {
        scale: 2,
        useCORS: true,
        backgroundColor: '#ffffff',
        width: 794,
        windowWidth: 1200,
        onclone: (clonedDoc) => {
          const clonedArea = clonedDoc.getElementById('cv-print-area');
          if (clonedArea) {
            clonedArea.style.width = '794px';
            clonedArea.style.maxWidth = 'none';
            clonedArea.style.borderRadius = '0';
            clonedArea.style.border = 'none';
            clonedArea.style.boxShadow = 'none';
            clonedArea.style.margin = '0';
            if (removePlaceholders) {
              clonedArea.querySelectorAll('[data-cv-placeholder="true"], [data-cv-empty-section="true"]').forEach((node) => {
                node.remove();
              });
            }
          }
        },
      });

      const imgData = canvas.toDataURL('image/jpeg', 0.92);
      const pageWidth = pdf.internal.pageSize.getWidth();
      const pageHeight = pdf.internal.pageSize.getHeight();
      const imgWidth = pageWidth;
      const imgHeight = (canvas.height * imgWidth) / canvas.width;

      let heightLeft = imgHeight;
      let position = 0;
      pdf.addImage(imgData, 'JPEG', 0, position, imgWidth, imgHeight, undefined, 'FAST');
      heightLeft -= pageHeight;

      while (heightLeft > 2) {
        position = heightLeft - imgHeight;
        pdf.addPage();
        pdf.addImage(imgData, 'JPEG', 0, position, imgWidth, imgHeight, undefined, 'FAST');
        heightLeft -= pageHeight;
      }

      return { pdf, filename };
    } catch {
      // Fall back to text-based PDF if DOM capture fails
    }
  }

  pdf.setFont('helvetica', 'bold');
  pdf.setFontSize(18);
  pdf.text(cv.fullName.trim() || 'LEBENSLAUF', 20, 22);
  pdf.setFont('helvetica', 'normal');
  pdf.setFontSize(10.5);
  const lines = pdf.splitTextToSize(formatCvForEmail(cv), 170) as string[];
  let y = 34;
  for (const line of lines) {
    if (y > 278) {
      pdf.addPage();
      y = 20;
    }
    pdf.text(line, 20, y);
    y += 5.5;
  }

  return { pdf, filename };
}

type CvBuilderProps = {
  language?: CvLanguage;
  onLanguageChange?: (language: CvLanguage) => void;
  onExit: () => void;
};

export function CvBuilder({ language = 'en', onLanguageChange, onExit }: CvBuilderProps) {
  const [activeLanguage, setActiveLanguage] = useState<CvLanguage>(language);
  const [cv, setCv] = useState<CvData>(loadDraft);
  const [savedAt, setSavedAt] = useState<string | null>(null);
  const [sendState, setSendState] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const [sendError, setSendError] = useState<string | null>(null);
  const [photoError, setPhotoError] = useState<string | null>(null);
  const photoInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    setActiveLanguage(language);
  }, [language]);

  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, []);

  const ui = CV_COPY[activeLanguage];
  const BackIcon = ui.dir === 'rtl' ? ArrowRight : ArrowLeft;

  const handleLanguageSelect = (nextLanguage: CvLanguage) => {
    setActiveLanguage(nextLanguage);
    onLanguageChange?.(nextLanguage);
  };

  const update = <K extends keyof CvData>(field: K, value: CvData[K]) => {
    setCv((current) => ({ ...current, [field]: value }));
    setSendState('idle');
    setSendError(null);
  };

  const handlePhotoChange = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setPhotoError(ui.photoTypeError);
      return;
    }
    setPhotoError(null);
    try {
      const dataUrl = await resizePhotoFile(file);
      update('photoDataUrl', dataUrl);
    } catch {
      setPhotoError(ui.photoLoadError);
    }
  };

  const saveDraft = () => {
    try {
      localStorage.setItem(storageKey, JSON.stringify(cv));
      const now = new Date();
      setSavedAt(now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));
    } catch {
      setSavedAt(null);
    }
  };

  const handlePrint = async () => {
    try {
      const { pdf, filename } = await generateCvPdf(cv);
      pdf.save(filename);
    } catch {
      window.print();
    }
  };

  const handleSend = async () => {
    const trimmedName = cv.fullName.trim();
    const trimmedEmail = cv.email.trim();
    const trimmedPhone = cv.phone.trim();
    const hasValidEmail = trimmedEmail.length >= 5 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail);
    const hasValidPhone = trimmedPhone.replace(/\D/g, '').length >= 6;

    if (!trimmedName) {
      setSendError(ui.reviewErrorName);
      setSendState('error');
      return;
    }

    if (trimmedEmail && !hasValidEmail && !hasValidPhone) {
      setSendError(ui.reviewErrorInvalidContact);
      setSendState('error');
      return;
    }

    if (!hasValidEmail && !hasValidPhone) {
      setSendError(ui.reviewErrorMissingContact);
      setSendState('error');
      return;
    }

    setSendError(null);
    setSendState('sending');

    try {
      const { pdf, filename } = await generateCvPdf(cv);
      const pdfBase64 = arrayBufferToBase64(pdf.output('arraybuffer'));

      let dbError: unknown = null;
      try {
        const insertRes = await supabase.from('cv_submissions').insert({
          full_name: trimmedName,
          email: hasValidEmail ? trimmedEmail : null,
          phone: trimmedPhone || null,
          cv_data: cv,
        });
        dbError = insertRes.error;
      } catch (err) {
        dbError = err;
      }

      const languageLevels = cv.languages
        .filter((entry) => entry.name.trim())
        .map((entry) => `${entry.name.trim()}: ${entry.level}`)
        .join(', ');

      const academyTaglineByLang: Record<CvLanguage, string> = {
        en: 'Online German Academy',
        fr: 'Académie d’allemand en ligne',
        de: 'Online-Deutschakademie',
        ar: 'أكاديمية تعليم اللغة الألمانية عن بعد',
      };

      const emailPayload = JSON.stringify({
        name: trimmedName,
        email: hasValidEmail ? trimmedEmail : null,
        phone: trimmedPhone || null,
        language: `CV Builder · ${LANGUAGE_NAMES[activeLanguage]}`,
        academyTagline: academyTaglineByLang[activeLanguage],
        packageName: cv.jobTitle.trim() || 'German CV Review',
        currentLevel: languageLevels || null,
        heading: 'New CV Review Request',
        subject: `New CV review request from ${trimmedName}${cv.jobTitle.trim() ? ` — ${cv.jobTitle.trim()}` : ''}`,
        message: formatCvForEmail(cv),
        submittedAt: new Date().toISOString(),
        attachments: [{ filename, content: pdfBase64 }],
      });

      const localRes = await fetch('/api/send-booking-email', {
        method: 'POST',
        cache: 'no-store',
        headers: {
          'Content-Type': 'application/json',
        },
        body: emailPayload,
      }).catch(() => null);

      const localIsJson = localRes?.headers.get('content-type')?.includes('application/json') ?? false;
      const localBody = localIsJson ? (await localRes!.json().catch(() => null)) as { success?: boolean } | null : null;
      let emailDelivered = Boolean(localRes?.ok && localBody?.success);

      const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
      const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;
      let edgeAttempted = false;
      if (!emailDelivered && supabaseUrl && supabaseAnonKey) {
        edgeAttempted = true;
        const edgeRes = await fetch(`${supabaseUrl}/functions/v1/send-booking-email`, {
          method: 'POST',
          cache: 'no-store',
          headers: {
            'Content-Type': 'application/json',
            apikey: supabaseAnonKey,
            Authorization: `Bearer ${supabaseAnonKey}`,
          },
          body: emailPayload,
        }).catch(() => null);
        const edgeBody = edgeRes ? (await edgeRes.json().catch(() => null)) as { success?: boolean } | null : null;
        emailDelivered = Boolean(edgeRes?.ok && (edgeBody?.success ?? true));
      }

      const emailEndpointResponded = localIsJson || edgeAttempted;
      const failedInProduction = import.meta.env.PROD && !emailDelivered;
      if ((emailEndpointResponded && !emailDelivered) || failedInProduction || (dbError && !emailDelivered)) {
        setSendError(ui.reviewErrorSend);
        setSendState('error');
        return;
      }

      setSendState('sent');
    } catch {
      setSendError(ui.reviewErrorRetry);
      setSendState('error');
    }
  };

  const addEducation = () => update('education', [...cv.education, { id: uid(), school: '', degree: '', period: '', details: '' }]);
  const addExperience = () => update('experience', [...cv.experience, { id: uid(), role: '', employer: '', period: '', details: '' }]);
  const addLanguage = () => update('languages', [...cv.languages, { id: uid(), name: '', level: 'B1', certificate: '' }]);

  const filledEducation = cv.education.filter((e) => e.degree.trim() || e.school.trim() || e.period.trim() || e.details.trim());
  const filledExperience = cv.experience.filter((e) => e.role.trim() || e.employer.trim() || e.period.trim() || e.details.trim());
  const filledLanguages = cv.languages.filter((e) => e.name.trim());
  const computerSkillsItems = splitList(cv.skills);
  const otherItems = splitList(cv.certificates);
  const hasComputerSkills = computerSkillsItems.length > 0;
  const hasOtherSkills = otherItems.length > 0;
  const hasAnySkillsRow = filledLanguages.length > 0 || hasComputerSkills || hasOtherSkills;
  const anyUserInput = hasAnyUserInput(cv);

  const birthCombined = [formatDate(cv.birthDate), cv.birthPlace.trim()].filter(Boolean).join(', ');
  const todayDe = new Date().toLocaleDateString('de-DE', { day: '2-digit', month: '2-digit', year: 'numeric' });

  const fieldClass = 'min-h-[48px] w-full rounded-xl border border-[#dce3e8] bg-[#fbfcfd] px-4 text-sm outline-none transition placeholder:text-slate-400 focus:border-[#14b8a6]';
  const labelClass = 'mb-1.5 block text-xs font-extrabold tracking-wide text-slate-500';
  const addButtonClass = 'inline-flex items-center gap-1.5 rounded-full bg-[#edf8f8] px-3.5 py-2 text-xs font-extrabold text-[#0d8e83] transition hover:bg-[#14b8a6] hover:text-white whitespace-nowrap shrink-0';

  const templateSectionHeading = 'text-[13.5px] font-bold text-[#111111]';
  const templateRule = 'mt-1 h-[1px] w-full bg-[#111111]';

  return (
    <div dir={ui.dir} className="relative min-h-screen overflow-hidden bg-[#f7fbfc] text-[#0b2d5b] print:overflow-visible print:bg-white">
      <div className="theme-skyline-mask pointer-events-none fixed inset-x-0 bottom-0 z-0 h-[360px] overflow-hidden sm:h-[450px] lg:h-[520px] print:hidden" aria-hidden="true">
        <img
          src={germanySkyline}
          alt=""
          className={`h-full w-full object-cover object-bottom opacity-[0.28] saturate-[0.95] ${ui.dir === 'rtl' ? 'scale-x-[-1]' : ''}`}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-transparent via-[#f7fbfc]/15 to-[#f7fbfc]/90" />
      </div>
      <header className="sticky top-0 z-30 border-b border-[#dcebef] bg-white/95 backdrop-blur print:hidden">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-5 py-3.5 lg:px-8">
          <button type="button" onClick={onExit} className="flex items-center gap-3 text-start">
            <img src="/assets/aistudio/lingoin_logo_3d_e8849b28.png" alt="Lingoin" className="h-11 w-auto object-contain sm:h-12 lg:h-[3.25rem] transition-transform duration-200 hover:scale-[1.02] filter drop-shadow-[0_1px_2px_rgba(11,45,91,0.06)]" />
            <span className="hidden leading-none sm:inline-block">
              <small className="text-[10px] font-bold tracking-[.16em] text-[#0d8e83]">{ui.headerTag}</small>
            </span>
          </button>
          <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
            <div className="language-switcher" aria-label="Choose language">
              {(Object.keys(LANGUAGE_LABELS) as CvLanguage[]).map((item) => (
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
            <button type="button" onClick={saveDraft} className="inline-flex items-center gap-2 rounded-full border border-[#0b2d5b]/15 px-4 py-2 text-xs font-bold text-[#0b2d5b] transition hover:border-[#14b8a6] hover:text-[#14b8a6] sm:text-sm whitespace-nowrap shrink-0">
              <Save size={15} /> {ui.saveBtn}
            </button>
            <button type="button" onClick={handlePrint} className="btn-shine relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-[#0b2d5b] px-4 py-2 text-xs font-extrabold text-white transition hover:bg-[#08254b] sm:px-5 sm:py-2.5 sm:text-sm whitespace-nowrap shrink-0">
              <Download size={15} /> {ui.downloadBtn}
            </button>
            <button
              type="button"
              onClick={onExit}
              className="inline-flex items-center gap-1.5 text-sm font-bold text-slate-500 transition hover:text-[#0b2d5b] whitespace-nowrap shrink-0"
            >
              <BackIcon size={16} />
              <span>{ui.backToSite}</span>
            </button>
          </div>
        </div>
      </header>

      <main className="relative z-10 mx-auto max-w-7xl px-5 py-10 lg:px-8 print:max-w-none print:p-0">
        <div className="print:hidden">
          <span className="section-kicker">{ui.kicker}</span>
          <h1 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">
            {ui.heroTitleBefore} <span className="text-[#14b8a6]">{ui.heroTitleAccent}</span>
            {ui.heroTitleAfter ? ` ${ui.heroTitleAfter}` : ''}
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-500">
            {ui.heroSubtitle}
          </p>
          {savedAt && (
            <p className="mt-2 text-xs font-semibold text-[#0d8e83]">
              {ui.draftSavedAt} {savedAt}
            </p>
          )}
        </div>

        <div className="mt-8 grid items-start gap-8 lg:grid-cols-2 print:mt-0 print:block">
          {/* Edit pane */}
          <div className="space-y-6 print:hidden">
            <section className="rounded-[1.75rem] border border-[#dcebef] bg-white p-6 shadow-sm">
              <h2 className="flex items-center gap-2 text-lg font-extrabold"><User size={20} className="text-[#14b8a6]" /> {ui.personalSection}</h2>
              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <label className="block sm:col-span-2"><span className={labelClass}>{ui.nameLabel}</span><input value={cv.fullName} onChange={(e) => update('fullName', e.target.value)} className={fieldClass} placeholder={ui.namePlaceholder} /></label>
                <label className="block sm:col-span-2"><span className={labelClass}>{ui.addressLabel}</span><input value={cv.address} onChange={(e) => update('address', e.target.value)} className={fieldClass} placeholder={ui.addressPlaceholder} /></label>
                <label className="block"><span className={labelClass}>{ui.phoneLabel}</span><input type="tel" dir="ltr" value={cv.phone} onChange={(e) => update('phone', e.target.value)} className={fieldClass} placeholder={ui.phonePlaceholder} /></label>
                <label className="block"><span className={labelClass}>{ui.emailLabel}</span><input type="email" dir="ltr" value={cv.email} onChange={(e) => update('email', e.target.value)} className={fieldClass} placeholder={ui.emailPlaceholder} /></label>
                <label className="block"><span className={labelClass}>{ui.birthDateLabel}</span><input type="date" value={cv.birthDate} onChange={(e) => update('birthDate', e.target.value)} className={fieldClass} /></label>
                <label className="block"><span className={labelClass}>{ui.birthPlaceLabel}</span><input value={cv.birthPlace} onChange={(e) => update('birthPlace', e.target.value)} className={fieldClass} placeholder={ui.birthPlacePlaceholder} /></label>
                <label className="block"><span className={labelClass}>{ui.targetRoleLabel}</span><input value={cv.jobTitle} onChange={(e) => update('jobTitle', e.target.value)} className={fieldClass} placeholder={ui.targetRolePlaceholder} /></label>
                <label className="block"><span className={labelClass}>{ui.cityLabel}</span><input value={cv.city} onChange={(e) => update('city', e.target.value)} className={fieldClass} placeholder={ui.cityPlaceholder} /></label>

                <div className="sm:col-span-2 pt-1">
                  <span className={labelClass}>{ui.photoLabel}</span>
                  <div className="flex flex-wrap items-center gap-3">
                    <input
                      ref={photoInputRef}
                      type="file"
                      accept="image/*"
                      onChange={handlePhotoChange}
                      className="sr-only"
                    />
                    <button
                      type="button"
                      onClick={() => photoInputRef.current?.click()}
                      className="inline-flex min-h-[42px] items-center gap-2 rounded-xl border border-[#dce3e8] bg-[#fbfcfd] px-4 py-2 text-xs font-extrabold text-[#0b2d5b] transition hover:border-[#14b8a6] hover:text-[#0d8e83]"
                    >
                      <Camera size={15} className="text-[#14b8a6]" />
                      <span>{cv.photoDataUrl ? ui.changePhoto : ui.uploadPhoto}</span>
                    </button>
                    {cv.photoDataUrl && (
                      <button
                        type="button"
                        onClick={() => update('photoDataUrl', '')}
                        className="inline-flex min-h-[42px] items-center gap-1.5 rounded-xl border border-red-200 bg-red-50/60 px-3.5 py-2 text-xs font-bold text-red-600 transition hover:bg-red-100"
                      >
                        <X size={14} />
                        <span>{ui.removePhoto}</span>
                      </button>
                    )}
                    <span className="text-xs text-slate-400">{ui.photoHint}</span>
                  </div>
                  {photoError && <p className="mt-1.5 text-xs font-semibold text-red-600">{photoError}</p>}
                </div>
              </div>
            </section>

            <section className="rounded-[1.75rem] border border-[#dcebef] bg-white p-6 shadow-sm">
              <div className="flex items-center justify-between gap-3">
                <h2 className="flex items-center gap-2 text-lg font-extrabold"><GraduationCap size={20} className="text-[#14b8a6]" /> {ui.educationSection}</h2>
                <button type="button" onClick={addEducation} className={addButtonClass}><Plus size={14} /> {ui.addBtn}</button>
              </div>
              <div className="mt-5 space-y-4">
                {cv.education.length === 0 && <p className="text-sm text-slate-400">{ui.educationHint}</p>}
                {cv.education.map((entry, index) => (
                  <div key={entry.id} className="rounded-2xl bg-[#f7fbfc] p-4">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-extrabold text-slate-400">#{index + 1}</span>
                      <button type="button" onClick={() => update('education', cv.education.filter((item) => item.id !== entry.id))} className="rounded-lg p-1.5 text-slate-400 transition hover:bg-red-50 hover:text-red-500" aria-label={ui.removeEducationAria}><Trash2 size={15} /></button>
                    </div>
                    <div className="mt-2 grid gap-3 sm:grid-cols-2">
                      <input value={entry.period} onChange={(e) => update('education', cv.education.map((item) => item.id === entry.id ? { ...item, period: e.target.value } : item))} className={fieldClass} placeholder={ui.eduPeriodPlaceholder} dir="ltr" />
                      <input value={entry.degree} onChange={(e) => update('education', cv.education.map((item) => item.id === entry.id ? { ...item, degree: e.target.value } : item))} className={fieldClass} placeholder={ui.eduDegreePlaceholder} />
                      <input value={entry.school} onChange={(e) => update('education', cv.education.map((item) => item.id === entry.id ? { ...item, school: e.target.value } : item))} className={fieldClass} placeholder={ui.eduSchoolPlaceholder} />
                      <input value={entry.details} onChange={(e) => update('education', cv.education.map((item) => item.id === entry.id ? { ...item, details: e.target.value } : item))} className={fieldClass} placeholder={ui.eduDetailsPlaceholder} />
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <section className="rounded-[1.75rem] border border-[#dcebef] bg-white p-6 shadow-sm">
              <div className="flex items-center justify-between gap-3">
                <h2 className="flex items-center gap-2 text-lg font-extrabold"><BriefcaseBusiness size={20} className="text-[#14b8a6]" /> {ui.experienceSection}</h2>
                <button type="button" onClick={addExperience} className={addButtonClass}><Plus size={14} /> {ui.addBtn}</button>
              </div>
              <div className="mt-5 space-y-4">
                {cv.experience.length === 0 && <p className="text-sm text-slate-400">{ui.experienceHint}</p>}
                {cv.experience.map((entry, index) => (
                  <div key={entry.id} className="rounded-2xl bg-[#f7fbfc] p-4">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-extrabold text-slate-400">#{index + 1}</span>
                      <button type="button" onClick={() => update('experience', cv.experience.filter((item) => item.id !== entry.id))} className="rounded-lg p-1.5 text-slate-400 transition hover:bg-red-50 hover:text-red-500" aria-label={ui.removeExperienceAria}><Trash2 size={15} /></button>
                    </div>
                    <div className="mt-2 grid gap-3 sm:grid-cols-2">
                      <input value={entry.period} onChange={(e) => update('experience', cv.experience.map((item) => item.id === entry.id ? { ...item, period: e.target.value } : item))} className={fieldClass} placeholder={ui.expPeriodPlaceholder} dir="ltr" />
                      <input value={entry.role} onChange={(e) => update('experience', cv.experience.map((item) => item.id === entry.id ? { ...item, role: e.target.value } : item))} className={fieldClass} placeholder={ui.expRolePlaceholder} />
                      <input value={entry.employer} onChange={(e) => update('experience', cv.experience.map((item) => item.id === entry.id ? { ...item, employer: e.target.value } : item))} className={fieldClass} placeholder={ui.expEmployerPlaceholder} />
                      <input value={entry.details} onChange={(e) => update('experience', cv.experience.map((item) => item.id === entry.id ? { ...item, details: e.target.value } : item))} className={fieldClass} placeholder={ui.expDetailsPlaceholder} />
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <section className="rounded-[1.75rem] border border-[#dcebef] bg-white p-6 shadow-sm">
              <div className="flex items-center justify-between gap-3">
                <h2 className="flex items-center gap-2 text-lg font-extrabold"><Languages size={20} className="text-[#14b8a6]" /> {ui.languagesSection}</h2>
                <button type="button" onClick={addLanguage} className={addButtonClass}><Plus size={14} /> {ui.addBtn}</button>
              </div>
              <div className="mt-5 space-y-3">
                {cv.languages.length === 0 && <p className="text-sm text-slate-400">{ui.languagesHint}</p>}
                {cv.languages.map((entry) => (
                  <div key={entry.id} className="grid gap-3 sm:grid-cols-[1fr_140px_1fr_auto]">
                    <input value={entry.name} onChange={(e) => update('languages', cv.languages.map((item) => item.id === entry.id ? { ...item, name: e.target.value } : item))} className={fieldClass} placeholder={ui.languagePlaceholder} />
                    <select value={entry.level} onChange={(e) => update('languages', cv.languages.map((item) => item.id === entry.id ? { ...item, level: e.target.value } : item))} className={fieldClass}>
                      {levelOptions.map((level) => <option key={level} value={level}>{level}</option>)}
                    </select>
                    <input value={entry.certificate} onChange={(e) => update('languages', cv.languages.map((item) => item.id === entry.id ? { ...item, certificate: e.target.value } : item))} className={fieldClass} placeholder={ui.languageCertPlaceholder} />
                    <button type="button" onClick={() => update('languages', cv.languages.filter((item) => item.id !== entry.id))} className="rounded-lg p-3 text-slate-400 transition hover:bg-red-50 hover:text-red-500" aria-label={ui.removeLanguageAria}><Trash2 size={15} /></button>
                  </div>
                ))}
              </div>
            </section>

            <section className="rounded-[1.75rem] border border-[#dcebef] bg-white p-6 shadow-sm">
              <h2 className="flex items-center gap-2 text-lg font-extrabold"><Star size={20} className="text-[#14b8a6]" /> {ui.skillsSection}</h2>
              <div className="mt-5 space-y-4">
                <label className="block">
                  <span className={labelClass}>{ui.computerSkillsLabel}</span>
                  <textarea value={cv.skills} onChange={(e) => update('skills', e.target.value)} rows={2} className="w-full resize-y rounded-xl border border-[#dce3e8] bg-[#fbfcfd] px-4 py-3 text-sm outline-none transition placeholder:text-slate-400 focus:border-[#14b8a6]" placeholder={ui.computerSkillsPlaceholder} />
                </label>
                <label className="block">
                  <span className={labelClass}>{ui.otherSkillsLabel}</span>
                  <textarea value={cv.certificates} onChange={(e) => update('certificates', e.target.value)} rows={2} className="w-full resize-y rounded-xl border border-[#dce3e8] bg-[#fbfcfd] px-4 py-3 text-sm outline-none transition placeholder:text-slate-400 focus:border-[#14b8a6]" placeholder={ui.otherSkillsPlaceholder} />
                </label>
              </div>
            </section>

            <section className="rounded-[1.75rem] border border-[#dcebef] bg-white p-6 shadow-sm">
              <h2 className="flex items-center gap-2 text-lg font-extrabold"><Heart size={20} className="text-[#14b8a6]" /> {ui.hobbiesSection}</h2>
              <div className="mt-5">
                <label className="block">
                  <span className={labelClass}>{ui.hobbiesLabel}</span>
                  <input value={cv.hobbies} onChange={(e) => update('hobbies', e.target.value)} className={fieldClass} placeholder={ui.hobbiesPlaceholder} />
                </label>
              </div>
            </section>

            <section className="rounded-[1.75rem] bg-[#0b2d5b] p-6 text-white">
              <h2 className="flex items-center gap-2 text-lg font-extrabold"><BadgeCheck size={20} className="text-[#8ff4e8]" /> {ui.reviewTitle}</h2>
              <p className="mt-2 text-sm leading-7 text-blue-100">{ui.reviewBody}</p>
              <button type="button" onClick={handleSend} disabled={sendState === 'sending' || sendState === 'sent'} className="btn-shine relative mt-5 min-h-[52px] w-full overflow-hidden rounded-full bg-[#f59e0b] px-6 font-extrabold text-[#0b2d5b] transition hover:-translate-y-0.5 hover:bg-[#ffb41d] disabled:cursor-not-allowed disabled:opacity-70">
                {sendState === 'sending' ? ui.reviewSendingBtn : sendState === 'sent' ? ui.reviewSentBtn : ui.reviewSendBtn}
              </button>
              {sendState === 'sent' && <p className="mt-3 text-center text-xs font-semibold text-[#8ff4e8]">{ui.reviewSentNote}</p>}
              {sendState === 'error' && <p className="mt-3 text-center text-xs font-semibold text-amber-300">{sendError || ui.reviewErrorRetry}</p>}
            </section>
          </div>

          {/* Preview pane — always LTR German Lebenslauf format */}
          <div className="lg:sticky lg:top-24 print:static">
            <div className="mb-3 flex items-center justify-between text-xs font-extrabold uppercase tracking-wider text-slate-400 print:hidden">
              <span>{ui.livePreview}</span>
              <span>{ui.previewFormat}</span>
            </div>
            <div id="cv-print-area" dir="ltr" className="mx-auto w-full max-w-[820px] overflow-hidden rounded-[1.25rem] border border-[#dcebef] bg-white text-left shadow-xl shadow-[#0b2d5b]/10 print:max-w-none print:rounded-none print:border-0 print:shadow-none">
              <div
                className="min-h-[1040px] bg-white px-7 py-10 text-[#111111] sm:px-14 sm:py-14 print:px-14 print:py-14"
                style={{ fontFamily: 'Arial, Helvetica, sans-serif' }}
              >
                {/* Title */}
                <h1 className="text-[28px] font-bold uppercase leading-none tracking-[0.01em] text-[#111111] sm:text-[31px]">
                  LEBENSLAUF
                </h1>

                {/* Persönliche Daten (left) + Foto (right) */}
                <div className="mt-6 flex items-start justify-between gap-7 sm:gap-10">
                  <div className="min-w-0 flex-1">
                    <h2 className={templateSectionHeading}>Persönliche Daten:</h2>
                    <div className={templateRule} />
                    <div className="mt-3 space-y-2.5 text-[13px] leading-[1.45]">
                      <p className={cv.fullName.trim() ? 'text-[#111111]' : 'text-[#737373]'}>
                        {cv.fullName.trim() || 'Name'}
                      </p>
                      <p className={cv.address.trim() ? 'text-[#111111]' : 'text-[#737373]'}>
                        {cv.address.trim() || 'Anschrift'}
                      </p>
                      <p className={cv.phone.trim() ? 'text-[#111111]' : 'text-[#737373]'} dir="ltr">
                        {cv.phone.trim() || 'Telefon'}
                      </p>
                      <p className={`${cv.email.trim() ? 'text-[#111111]' : 'text-[#737373]'} break-all`} dir="ltr">
                        {cv.email.trim() || 'E-Mail'}
                      </p>
                      <p className={birthCombined ? 'text-[#111111]' : 'text-[#737373]'}>
                        {birthCombined || 'Geburtsdatum, -ort'}
                      </p>
                    </div>
                  </div>

                  {/* Rounded Foto placeholder matching template */}
                  <div className="grid h-[132px] w-[106px] shrink-0 place-items-center overflow-hidden rounded-[16px] bg-[#ededed] sm:h-[148px] sm:w-[118px]">
                    {cv.photoDataUrl ? (
                      <img
                        src={cv.photoDataUrl}
                        alt={cv.fullName.trim() || 'Foto'}
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <span className="text-[12.5px] font-normal text-[#111111]">Foto</span>
                    )}
                  </div>
                </div>

                {/* Bildungsweg */}
                <section
                  data-cv-empty-section={anyUserInput && filledEducation.length === 0 ? 'true' : undefined}
                  className={`mt-7 ${anyUserInput && filledEducation.length === 0 ? 'print:hidden' : ''}`}
                >
                  <h2 className={templateSectionHeading}>Bildungsweg:</h2>
                  <div className={templateRule} />
                  <table className="mt-3 w-full border-collapse text-[13px] leading-[1.45]">
                    <tbody>
                      {filledEducation.length > 0 ? (
                        filledEducation.map((entry) => {
                          const titleParts = [entry.degree.trim(), entry.school.trim()].filter(Boolean).join(' · ');
                          return (
                            <tr key={entry.id} className="align-top">
                              <td className="w-32 py-1.5 pe-4 tabular-nums text-[#111111] sm:w-44" dir="ltr">
                                {entry.period.trim() || 'MM/JJJJ'}
                              </td>
                              <td className="py-1.5 text-[#111111]">
                                <div>{titleParts || '—'}</div>
                                {entry.details.trim() && (
                                  <div className="text-[#333333]">{entry.details.trim()}</div>
                                )}
                              </td>
                            </tr>
                          );
                        })
                      ) : (
                        <>
                          <tr data-cv-placeholder="true" className="align-top text-[#737373]">
                            <td className="w-32 py-1.5 pe-4 tabular-nums sm:w-44" dir="ltr">MM/JJJJ</td>
                            <td className="py-1.5">voraussichtlich: Realschulabschluss mit gutem Erfolg</td>
                          </tr>
                          <tr data-cv-placeholder="true" className="align-top text-[#737373]">
                            <td className="w-32 py-1.5 pe-4 tabular-nums sm:w-44" dir="ltr">MM/JJJJ – MM/JJJJ</td>
                            <td className="py-1.5">Besuch der Realschule</td>
                          </tr>
                          <tr data-cv-placeholder="true" className="align-top text-[#737373]">
                            <td className="w-32 py-1.5 pe-4 tabular-nums sm:w-44" dir="ltr">MM/JJJJ – MM/JJJJ</td>
                            <td className="py-1.5">Besuch der Grundschule</td>
                          </tr>
                        </>
                      )}
                    </tbody>
                  </table>
                </section>

                {/* Praxiserfahrung */}
                <section
                  data-cv-empty-section={anyUserInput && filledExperience.length === 0 ? 'true' : undefined}
                  className={`mt-7 ${anyUserInput && filledExperience.length === 0 ? 'print:hidden' : ''}`}
                >
                  <h2 className={templateSectionHeading}>Praxiserfahrung:</h2>
                  <div className={templateRule} />
                  <table className="mt-3 w-full border-collapse text-[13px] leading-[1.45]">
                    <tbody>
                      {filledExperience.length > 0 ? (
                        filledExperience.map((entry) => {
                          const roleLine =
                            entry.role.trim() && entry.employer.trim()
                              ? `${entry.role.trim()} bei ${entry.employer.trim()}`
                              : entry.role.trim() || entry.employer.trim() || '—';
                          return (
                            <tr key={entry.id} className="align-top">
                              <td className="w-32 py-1.5 pe-4 tabular-nums text-[#111111] sm:w-44" dir="ltr">
                                {entry.period.trim() || 'MM/JJJJ'}
                              </td>
                              <td className="py-1.5 text-[#111111]">
                                <div>{roleLine}</div>
                                {entry.details.trim() && (
                                  <div className="mt-0.5 text-[#111111]">Aufgaben: {entry.details.trim()}</div>
                                )}
                              </td>
                            </tr>
                          );
                        })
                      ) : (
                        <>
                          <tr data-cv-placeholder="true" className="align-top text-[#737373]">
                            <td className="w-32 py-1.5 pe-4 tabular-nums sm:w-44" dir="ltr">MM/JJJJ – MM/JJJJ</td>
                            <td className="py-1.5">
                              <div>Praktikum bei …</div>
                              <div className="mt-0.5">Aufgaben:</div>
                            </td>
                          </tr>
                          <tr data-cv-placeholder="true" className="align-top text-[#737373]">
                            <td className="w-32 py-1.5 pe-4 tabular-nums sm:w-44" dir="ltr">MM/JJJJ</td>
                            <td className="py-1.5">Schulpraktikum …</td>
                          </tr>
                        </>
                      )}
                    </tbody>
                  </table>
                </section>

                {/* Kenntnisse & Fähigkeiten */}
                <section
                  data-cv-empty-section={anyUserInput && !hasAnySkillsRow ? 'true' : undefined}
                  className={`mt-7 ${anyUserInput && !hasAnySkillsRow ? 'print:hidden' : ''}`}
                >
                  <h2 className={templateSectionHeading}>Kenntnisse &amp; Fähigkeiten:</h2>
                  <div className={templateRule} />
                  <table className="mt-3 w-full border-collapse text-[13px] leading-[1.45]">
                    <tbody>
                      {(filledLanguages.length > 0 || !anyUserInput) && (
                        <tr
                          data-cv-placeholder={filledLanguages.length === 0 ? 'true' : undefined}
                          className={`align-top ${filledLanguages.length > 0 ? 'text-[#111111]' : 'text-[#737373]'}`}
                        >
                          <td className="w-32 py-1.5 pe-4 sm:w-44">Sprachkenntnisse</td>
                          <td className="py-1.5">
                            {filledLanguages.length > 0 ? (
                              <div className="space-y-0.5">
                                {filledLanguages.map((entry) => {
                                  const detail = [entry.level, entry.certificate.trim()].filter(Boolean).join(', ');
                                  return (
                                    <div key={entry.id}>
                                      {entry.name.trim()} ({detail})
                                    </div>
                                  );
                                })}
                              </div>
                            ) : (
                              <div className="space-y-0.5">
                                <div>Deutsch und Russisch (Muttersprache)</div>
                                <div>Englisch (verhandlungssicher)</div>
                                <div>Französisch und Spanisch (Grundlagen)</div>
                              </div>
                            )}
                          </td>
                        </tr>
                      )}

                      {(hasComputerSkills || !anyUserInput) && (
                        <tr
                          data-cv-placeholder={!hasComputerSkills ? 'true' : undefined}
                          className={`align-top ${hasComputerSkills ? 'text-[#111111]' : 'text-[#737373]'}`}
                        >
                          <td className="w-32 py-1.5 pe-4 sm:w-44">Computerkenntnisse</td>
                          <td className="py-1.5">
                            {hasComputerSkills
                              ? cv.skills.trim()
                              : 'Microsoft Office (gute Kenntnisse in Word, Excel, Power Point)'}
                          </td>
                        </tr>
                      )}

                      {(hasOtherSkills || !anyUserInput) && (
                        <tr
                          data-cv-placeholder={!hasOtherSkills ? 'true' : undefined}
                          className={`align-top ${hasOtherSkills ? 'text-[#111111]' : 'text-[#737373]'}`}
                        >
                          <td className="w-32 py-1.5 pe-4 sm:w-44">Sonstiges</td>
                          <td className="py-1.5">
                            {hasOtherSkills ? cv.certificates.trim() : 'Führerschein der Klasse A1'}
                          </td>
                        </tr>
                      )}

                      {anyUserInput && !hasAnySkillsRow && (
                        <tr data-cv-placeholder="true" className="align-top text-[#737373]">
                          <td className="w-32 py-1.5 pe-4 sm:w-44">Sprachkenntnisse</td>
                          <td className="py-1.5">Noch keine Angaben</td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </section>

                {/* Hobbys & Interessen */}
                <section
                  data-cv-empty-section={anyUserInput && !cv.hobbies.trim() ? 'true' : undefined}
                  className={`mt-7 ${anyUserInput && !cv.hobbies.trim() ? 'print:hidden' : ''}`}
                >
                  <h2 className={templateSectionHeading}>Hobbys &amp; Interessen:</h2>
                  <div className={templateRule} />
                  <p
                    data-cv-placeholder={!cv.hobbies.trim() ? 'true' : undefined}
                    className={`mt-3 text-[13px] leading-[1.45] ${cv.hobbies.trim() ? 'text-[#111111]' : 'text-[#737373]'}`}
                  >
                    {cv.hobbies.trim() || 'Hobbys Lesen, Filme, Reisen'}
                  </p>
                </section>

                {/* Footer: Ort, aktuelles Datum | Unterschrift */}
                <div className="mt-14 flex items-baseline text-[13px] leading-[1.45] text-[#111111]">
                  <div className={`w-32 shrink-0 pe-4 sm:w-44 ${cv.city.trim() ? 'text-[#111111]' : 'text-[#737373]'}`}>
                    {cv.city.trim() ? `${cv.city.trim()}, ${todayDe}` : 'Ort, aktuelles Datum'}
                  </div>
                  <div className="text-[#111111]">Unterschrift</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
