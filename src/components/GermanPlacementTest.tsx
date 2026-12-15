import { useEffect, useMemo, useState, type FormEvent } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Clock3,
  Copy,
  GraduationCap,
  Loader2,
  Lock,
  Mail,
  MessageCircle,
  Phone,
  RotateCcw,
  Send,
  Target,
  XCircle,
} from 'lucide-react';
import { supabase } from '@/lib/supabase';
import germanySkyline from '@/assets/images/germany_skyline_hero_1796409944653.jpg';

type Language = 'en' | 'fr' | 'de' | 'ar';
type CefrLevel = 'A1' | 'A2' | 'B1' | 'B2' | 'C1';

type Question = {
  id: number;
  level: CefrLevel;
  prompt: string;
  options: [string, string, string, string];
  answer: 0 | 1 | 2 | 3;
  explanation: Record<Language, string>;
};

type GermanPlacementTestProps = {
  onExit: () => void;
  onBookCourse?: () => void;
  language?: Language;
  onLanguageChange?: (language: Language) => void;
};

const LEVELS: CefrLevel[] = ['A1', 'A2', 'B1', 'B2', 'C1'];
const LANGUAGE_LABELS: Record<Language, string> = { en: 'EN', fr: 'FR', de: 'DE', ar: 'عربي' };
const LANGUAGE_NAMES: Record<Language, string> = {
  en: 'English',
  fr: 'Français',
  de: 'Deutsch',
  ar: 'العربية',
};

const QUESTIONS: Question[] = [
  // A1 – Beginner (1–7)
  {
    id: 1,
    level: 'A1',
    prompt: 'Ich ____ aus Marokko und wohne jetzt in Berlin.',
    options: ['ist', 'bin', 'sind', 'habe'],
    answer: 1,
    explanation: {
      en: 'With "ich", the conjugated form of "sein" is always "bin" (Ich bin aus Marokko).',
      fr: 'Avec « ich », le verbe « sein » se conjugue toujours « bin » (Ich bin aus Marokko).',
      de: 'Bei „ich“ lautet die konjugierte Form von „sein“ immer „bin“ (Ich bin aus Marokko).',
      ar: 'مع الضمير «ich» يُصرف الفعل «sein» دائماً إلى «bin».',
    },
  },
  {
    id: 2,
    level: 'A1',
    prompt: 'Am Morgen trinke ich gern einen ____.',
    options: ['Tisch', 'Apfel', 'Stuhl', 'Kaffee'],
    answer: 3,
    explanation: {
      en: '"Kaffee" is a drink and fits "trinke" as well as the masculine accusative article "einen".',
      fr: '« Kaffee » est une boisson qui correspond à « trinke » et à l’article masculin à l’accusatif « einen ».',
      de: '„Kaffee“ ist ein Getränk und passt zu „trinke“ sowie dem maskulinen Akkusativartikel „einen“.',
      ar: 'كلمة «Kaffee» (قهوة) هي المشروب الوحيد وتناسب الفعل «trinke» وأداة المذكر في النصب «einen».',
    },
  },
  {
    id: 3,
    level: 'A1',
    prompt: 'Wo ist dein Buch? – Es liegt ____ dem Tisch.',
    options: ['auf', 'zu', 'von', 'in'],
    answer: 0,
    explanation: {
      en: 'On a horizontal surface, German uses the preposition "auf" + dative ("auf dem Tisch").',
      fr: 'Sur une surface horizontale, on utilise la préposition « auf » + datif (« auf dem Tisch »).',
      de: 'Auf einer waagerechten Oberfläche verwendet man die Wechselpräposition „auf“ + Dativ („auf dem Tisch“).',
      ar: 'للدلالة على وجود الشيء فوق سطح مستوٍ نستخدم «auf» مع حالة الجر («auf dem Tisch»).',
    },
  },
  {
    id: 4,
    level: 'A1',
    prompt: 'Wir ____ am Montag einen Deutschkurs.',
    options: ['habt', 'hat', 'haben', 'bin'],
    answer: 2,
    explanation: {
      en: 'The 1st person plural ("wir") requires the verb form "haben".',
      fr: 'La 1re personne du pluriel (« wir ») demande la forme verbale « haben ».',
      de: 'Die 1. Person Plural („wir“) verlangt die Verbform „haben“.',
      ar: 'الضمير الجمع «wir» يأخذ صيغة الفعل «haben».',
    },
  },
  {
    id: 5,
    level: 'A1',
    prompt: 'Das Wetter ist heute sehr schön, die Sonne ____.',
    options: ['fährt', 'schläft', 'scheint', 'regnet'],
    answer: 2,
    explanation: {
      en: 'In nice weather, German says "Die Sonne scheint" (the sun is shining).',
      fr: 'Quand il fait beau, on dit en allemand « Die Sonne scheint » (le soleil brille).',
      de: 'Bei schönem Wetter sagt man im Deutschen: „Die Sonne scheint.“',
      ar: 'في الطقس الجميل نقول بالألمانية «Die Sonne scheint» (الشمس تشرق).',
    },
  },
  {
    id: 6,
    level: 'A1',
    prompt: '____ du gut Englisch? – Ja, ein bisschen.',
    options: ['Sprechen', 'Sprichst', 'Sprecht', 'Spreche'],
    answer: 1,
    explanation: {
      en: 'With "du", "sprechen" undergoes a stem vowel change (e → i) and takes -st: "du sprichst".',
      fr: 'Avec « du », « sprechen » change de voyelle (e → i) et prend -st : « du sprichst ».',
      de: 'Bei „du“ hat das Verb „sprechen“ einen Vokalwechsel (e → i) und die Endung -st: „du sprichst“.',
      ar: 'مع الضمير «du» يتغير حرف العلة في الفعل «sprechen» من e إلى i وتُضاف -st: «du sprichst».',
    },
  },
  {
    id: 7,
    level: 'A1',
    prompt: 'Im Kühlschrank sind Milch, Eier und ____.',
    options: ['Fenster', 'Lampe', 'Schlüssel', 'Käse'],
    answer: 3,
    explanation: {
      en: '"Käse" (cheese) is the only food item belonging in a refrigerator.',
      fr: '« Käse » (fromage) est le seul aliment qui va au réfrigérateur.',
      de: '„Käse“ ist als einziges Wort ein Lebensmittel, das in den Kühlschrank gehört.',
      ar: '«Käse» (جبن) هي الكلمة الوحيدة التي تمثل طعاماً يوضع في الثلاجة.',
    },
  },

  // A2 – Elementary (8–14)
  {
    id: 8,
    level: 'A2',
    prompt: 'Gestern ____ wir den ganzen Tag für die Prüfung gelernt.',
    options: ['sind', 'haben', 'werden', 'hatten'],
    answer: 1,
    explanation: {
      en: 'The Perfekt of "lernen" is formed with the auxiliary "haben" ("wir haben gelernt").',
      fr: 'Le passé composé (Perfekt) de « lernen » se forme avec l’auxiliaire « haben » (« wir haben gelernt »).',
      de: 'Das Perfekt von „lernen“ bildet man mit dem Hilfsverb „haben“ („wir haben gelernt“).',
      ar: 'يتكون الماضي التام (Perfekt) للفعل «lernen» باستخدام الفعل المساعد «haben».',
    },
  },
  {
    id: 9,
    level: 'A2',
    prompt: 'Ich gehe oft zu Fuß zur Arbeit, weil es nicht weit ____.',
    options: ['bin', 'hat', 'ist', 'wird'],
    answer: 2,
    explanation: {
      en: 'The impersonal subject "es" takes the 3rd person singular of "sein": "ist".',
      fr: 'Le sujet impersonnel « es » se conjugue avec la 3e personne du singulier de « sein » : « ist ».',
      de: 'Zu dem unpersönlichen Subjekt „es“ gehört die 3. Person Singular von „sein“: „ist“.',
      ar: 'الفاعل غير الشخصي «es» يأخذ تصريف المفرد الغائب من الفعل «sein» وهو «ist».',
    },
  },
  {
    id: 10,
    level: 'A2',
    prompt: 'Wenn ich Zeit habe, ____ ich gern ein gutes Buch.',
    options: ['gelesen', 'las', 'lesen', 'lese'],
    answer: 3,
    explanation: {
      en: 'In the present-tense main clause with "ich", the finite verb sits right after the subordinate clause: "lese".',
      fr: 'Dans la proposition principale au présent avec « ich », le verbe conjugué se place juste après la subordonnée : « lese ».',
      de: 'Im Hauptsatz im Präsens mit „ich“ steht das konjugierte Verb an Position 2 (direkt nach dem Nebensatz): „lese“.',
      ar: 'في الجملة الرئيسية بالمضارع مع «ich» يأتي الفعل المصرف مباشرة بعد الجملة الثانوية: «lese».',
    },
  },
  {
    id: 11,
    level: 'A2',
    prompt: 'Er hat sich eine neue ____ gekauft, weil seine alte kaputtging.',
    options: ['Prüfung', 'Jacke', 'Lösung', 'Reise'],
    answer: 1,
    explanation: {
      en: 'A "Jacke" (jacket) is a concrete item that can wear out ("kaputtgehen") and be replaced.',
      fr: 'Une « Jacke » (veste) est un objet concret qui peut s’abîmer (« kaputtgehen ») et être racheté.',
      de: 'Eine „Jacke“ ist ein konkreter Gegenstand, der kaputtgehen und neu gekauft werden kann.',
      ar: '«Jacke» (سترة) هي الشيء المادي الوحيد الذي يمكن أن يتلف ويُشترى غيره.',
    },
  },
  {
    id: 12,
    level: 'A2',
    prompt: 'Kannst du mir bitte ____ helfen, meinen Ausweis zu suchen?',
    options: ['dabei', 'dich', 'dir', 'dein'],
    answer: 0,
    explanation: {
      en: '"Helfen bei etwas" uses the pronominal adverb "dabei" to introduce the infinitive clause.',
      fr: '« Helfen bei etwas » utilise l’adverbe pronominal « dabei » pour introduire la proposition infinitive.',
      de: '„Helfen bei etwas“ verlangt als Korrelat vor dem Infinitivsatz das Pronominaladverb „dabei“.',
      ar: 'التعبير «helfen bei» يتطلب كلمة الربط «dabei» قبل جملة المصدر.',
    },
  },
  {
    id: 13,
    level: 'A2',
    prompt: 'Der Zug kommt in fünf Minuten ____ Gleis 4 an.',
    options: ['mit', 'zu', 'auf', 'an'],
    answer: 3,
    explanation: {
      en: 'With trains and platforms, German uses "ankommen an" (an Gleis 4).',
      fr: 'Pour les trains et les quais, on emploie « ankommen an » (an Gleis 4).',
      de: 'Bei Zügen und Bahnsteigen steht im Deutschen „ankommen an“ (an Gleis 4).',
      ar: 'مع القطارات والأرصفة نستخدم حرف الجر «an» مع الفعل «ankommen».',
    },
  },
  {
    id: 14,
    level: 'A2',
    prompt: 'Sie hat heute Morgen ihren Termin ____, weil sie krank war.',
    options: ['eingekauft', 'eingeladen', 'abgesagt', 'aufgeräumt'],
    answer: 2,
    explanation: {
      en: 'When you are sick and cannot attend, you cancel an appointment: "einen Termin absagen" → "abgesagt".',
      fr: 'Quand on est malade et qu’on ne peut pas venir, on annule un rendez-vous : « absagen » → « abgesagt ».',
      de: 'Wenn man krank ist und nicht kommen kann, wird ein Termin „abgesagt“ (absagen).',
      ar: 'عند المرض وعدم القدرة على الحضور يتم إلغاء الموعد: «abgesagt».',
    },
  },

  // B1 – Intermediate (15–21)
  {
    id: 15,
    level: 'B1',
    prompt: 'Der Kollege, ____ ich gestern geholfen habe, kommt aus Spanien.',
    options: ['den', 'dessen', 'dem', 'der'],
    answer: 2,
    explanation: {
      en: 'The verb "helfen" governs the dative case; masculine singular dative relative pronoun is "dem".',
      fr: 'Le verbe « helfen » régit le datif ; le pronom relatif masculin singulier au datif est « dem ».',
      de: 'Das Verb „helfen“ regiert den Dativ; das Relativpronomen für maskulin Dativ Singular ist „dem“.',
      ar: 'الفعل «helfen» يأخذ حالة المجرور (Dativ)، وضميـر الوصل المذكر في هذه الحالة هو «dem».',
    },
  },
  {
    id: 16,
    level: 'B1',
    prompt: 'Trotz des starken Regens ____ wir einen langen Spaziergang gemacht.',
    options: ['werden', 'haben', 'hätten', 'sind'],
    answer: 1,
    explanation: {
      en: 'The expression "einen Spaziergang machen" forms its Perfekt with "haben".',
      fr: 'La locution « einen Spaziergang machen » forme son Perfekt avec « haben ».',
      de: 'Die feste Verbindung „einen Spaziergang machen“ bildet das Perfekt mit „haben“.',
      ar: 'العبارة «einen Spaziergang machen» تشكل الماضي التام باستخدام «haben».',
    },
  },
  {
    id: 17,
    level: 'B1',
    prompt: 'Um eine gute Stelle zu finden, muss man oft viel ____ mitbringen.',
    options: ['Erfahrung', 'Erlaubnis', 'Einladung', 'Entschuldigung'],
    answer: 0,
    explanation: {
      en: 'In job applications, employers value work "Erfahrung" (experience).',
      fr: 'Dans le cadre d’une recherche d’emploi, il faut souvent beaucoup d’« Erfahrung » (expérience).',
      de: 'Im Bewerbungskontext bringt man berufliche „Erfahrung“ mit.',
      ar: 'للعثور على وظيفة جيدة يحتاج الشخص غالباً إلى الكثير من الخبرة «Erfahrung».',
    },
  },
  {
    id: 18,
    level: 'B1',
    prompt: 'Er behauptet, er ____ die E-Mail schon letzte Woche geschickt.',
    options: ['gehe', 'lasse', 'wird', 'habe'],
    answer: 3,
    explanation: {
      en: 'Reported speech (indirekte Rede) in the past uses Konjunktiv I of "haben": "er habe geschickt".',
      fr: 'Le discours indirect au passé emploie le Konjunktiv I de « haben » : « er habe geschickt ».',
      de: 'In der indirekten Rede der Vergangenheit steht Konjunktiv I von „haben“: „er habe geschickt“.',
      ar: 'في الكلام المنقول في الماضي يُستخدم Konjunktiv I للفعل «haben»: «habe».',
    },
  },
  {
    id: 19,
    level: 'B1',
    prompt: 'Je mehr du auf Deutsch sprichst, desto ____ fühlst du dich dabei.',
    options: ['am sichersten', 'sicherste', 'sicherer', 'sicher'],
    answer: 2,
    explanation: {
      en: 'The double conjunction "je … desto …" requires the comparative on both sides: "desto sicherer".',
      fr: 'La structure « je … desto … » exige le comparatif des deux côtés : « desto sicherer ».',
      de: 'Die Konstruktion „je … desto …“ verlangt auf beiden Seiten den Komparativ: „desto sicherer“.',
      ar: 'التركيب «je … desto …» يتطلب صيغة المقارنة في الطرفين: «sicherer».',
    },
  },
  {
    id: 20,
    level: 'B1',
    prompt: 'Wir müssen das Problem ____ , bevor der Termin beginnt.',
    options: ['begegnen', 'beheben', 'betreiben', 'bewirken'],
    answer: 1,
    explanation: {
      en: 'To resolve or fix a problem, German uses the collocation "ein Problem beheben".',
      fr: 'Pour résoudre ou corriger un problème, on utilise le verbe « beheben » (« ein Problem beheben »).',
      de: 'Ein Problem wird gelöst bzw. beseitigt — das passende Verb ist „ein Problem beheben“.',
      ar: 'لحل مشكلة أو معالجتها نستخدم الفعل المناسب «beheben».',
    },
  },
  {
    id: 21,
    level: 'B1',
    prompt: 'Das ist das Haus, ____ Dach neu gedeckt werden muss.',
    options: ['dessen', 'deren', 'dem', 'das'],
    answer: 0,
    explanation: {
      en: 'Possession referring to neuter "das Haus" takes the genitive relative pronoun "dessen".',
      fr: 'La possession renvoyant au neutre « das Haus » utilise le pronom relatif génitif « dessen ».',
      de: 'Besitzverhältnis beim Neutrum („das Haus“ → „das Dach des Hauses“): Genitiv-Relativpronomen „dessen“.',
      ar: 'للملكية العائدة على الاسم المحايد «das Haus» نستخدم ضمير الوصل في حالة المضاف إليه «dessen».',
    },
  },

  // B2 – Upper Intermediate (22–28)
  {
    id: 22,
    level: 'B2',
    prompt: 'Die neuen Richtlinien ____ bereits ab dem nächsten Monat umgesetzt.',
    options: ['haben', 'würden', 'sind', 'werden'],
    answer: 3,
    explanation: {
      en: 'Action passive (Vorgangspassiv) for ongoing or upcoming implementation uses "werden" + Partizip II.',
      fr: 'Le passif d’action (« Vorgangspassiv ») pour une mise en œuvre future utilise « werden » + participe II.',
      de: 'Für ein zukünftiges oder laufendes Vorgangspassiv verwendet man „werden“ + Partizip II („werden umgesetzt“).',
      ar: 'للمبني للمجهول الذي يصف إجراءً جارياً أو مستقبلياً نستخدم «werden» مع التصريف الثالث.',
    },
  },
  {
    id: 23,
    level: 'B2',
    prompt: 'Anstatt zu Hause zu bleiben, ____ sie an der Konferenz teil.',
    options: ['genommen', 'nahm', 'nehmen', 'nimmst'],
    answer: 1,
    explanation: {
      en: '3rd person singular ("sie") in the simple past (Präteritum) of "teilnehmen" is "nahm … teil".',
      fr: 'La 3e personne du singulier (« sie ») au prétérit de « teilnehmen » est « nahm … teil ».',
      de: '„Sie“ (3. Person Singular) im Präteritum von „teilnehmen“ lautet „nahm … teil“.',
      ar: 'تصريف الفعل المنفصل «teilnehmen» في الماضي البسيط مع «sie» هو «nahm … teil».',
    },
  },
  {
    id: 24,
    level: 'B2',
    prompt: 'Die Entscheidung der Kommission stieß bei vielen Beteiligten auf ____.',
    options: ['Ausdauer', 'Ankunft', 'Ablehnung', 'Aufsicht'],
    answer: 2,
    explanation: {
      en: 'The formal collocation is "auf Ablehnung stoßen" (to meet with rejection/disapproval).',
      fr: 'L’expression idiomatique soutenue est « auf Ablehnung stoßen » (rencontrer un refus/désaccord).',
      de: 'Die gehobene Nomen-Verb-Verbindung lautet „auf Ablehnung stoßen“ (nicht akzeptiert werden).',
      ar: 'التعبير الفصيح يعني قوبل بالرفض هو «auf Ablehnung stoßen».',
    },
  },
  {
    id: 25,
    level: 'B2',
    prompt: 'Wenn ich früher gewusst hätte, dass es Stau gibt, ____ ich die Bahn genommen.',
    options: ['wäre', 'habe', 'hätte', 'würde'],
    answer: 2,
    explanation: {
      en: 'Past subjunctive (Konjunktiv II Vergangenheit) with "nehmen" requires "hätte" + Partizip II.',
      fr: 'Le subjonctif II passé avec « nehmen » exige l’auxiliaire « hätte » + participe II.',
      de: 'Irrealis der Vergangenheit (Konjunktiv II) mit „nehmen“ braucht das Hilfsverb „hätte“ + Partizip II.',
      ar: 'الشرط غير الواقعي في الماضي مع الفعل «nehmen» يحتاج الفعل المساعد «hätte».',
    },
  },
  {
    id: 26,
    level: 'B2',
    prompt: 'Seine Argumente sind zwar nachvollziehbar, aber in der Praxis kaum ____.',
    options: ['essbar', 'umsetzbar', 'hilflos', 'vergesslich'],
    answer: 1,
    explanation: {
      en: 'Arguments or plans are "in der Praxis umsetzbar" (feasible/implementable in practice).',
      fr: 'Des arguments ou des plans sont « in der Praxis umsetzbar » (applicables en pratique).',
      de: 'Argumente oder Pläne sind „in der Praxis umsetzbar“ (realisierbar).',
      ar: '«umsetzbar» تعني قابل للتطبيق عملياً، وهو ما يناسب السياق.',
    },
  },
  {
    id: 27,
    level: 'B2',
    prompt: 'Während der Diskussion ____ mehrere wichtige Aspekte angesprochen.',
    options: ['hatten', 'sind', 'werden', 'wurden'],
    answer: 3,
    explanation: {
      en: 'Past passive (Vorgangspassiv Präteritum) for plural "mehrere wichtige Aspekte" takes "wurden".',
      fr: 'Le passif au prétérit pour le pluriel « mehrere wichtige Aspekte » demande « wurden ».',
      de: 'Vorgangspassiv im Präteritum für „mehrere wichtige Aspekte“ (Plural): „wurden angesprochen“.',
      ar: 'المبني للمجهول في الماضي للجمع «mehrere wichtige Aspekte» يأخذ «wurden».',
    },
  },
  {
    id: 28,
    level: 'B2',
    prompt: 'Das Unternehmen legt großen Wert auf ____ zwischen Theorie und Praxis.',
    options: ['Verknüpfung', 'Verspätung', 'Verzicht', 'Vorsicht'],
    answer: 0,
    explanation: {
      en: '"Verknüpfung" means the deliberate linking/connection between theory and practice.',
      fr: '« Verknüpfung » désigne le lien étroit et concret entre la théorie et la pratique.',
      de: '„Verknüpfung“ bezeichnet die gezielte Verbindung zwischen zwei Bereichen (Theorie und Praxis).',
      ar: '«Verknüpfung» تعني الربط بين النظرية والتطبيق.',
    },
  },

  // C1 – Advanced (29–35)
  {
    id: 29,
    level: 'C1',
    prompt: '____ der gestiegenen Energiekosten mussten viele Betriebe ihre Preise anpassen.',
    options: ['Mangels', 'Seitens', 'Angesichts', 'Zwecks'],
    answer: 2,
    explanation: {
      en: '"Angesichts" (+ genitive) means "in view of / given the current situation".',
      fr: '« Angesichts » (+ génitif) signifie « compte tenu de / face à ».',
      de: '„Angesichts“ (+ Genitiv) bedeutet „im Hinblick auf / wegen einer vorliegenden Situation“.',
      ar: '«Angesichts» (مع المضاف إليه) تعني «في ظل / نظراً لـ».',
    },
  },
  {
    id: 30,
    level: 'C1',
    prompt: 'Die Studie legt nahe, dass der Zusammenhang keineswegs ____ ist.',
    options: ['überfällig', 'zwangsläufig', 'handgreiflich', 'unaufhörlich'],
    answer: 1,
    explanation: {
      en: '"Zwangsläufig" means "inevitable / necessarily following", fitting academic findings.',
      fr: '« Zwangsläufig » signifie « inévitablement / nécessairement lié ».',
      de: '„Zwangsläufig“ bedeutet „notwendigerweise / automatisch folgend“ und passt zu wissenschaftlichen Studien.',
      ar: '«zwangsläufig» تعني «حتمي / بالضرورة» وتناسب سياق الدراسات العلمية.',
    },
  },
  {
    id: 31,
    level: 'C1',
    prompt: 'Nicht nur die Studierenden, ____ auch die Dozenten begrüßten die Reform.',
    options: ['doch', 'aber', 'vielmehr', 'sondern'],
    answer: 3,
    explanation: {
      en: 'The fixed two-part conjunction is "nicht nur …, sondern auch …".',
      fr: 'La conjonction corrélative fixe est « nicht nur …, sondern auch … ».',
      de: 'Die feste zweiteilige Konjunktion lautet „nicht nur …, sondern auch …“.',
      ar: 'أداة الربط الثابتة في الألمانية هي «nicht nur …, sondern auch …».',
    },
  },
  {
    id: 32,
    level: 'C1',
    prompt: '____ er alle Warnungen ignoriert hatte, geriet das Projekt in Schieflage.',
    options: ['Da', 'Falls', 'Sofern', 'Es sei denn'],
    answer: 0,
    explanation: {
      en: '"Da" introduces a causal reason ("because / since"); the other options express conditions.',
      fr: '« Da » introduit une cause (« comme / puisque »), alors que les autres options sont conditionnelles.',
      de: 'Der Nebensatz drückt einen kausalen Grund aus („weil / da“); die anderen Optionen sind konditional.',
      ar: '«Da» أداة ربط سببية بمعنى «بما أن / لأن»، بينما باقي الخيارات شرطية.',
    },
  },
  {
    id: 33,
    level: 'C1',
    prompt: 'Das Gutachten kommt zu dem Schluss, dass der Entwurf einer gründlichen ____ bedarf.',
    options: ['Überredung', 'Überlieferung', 'Überarbeitung', 'Überwindung'],
    answer: 2,
    explanation: {
      en: 'A draft requires a thorough "Überarbeitung" (revision); "bedürfen" governs the genitive.',
      fr: 'Un projet nécessite une « Überarbeitung » approfondie (révision) ; « bedürfen » régit le génitif.',
      de: 'Ein Entwurf braucht eine „gründliche Überarbeitung“ (Revision / Verbesserung); „bedürfen“ steht mit Genitiv.',
      ar: 'المسودة تحتاج إلى مراجعة وتنقيح شامل «Überarbeitung».',
    },
  },
  {
    id: 34,
    level: 'C1',
    prompt: 'Die Maßnahme zielt darauf ab, bestehende Ungleichheiten ____.',
    options: ['abzuraten', 'abzubauen', 'abzuschließen', 'abzulenken'],
    answer: 1,
    explanation: {
      en: 'In formal German, reducing inequalities is expressed as "Ungleichheiten abbauen".',
      fr: 'En allemand soutenu, réduire les inégalités se dit « Ungleichheiten abbauen ».',
      de: 'Man sagt fachsprachlich „Ungleichheiten abbauen“ (schrittweise verringern).',
      ar: 'في اللغة الرسمية يُستخدم التعبير «Ungleichheiten abbauen» بمعنى تقليص الفوارق.',
    },
  },
  {
    id: 35,
    level: 'C1',
    prompt: '____ die Ergebnisse vorliegen, wird der Ausschuss eine Stellungnahme abgeben.',
    options: ['Solange', 'Insofern', 'Wobei', 'Sobald'],
    answer: 3,
    explanation: {
      en: '"Sobald" ("as soon as") marks the exact moment the results become available.',
      fr: '« Sobald » (« dès que ») indique le moment précis où les résultats seront disponibles.',
      de: '„Sobald“ leitet einen temporalen Nebensatz ein, der den unmittelbaren Zeitpunkt nach Vorliegen der Ergebnisse markiert.',
      ar: '«Sobald» تعني «بمجرد أن» وتحدد الوقت المباشر فور صدور النتائج.',
    },
  },
];

const LEVEL_INFO: Record<
  CefrLevel,
  {
    badge: string;
    names: Record<Language, string>;
    descriptions: Record<Language, string>;
    nextSteps: Record<Language, string>;
  }
> = {
  A1: {
    badge: 'A1',
    names: {
      en: 'A1 · Beginner',
      fr: 'A1 · Débutant',
      de: 'A1 · Anfänger',
      ar: 'A1 · مبتدئ',
    },
    descriptions: {
      en: 'You are building your first core foundations in German grammar and everyday vocabulary.',
      fr: 'Vous construisez vos premières bases en grammaire allemande et vocabulaire quotidien.',
      de: 'Du baust gerade deine ersten Grundlagen in deutscher Grammatik und Alltagswortschatz auf.',
      ar: 'أنت تبني الآن أسسك الأولى في قواعد اللغة الألمانية والمفردات اليومية.',
    },
    nextSteps: {
      en: 'Our structured A1 course gives you a confident, guided start.',
      fr: 'Notre cours A1 structuré vous offre un démarrage clair et rassurant.',
      de: 'Unser strukturierter A1-Kurs hilft dir, sicher und mit System durchzustarten.',
      ar: 'دورتنا المنظمة لمستوى A1 تمنحك بداية واضحة وموثوقة.',
    },
  },
  A2: {
    badge: 'A2',
    names: {
      en: 'A2 · Elementary',
      fr: 'A2 · Élémentaire',
      de: 'A2 · Grundlagen',
      ar: 'A2 · أساسي',
    },
    descriptions: {
      en: 'You already handle everyday German expressions and familiar routine situations.',
      fr: 'Vous maîtrisez déjà des expressions du quotidien et des situations simples.',
      de: 'Du kannst dich bereits in vielen Alltagssituationen auf Deutsch verständigen.',
      ar: 'تستطيع بالفعل التواصل في مواقف يومية مألوفة وفهم العبارات الأساسية.',
    },
    nextSteps: {
      en: 'Our A2 program consolidates sentence structure and boosts speaking confidence.',
      fr: 'Notre programme A2 renforce la grammaire et développe votre aisance à l’oral.',
      de: 'Mit unserem A2-Kurs festigst du Satzbau und gewinnst mehr Sicherheit beim Sprechen.',
      ar: 'برنامج A2 يعزز القواعد ويكسبك ثقة أكبر في التحدث.',
    },
  },
  B1: {
    badge: 'B1',
    names: {
      en: 'B1 · Intermediate',
      fr: 'B1 · Intermédiaire',
      de: 'B1 · Mittelstufe',
      ar: 'B1 · متوسط',
    },
    descriptions: {
      en: 'You can communicate independently, connect ideas, and navigate work or study topics.',
      fr: 'Vous communiquez de manière autonome sur des sujets liés aux études, au travail et au quotidien.',
      de: 'Du kannst dich selbstständig ausdrücken und Gespräche zu Alltag, Studium und Beruf führen.',
      ar: 'يمكنك التعبير عن نفسك باستقلالية وإدارة حوارات في الحياة اليومية والدراسة والعمل.',
    },
    nextSteps: {
      en: 'B1 training prepares you directly for Ausbildung, university pathways, and Goethe/ÖSD B1.',
      fr: 'Le niveau B1 vous prépare directement à l’Ausbildung, aux études et aux examens B1.',
      de: 'B1 bringt dich gezielt näher zu Ausbildung, Studium und den offiziellen Prüfungen.',
      ar: 'مستوى B1 يؤهلك مباشرة للتكوين المهني في ألمانيا، الدراسة، والامتحانات الرسمية.',
    },
  },
  B2: {
    badge: 'B2',
    names: {
      en: 'B2 · Upper Intermediate',
      fr: 'B2 · Intermédiaire avancé',
      de: 'B2 · Gehobene Mittelstufe',
      ar: 'B2 · فوق المتوسط',
    },
    descriptions: {
      en: 'You command complex structures, passive forms, and nuanced vocabulary with high accuracy.',
      fr: 'Vous maîtrisez des structures complexes, la voix passive et un vocabulaire nuancé avec précision.',
      de: 'Du beherrschst komplexe Strukturen, Passivformen und differenzierten Wortschatz sicher.',
      ar: 'تتقن التراكيب المعقدة والمبني للمجهول والمفردات الدقيقة بثقة عالية.',
    },
    nextSteps: {
      en: 'B2 courses sharpen professional fluency and prepare you for B2 certification.',
      fr: 'Nos cours B2 perfectionnent votre communication professionnelle et la préparation à l’examen B2.',
      de: 'Unsere B2-Kurse schärfen deine berufliche Kommunikation und bereiten dich auf die B2-Prüfung vor.',
      ar: 'دورات B2 تصقل تواصلك المهني وتجهزك لاجتياز امتحان B2 الرسمي.',
    },
  },
  C1: {
    badge: 'C1',
    names: {
      en: 'C1 · Advanced',
      fr: 'C1 · Avancé',
      de: 'C1 · Fortgeschritten',
      ar: 'C1 · متقدم',
    },
    descriptions: {
      en: 'You understand demanding academic and professional texts and express ideas fluently and precisely.',
      fr: 'Vous comprenez des textes exigeants et vous vous exprimez avec aisance, nuance et précision.',
      de: 'Du beherrschst anspruchsvolle akademische und berufliche Sprache präzise und fließend.',
      ar: 'تتقن النصوص الأكاديمية والمهنية المعقدة وتعبر بدقة وطلاقة عالية.',
    },
    nextSteps: {
      en: 'Our advanced coaching focuses on TestDaF, academic German, and career mastery.',
      fr: 'Notre accompagnement avancé cible le TestDaF, l’allemand académique et l’excellence professionnelle.',
      de: 'Unser C1-Training bereitet dich optimal auf TestDaF, Studium und Karriere in Deutschland vor.',
      ar: 'تدريبنا المتقدم يركز على TestDaF واللغة الأكاديمية والتميز المهني في ألمانيا.',
    },
  },
};

type TestUiCopy = {
  dir: 'ltr' | 'rtl';
  backToSite: string;
  kicker: string;
  heroTitleBefore: string;
  heroTitleAccent: string;
  heroSubtitle: string;
  startBtn: string;
  shareWhatsapp: string;
  shareInvite: string;
  copyLink: string;
  copied: string;
  durationBadge: string;
  levelsBadge: string;
  instantBadge: string;
  previewKicker: string;
  previewTitle: string;
  previewPoints: string[];
  headerSubtitle: string;
  exitBtn: string;
  questionLabel: (current: number, total: number) => string;
  choosePrompt: string;
  previousBtn: string;
  nextBtn: string;
  finishBtn: string;
  gateBadge: string;
  gateTitle: string;
  gateSubtitle: string;
  emailLabel: string;
  emailPlaceholder: string;
  whatsappLabel: string;
  whatsappPlaceholder: string;
  contactHint: string;
  validationError: string;
  submitError: string;
  unlockBtn: string;
  sendingBtn: string;
  resultKicker: string;
  resultPrefix: string;
  scoreLabel: string;
  breakdownTitle: string;
  levelNote: string;
  showSolutions: string;
  hideSolutions: string;
  yourAnswerLabel: string;
  correctAnswerLabel: string;
  retakeBtn: string;
  bookBtn: string;
};

const UI_COPY: Record<Language, TestUiCopy> = {
  en: {
    dir: 'ltr',
    backToSite: 'Back to website',
    kicker: 'German · Placement Test (A1–C1)',
    heroTitleBefore: 'Find your true',
    heroTitleAccent: 'German level.',
    heroSubtitle:
      'Complete our 35-question assessment covering A1, A2, B1, B2, and C1 (grammar & vocabulary). After finishing, enter your WhatsApp number or email address to send your test to Lingoin and immediately see your results.',
    startBtn: 'Start Placement Test',
    shareWhatsapp: 'Share on WhatsApp',
    shareInvite: 'Test your German level (A1–C1) with Lingoin! Take the 35-question placement test here:',
    copyLink: 'Copy test link',
    copied: 'Link copied',
    durationBadge: '10–15 minutes',
    levelsBadge: '35 questions · A1–C1',
    instantBadge: 'Level & full solutions',
    previewKicker: 'What is included',
    previewTitle: '7 targeted questions per CEFR level.',
    previewPoints: [
      'A1 Beginner through C1 Advanced (7 questions per level)',
      'Authentic grammar and real-life vocabulary combined',
      'Answers stay hidden until you submit your email or WhatsApp',
      'Detailed score breakdown & explanations right after',
    ],
    headerSubtitle: 'German Placement Test',
    exitBtn: 'Exit',
    questionLabel: (c, t) => `Question ${c} of ${t}`,
    choosePrompt: 'Choose the correct option.',
    previousBtn: 'Previous',
    nextBtn: 'Next question',
    finishBtn: 'Finish test',
    gateBadge: '35 / 35 Answered',
    gateTitle: 'Enter your WhatsApp or email to see the result',
    gateSubtitle:
      'Provide your email address or WhatsApp number below to send your answers to our team and reveal your CEFR level, score breakdown, and explanations.',
    emailLabel: 'Email address',
    emailPlaceholder: 'you@example.com',
    whatsappLabel: 'WhatsApp number',
    whatsappPlaceholder: '+212 6XX XXX XXX',
    contactHint: 'Just enter one of the two above (Email or WhatsApp number).',
    validationError: 'Please provide a valid email address or WhatsApp number.',
    submitError: 'Could not send your test right now. Please try again.',
    unlockBtn: 'Send & See Result',
    sendingBtn: 'Sending & calculating...',
    resultKicker: 'Your Placement Result',
    resultPrefix: 'Your estimated level is',
    scoreLabel: 'Total Score',
    breakdownTitle: 'Score by CEFR Level',
    levelNote: 'Your result and contact details have been sent to our team so we can recommend the right group for you.',
    showSolutions: 'Show all 35 answers & explanations',
    hideSolutions: 'Hide solutions & explanations',
    yourAnswerLabel: 'Your answer:',
    correctAnswerLabel: 'Correct answer:',
    retakeBtn: 'Retake test',
    bookBtn: 'Book your German course',
  },
  fr: {
    dir: 'ltr',
    backToSite: 'Retour au site',
    kicker: 'Allemand · Test de niveau (A1–C1)',
    heroTitleBefore: 'Découvrez votre niveau',
    heroTitleAccent: 'd’allemand.',
    heroSubtitle:
      'Répondez aux 35 questions couvrant les niveaux A1, A2, B1, B2 et C1 (grammaire et vocabulaire). À la fin, indiquez simplement votre numéro WhatsApp ou votre e-mail pour nous transmettre le test et voir vos résultats.',
    startBtn: 'Commencer le test',
    shareWhatsapp: 'Partager sur WhatsApp',
    shareInvite: 'Teste ton niveau d’allemand (A1–C1) avec Lingoin ! Passe le test de 35 questions ici :',
    copyLink: 'Copier le lien',
    copied: 'Lien copié',
    durationBadge: '10–15 minutes',
    levelsBadge: '35 questions · A1–C1',
    instantBadge: 'Niveau & corrigé détaillé',
    previewKicker: 'Au programme',
    previewTitle: '7 questions ciblées par niveau CECRL.',
    previewPoints: [
      'De A1 Débutant à C1 Avancé (7 questions par niveau)',
      'Grammaire pratique et vocabulaire en contexte',
      'Corrigé masqué jusqu’à l’envoi de votre contact',
      'Bilan par niveau et explications détaillées à la fin',
    ],
    headerSubtitle: 'Test de positionnement',
    exitBtn: 'Quitter',
    questionLabel: (c, t) => `Question ${c} sur ${t}`,
    choosePrompt: 'Choisissez la bonne réponse.',
    previousBtn: 'Précédent',
    nextBtn: 'Question suivante',
    finishBtn: 'Terminer le test',
    gateBadge: '35 / 35 Répondues',
    gateTitle: 'Indiquez votre WhatsApp ou e-mail pour voir le résultat',
    gateSubtitle:
      'Saisissez votre adresse e-mail ou votre numéro WhatsApp afin d’envoyer vos réponses à notre équipe et afficher immédiatement votre niveau CECRL et les corrections.',
    emailLabel: 'Adresse e-mail',
    emailPlaceholder: 'vous@exemple.com',
    whatsappLabel: 'Numéro WhatsApp',
    whatsappPlaceholder: '+212 6XX XXX XXX',
    contactHint: 'Il suffit de renseigner au moins votre e-mail ou votre numéro WhatsApp.',
    validationError: 'Veuillez saisir une adresse e-mail ou un numéro WhatsApp valide.',
    submitError: 'Impossible d’envoyer le test pour le moment. Veuillez réessayer.',
    unlockBtn: 'Envoyer et voir le résultat',
    sendingBtn: 'Envoi et calcul en cours...',
    resultKicker: 'Votre résultat',
    resultPrefix: 'Votre niveau estimé est',
    scoreLabel: 'Score global',
    breakdownTitle: 'Détail par niveau CECRL',
    levelNote: 'Votre résultat a été transmis à notre équipe académique pour vous orienter vers le groupe le plus adapté.',
    showSolutions: 'Voir les 35 réponses & explications',
    hideSolutions: 'Masquer le corrigé',
    yourAnswerLabel: 'Votre réponse :',
    correctAnswerLabel: 'Bonne réponse :',
    retakeBtn: 'Refaire le test',
    bookBtn: 'Réserver mon cours',
  },
  de: {
    dir: 'ltr',
    backToSite: 'Zurück zur Website',
    kicker: 'Deutsch · Einstufungstest (A1–C1)',
    heroTitleBefore: 'Finde dein genaues',
    heroTitleAccent: 'Deutsch-Niveau.',
    heroSubtitle:
      'Löse unseren 35-Fragen-Test zu A1, A2, B1, B2 und C1 (Grammatik & Wortschatz). Nach Abschluss gibst du einfach deine WhatsApp-Nummer oder E-Mail-Adresse an, um das Ergebnis sofort zu sehen.',
    startBtn: 'Test starten',
    shareWhatsapp: 'Auf WhatsApp teilen',
    shareInvite: 'Teste dein Deutsch-Niveau (A1–C1) mit Lingoin! Mach hier den 35-Fragen-Einstufungstest:',
    copyLink: 'Link kopieren',
    copied: 'Link kopiert',
    durationBadge: '10–15 Minuten',
    levelsBadge: '35 Fragen · A1–C1',
    instantBadge: 'Ergebnis & Erklärungen',
    previewKicker: 'Was dich erwartet',
    previewTitle: 'Je 7 gezielte Fragen pro Niveaustufe.',
    previewPoints: [
      'A1 bis C1 (7 Multiple-Choice-Fragen pro Stufe)',
      'Kombination aus Grammatik und Wortschatz',
      'Lösungen bleiben bis zur Abgabe verborgen',
      'Auswertung nach Niveaustufen mit kurzen Erklärungen am Ende',
    ],
    headerSubtitle: 'Deutsch-Einstufungstest',
    exitBtn: 'Beenden',
    questionLabel: (c, t) => `Frage ${c} von ${t}`,
    choosePrompt: 'Wähle die richtige Antwort.',
    previousBtn: 'Zurück',
    nextBtn: 'Nächste Frage',
    finishBtn: 'Test abschließen',
    gateBadge: '35 / 35 Beantwortet',
    gateTitle: 'WhatsApp oder E-Mail eingeben, um das Ergebnis zu sehen',
    gateSubtitle:
      'Gib deine E-Mail-Adresse oder WhatsApp-Nummer ein. Deine Antworten werden an Lingoin gesendet und dein Niveau samt Lösungen sofort angezeigt.',
    emailLabel: 'E-Mail-Adresse',
    emailPlaceholder: 'name@beispiel.de',
    whatsappLabel: 'WhatsApp-Nummer',
    whatsappPlaceholder: '+212 6XX XXX XXX',
    contactHint: 'Bitte gib mindestens eines von beiden an (E-Mail oder WhatsApp-Nummer).',
    validationError: 'Bitte gib eine gültige E-Mail-Adresse oder WhatsApp-Nummer ein.',
    submitError: 'Übermittlung fehlgeschlagen. Bitte versuche es erneut.',
    unlockBtn: 'Absenden & Ergebnis sehen',
    sendingBtn: 'Wird gesendet...',
    resultKicker: 'Dein Ergebnis',
    resultPrefix: 'Dein aktuelles Niveau ist',
    scoreLabel: 'Gesamtpunktzahl',
    breakdownTitle: 'Ergebnis nach Niveaustufen',
    levelNote: 'Dein Ergebnis wurde an unser Team gesendet. Gerne beraten wir dich zum passenden Kurs.',
    showSolutions: 'Alle 35 Lösungen & Erklärungen anzeigen',
    hideSolutions: 'Lösungen ausblenden',
    yourAnswerLabel: 'Deine Antwort:',
    correctAnswerLabel: 'Richtige Antwort:',
    retakeBtn: 'Noch einmal',
    bookBtn: 'Kurs buchen & Beratung',
  },
  ar: {
    dir: 'rtl',
    backToSite: 'العودة إلى الموقع',
    kicker: 'اللغة الألمانية · اختبار تحديد المستوى (A1–C1)',
    heroTitleBefore: 'اكتشف مستواك الحقيقي',
    heroTitleAccent: 'في الألمانية.',
    heroSubtitle:
      'أجب عن 35 سؤالاً شاملاً تغطي المستويات A1 وA2 وB1 وB2 وC1 (القواعد والمفردات). بعد الانتهاء، أدخل رقم الواتساب أو بريدك الإلكتروني فقط لإرسال الاختبار إلينا ومشاهدة نتيجتك فوراً.',
    startBtn: 'ابدأ الاختبار',
    shareWhatsapp: 'مشاركة عبر واتساب',
    shareInvite: 'اختبر مستواك في اللغة الألمانية (A1–C1) مع Lingoin! جرّب اختبار تحديد المستوى عبر هذا الرابط:',
    copyLink: 'نسخ رابط الاختبار',
    copied: 'تم نسخ الرابط',
    durationBadge: '10–15 دقيقة',
    levelsBadge: '35 سؤالاً · A1–C1',
    instantBadge: 'النتيجة والشروحات',
    previewKicker: 'محتوى الاختبار',
    previewTitle: '7 أسئلة دقيقة لكل مستوى لغوي.',
    previewPoints: [
      'من المبتدئ A1 إلى المتقدم C1 (7 أسئلة لكل مستوى)',
      'مزيج متكامل من القواعد والمفردات العملية',
      'الحلول تبقى مخفية حتى إرسال رقمك أو بريدك',
      'تفصيل النقاط حسب كل مستوى مع شروحات في النهاية',
    ],
    headerSubtitle: 'اختبار تحديد المستوى',
    exitBtn: 'إنهاء',
    questionLabel: (c, t) => `السؤال ${c} من ${t}`,
    choosePrompt: 'اختر الإجابة الصحيحة.',
    previousBtn: 'السابق',
    nextBtn: 'السؤال التالي',
    finishBtn: 'إنهاء الاختبار',
    gateBadge: 'تمت الإجابة على 35 / 35',
    gateTitle: 'أدخل رقم الواتساب أو البريد الإلكتروني لعرض النتيجة',
    gateSubtitle:
      'أدخل بريدك الإلكتروني أو رقم الواتساب أدناه لإرسال إجاباتك إلى فريق Lingoin وعرض مستواك وتفاصيل النتيجة والحلول فوراً.',
    emailLabel: 'البريد الإلكتروني',
    emailPlaceholder: 'you@example.com',
    whatsappLabel: 'رقم الواتساب',
    whatsappPlaceholder: '+212 6XX XXX XXX',
    contactHint: 'يكفي إدخال البريد الإلكتروني أو رقم الواتساب فقط.',
    validationError: 'يرجى إدخال بريد إلكتروني صحيح أو رقم واتساب صحيح.',
    submitError: 'تعذر إرسال الاختبار حالياً. يرجى المحاولة مرة أخرى.',
    unlockBtn: 'إرسال وعرض النتيجة',
    sendingBtn: 'جارٍ الإرسال وحساب النتيجة...',
    resultKicker: 'نتيجتك النهائية',
    resultPrefix: 'مستواك التقديري هو',
    scoreLabel: 'النتيجة الإجمالية',
    breakdownTitle: 'النتيجة حسب كل مستوى',
    levelNote: 'تم إرسال نتيجتك إلى فريقنا الأكاديمي لمساعدتك في اختيار المجموعة الأنسب لك.',
    showSolutions: 'عرض جميع الحلول والشروحات (35 سؤالاً)',
    hideSolutions: 'إخفاء الحلول',
    yourAnswerLabel: 'إجابتك:',
    correctAnswerLabel: 'الإجابة الصحيحة:',
    retakeBtn: 'إعادة الاختبار',
    bookBtn: 'احجز دورتك الآن',
  },
};

function determineLevel(totalScore: number): CefrLevel {
  if (totalScore <= 7) return 'A1';
  if (totalScore <= 14) return 'A2';
  if (totalScore <= 21) return 'B1';
  if (totalScore <= 28) return 'B2';
  return 'C1';
}

export function GermanPlacementTest({
  onExit,
  onBookCourse,
  language = 'en',
  onLanguageChange,
}: GermanPlacementTestProps) {
  const [activeLanguage, setActiveLanguage] = useState<Language>(language);
  const [started, setStarted] = useState(false);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<(number | null)[]>(() =>
    Array.from({ length: QUESTIONS.length }, () => null),
  );
  const [testCompleted, setTestCompleted] = useState(false);
  const [contactSubmitted, setContactSubmitted] = useState(false);

  const [studentEmail, setStudentEmail] = useState('');
  const [studentWhatsapp, setStudentWhatsapp] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [contactError, setContactError] = useState<string | null>(null);
  const [showSolutions, setShowSolutions] = useState(true);
  const [linkCopied, setLinkCopied] = useState(false);

  useEffect(() => {
    setActiveLanguage(language);
  }, [language]);

  const ui = UI_COPY[activeLanguage];
  const question = QUESTIONS[currentQuestion]!;
  const currentSelected = selectedAnswers[currentQuestion];
  const ForwardIcon = ui.dir === 'rtl' ? ArrowLeft : ArrowRight;
  const BackIcon = ui.dir === 'rtl' ? ArrowRight : ArrowLeft;

  const handleLanguageSelect = (nextLanguage: Language) => {
    setActiveLanguage(nextLanguage);
    onLanguageChange?.(nextLanguage);
  };

  const renderLanguageSwitcher = () => (
    <div className="language-switcher" aria-label="Choose page language">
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
  );

  const computedResult = useMemo(() => {
    let totalScore = 0;
    const perLevel: Record<CefrLevel, { correct: number; total: number }> = {
      A1: { correct: 0, total: 0 },
      A2: { correct: 0, total: 0 },
      B1: { correct: 0, total: 0 },
      B2: { correct: 0, total: 0 },
      C1: { correct: 0, total: 0 },
    };

    QUESTIONS.forEach((q, idx) => {
      perLevel[q.level].total += 1;
      if (selectedAnswers[idx] === q.answer) {
        totalScore += 1;
        perLevel[q.level].correct += 1;
      }
    });

    return {
      totalScore,
      level: determineLevel(totalScore),
      perLevel,
    };
  }, [selectedAnswers]);

  const directTestUrl =
    typeof window !== 'undefined' ? `${window.location.origin}/test` : '/test';
  const whatsappShareHref = `https://api.whatsapp.com/send?text=${encodeURIComponent(`${ui.shareInvite} ${directTestUrl}`)}`;

  const copyTestLink = async () => {
    let copied = false;
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(directTestUrl);
        copied = true;
      }
    } catch {
      copied = false;
    }

    if (!copied && typeof document !== 'undefined') {
      const textarea = document.createElement('textarea');
      textarea.value = directTestUrl;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.focus();
      textarea.select();
      try {
        copied = document.execCommand('copy');
      } catch {
        copied = false;
      } finally {
        document.body.removeChild(textarea);
      }
    }

    if (copied) {
      setLinkCopied(true);
      window.setTimeout(() => setLinkCopied(false), 2200);
    }
  };

  const handleSelectOption = (optionIndex: number) => {
    setSelectedAnswers((prev) => {
      const next = [...prev];
      next[currentQuestion] = optionIndex;
      return next;
    });
  };

  const handleNext = () => {
    if (currentSelected === null) return;
    if (currentQuestion === QUESTIONS.length - 1) {
      setTestCompleted(true);
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    setCurrentQuestion((q) => q + 1);
  };

  const handlePrev = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion((q) => q - 1);
    }
  };

  const restart = () => {
    setStarted(false);
    setCurrentQuestion(0);
    setSelectedAnswers(Array.from({ length: QUESTIONS.length }, () => null));
    setTestCompleted(false);
    setStudentEmail('');
    setStudentWhatsapp('');
    setContactSubmitted(false);
    setContactError(null);
    setShowSolutions(true);
  };

  const handleContactSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (submitting) return;

    const trimmedEmail = studentEmail.trim();
    const trimmedWhatsapp = studentWhatsapp.trim();

    const hasValidEmail = trimmedEmail.length >= 5 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail);
    const digitCount = trimmedWhatsapp.replace(/\D/g, '').length;
    const hasValidWhatsapp = trimmedWhatsapp.length >= 5 && digitCount >= 6;

    if (!hasValidEmail && !hasValidWhatsapp) {
      setContactError(ui.validationError);
      return;
    }
    if (trimmedEmail && !hasValidEmail) {
      setContactError(ui.validationError);
      return;
    }

    setContactError(null);
    setSubmitting(true);

    const contactIdentifier = (hasValidEmail ? trimmedEmail : trimmedWhatsapp).slice(0, 120);
    const { totalScore, level, perLevel } = computedResult;
    const scorePercent = Math.round((totalScore / QUESTIONS.length) * 100);
    const levelBreakdown = LEVELS.map((lvl) => `${lvl}: ${perLevel[lvl].correct}/${perLevel[lvl].total}`).join(' | ');
    const answersSummary = QUESTIONS.map((q, idx) => {
      const chosen = selectedAnswers[idx];
      const chosenLetter = chosen !== null && chosen !== undefined ? String.fromCharCode(65 + chosen) : '-';
      const correctLetter = String.fromCharCode(65 + q.answer);
      return `Q${q.id}(${q.level}):${chosenLetter}/${correctLetter}`;
    }).join(', ');

    const testReviewRows = QUESTIONS.map((q, idx) => {
      const chosen = selectedAnswers[idx];
      const isCorrect = chosen === q.answer;
      const studentAnswer =
        chosen !== null && chosen !== undefined
          ? `${String.fromCharCode(65 + chosen)}) ${q.options[chosen]}`
          : '—';
      const correctAnswer = `${String.fromCharCode(65 + q.answer)}) ${q.options[q.answer]}`;
      return {
        id: q.id,
        level: q.level,
        question: q.prompt,
        studentAnswer,
        correctAnswer,
        isCorrect,
      };
    });

    const detailsText = [
      `Placement Test Result: ${level} (${totalScore}/${QUESTIONS.length} — ${scorePercent}%)`,
      `Level Breakdown: ${levelBreakdown}`,
      trimmedWhatsapp ? `WhatsApp: ${trimmedWhatsapp}` : '',
      trimmedEmail ? `Email: ${trimmedEmail}` : '',
      `Answers (Chosen/Key): ${answersSummary}`,
    ]
      .filter(Boolean)
      .join('\n');

    try {
      const { error: dbError } = await supabase.from('join_us_submissions').insert({
        name: contactIdentifier,
        email: hasValidEmail ? trimmedEmail.slice(0, 254) : '',
        phone: hasValidWhatsapp ? trimmedWhatsapp.slice(0, 40) : 'Email only',
        language: activeLanguage,
        package_name: 'German Placement Test (A1–C1)',
        current_level: `${level} (${totalScore}/${QUESTIONS.length})`,
        message: detailsText.slice(0, 2000),
      });

      const academyTaglineByLang: Record<Language, string> = {
        en: 'Online German Academy',
        fr: 'Académie d’allemand en ligne',
        de: 'Online-Deutschakademie',
        ar: 'أكاديمية تعليم اللغة الألمانية عن بعد',
      };

      const emailPayload = JSON.stringify({
        name: contactIdentifier,
        email: hasValidEmail ? trimmedEmail : null,
        phone: hasValidWhatsapp ? trimmedWhatsapp : null,
        language: LANGUAGE_NAMES[activeLanguage],
        academyTagline: academyTaglineByLang[activeLanguage],
        packageName: 'German Placement Test (A1–C1)',
        currentLevel: `${level} (${totalScore}/${QUESTIONS.length} · ${scorePercent}%)`,
        heading: 'German Placement Test Submission',
        subject: `Placement Test Result: ${level} (${totalScore}/${QUESTIONS.length}) — ${contactIdentifier}`,
        message: detailsText,
        submittedAt: new Date().toISOString(),
        testReview: {
          scoreText: `${totalScore} / ${QUESTIONS.length} (${scorePercent}%)`,
          recommendedLevel: level,
          levelStats: LEVELS.map((lvl) => ({
            level: lvl,
            correct: perLevel[lvl].correct,
            total: perLevel[lvl].total,
          })),
          rows: testReviewRows,
        },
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
      const localBody = localIsJson ? ((await localRes!.json().catch(() => null)) as { success?: boolean } | null) : null;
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
        const edgeBody = edgeRes ? ((await edgeRes.json().catch(() => null)) as { success?: boolean } | null) : null;
        emailDelivered = Boolean(edgeRes?.ok && (edgeBody?.success ?? true));
      }

      const emailEndpointResponded = localIsJson || edgeAttempted;
      const failedInProduction = import.meta.env.PROD && !emailDelivered;
      if ((emailEndpointResponded && !emailDelivered) || failedInProduction || (dbError && !emailDelivered)) {
        console.error('Placement test submission failed:', dbError);
        setContactError(ui.submitError);
        return;
      }

      setContactSubmitted(true);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (err) {
      console.error('Placement test exception:', err);
      setContactError(ui.submitError);
    } finally {
      setSubmitting(false);
    }
  };

  if (!started) {
    return (
      <div dir={ui.dir} className="relative min-h-screen overflow-hidden bg-[#f7fbfc] text-[#0b2d5b]">
        <div
          className="theme-skyline-mask pointer-events-none fixed inset-x-0 bottom-0 z-0 h-[360px] overflow-hidden sm:h-[450px] lg:h-[520px]"
          aria-hidden="true"
        >
          <img src={germanySkyline} alt="" className="h-full w-full object-cover object-bottom opacity-[0.28] saturate-[0.95]" />
          <div className="absolute inset-0 bg-gradient-to-t from-transparent via-[#f7fbfc]/15 to-[#f7fbfc]/90" />
        </div>
        <header className="relative z-20 border-b border-[#dcebef] bg-white/95 backdrop-blur">
          <div className="mx-auto flex flex-wrap items-center justify-between gap-3 px-5 py-4 max-w-7xl lg:px-8">
            <button type="button" onClick={onExit} className="flex items-center gap-3 text-start">
              <img src="/assets/aistudio/lingoin_logo_3d_e8849b28.png" alt="Lingoin" className="h-14 w-auto object-contain sm:h-16 lg:h-[4.25rem] transition-transform duration-200 hover:scale-[1.02] filter drop-shadow-[0_1px_2px_rgba(11,45,91,0.06)]" />
            </button>
            <div className="flex flex-wrap items-center gap-3">
              {renderLanguageSwitcher()}
              <button
                type="button"
                onClick={onExit}
                className="inline-flex items-center gap-2 text-sm font-bold text-slate-500 transition hover:text-[#0b2d5b]"
              >
                <BackIcon size={16} />
                <span>{ui.backToSite}</span>
              </button>
            </div>
          </div>
        </header>
        <main className="relative z-10 mx-auto grid max-w-7xl gap-12 px-5 py-14 lg:grid-cols-[1.05fr_.95fr] lg:items-center lg:px-8 lg:py-24">
          <div>
            <span className="section-kicker">{ui.kicker}</span>
            <h1 className="mt-4 max-w-2xl text-4xl font-extrabold leading-tight tracking-tight sm:text-6xl">
              {ui.heroTitleBefore} <span className="text-[#14b8a6]">{ui.heroTitleAccent}</span>
            </h1>
            <p className="mt-6 max-w-xl text-base leading-8 text-slate-600 sm:text-lg">{ui.heroSubtitle}</p>
            <button
              type="button"
              onClick={() => setStarted(true)}
              className="mt-9 inline-flex items-center gap-3 rounded-full bg-[#f59e0b] px-7 py-4 font-extrabold text-[#0b2d5b] shadow-xl shadow-[#f59e0b]/20 transition hover:-translate-y-1 hover:bg-[#ffb41d]"
            >
              <span>{ui.startBtn}</span>
              <ForwardIcon size={18} />
            </button>
            <div className="mt-5 flex flex-wrap gap-3">
              <a
                href={whatsappShareHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#25d366] px-4 py-2.5 text-xs font-extrabold text-white shadow-lg shadow-[#25d366]/15 transition hover:-translate-y-0.5 hover:bg-[#20bd5a]"
              >
                <MessageCircle size={15} />
                <span>{ui.shareWhatsapp}</span>
              </a>
              <button
                type="button"
                onClick={copyTestLink}
                className="inline-flex items-center gap-2 rounded-full border border-[#dcebef] bg-white px-4 py-2.5 text-xs font-extrabold text-[#0b2d5b] transition hover:-translate-y-0.5 hover:border-[#14b8a6]"
              >
                {linkCopied ? <Check size={15} className="text-[#14b8a6]" /> : <Copy size={15} />}
                <span>{linkCopied ? ui.copied : ui.copyLink}</span>
              </button>
            </div>
            <div className="mt-10 flex flex-wrap gap-5 text-sm font-semibold text-slate-500">
              <span className="inline-flex items-center gap-2">
                <Clock3 size={17} className="text-[#14b8a6]" /> {ui.durationBadge}
              </span>
              <span className="inline-flex items-center gap-2">
                <Target size={17} className="text-[#14b8a6]" /> {ui.levelsBadge}
              </span>
              <span className="inline-flex items-center gap-2">
                <CheckCircle2 size={17} className="text-[#14b8a6]" /> {ui.instantBadge}
              </span>
            </div>
          </div>
          <div className="relative overflow-hidden rounded-[2rem] bg-[#0b2d5b] p-6 text-white shadow-2xl shadow-[#0b2d5b]/15 sm:p-9">
            <div className="absolute -right-20 -top-20 h-56 w-56 rounded-full border border-cyan-200/20" />
            <div className="relative">
              <div className="flex items-center justify-between gap-4">
                <div className="grid h-14 w-14 place-items-center rounded-2xl bg-[#14b8a6] text-white">
                  <GraduationCap size={28} />
                </div>
                <div dir="ltr" className="flex flex-wrap gap-1.5">
                  {LEVELS.map((lvl) => (
                    <span
                      key={lvl}
                      className="rounded-lg border border-white/20 bg-white/10 px-2.5 py-1 text-xs font-extrabold text-[#8ff4e8]"
                    >
                      {lvl}
                    </span>
                  ))}
                </div>
              </div>
              <p className="mt-8 text-xs font-extrabold uppercase tracking-[.16em] text-cyan-200">{ui.previewKicker}</p>
              <h2 className="mt-3 text-2xl font-extrabold">{ui.previewTitle}</h2>
              <div className="mt-7 space-y-3.5">
                {ui.previewPoints.map((item) => (
                  <div key={item} className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/10 p-4">
                    <CheckCircle2 size={19} className="mt-0.5 shrink-0 text-[#8ff4e8]" />
                    <span className="text-sm leading-6 text-blue-50">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </main>
      </div>
    );
  }

  // Contact gate after completing all 35 questions — asks ONLY Email or WhatsApp number
  if (testCompleted && !contactSubmitted) {
    return (
      <div dir={ui.dir} className="relative min-h-screen overflow-hidden bg-[#f7fbfc] text-[#0b2d5b]">
        <div
          className="theme-skyline-mask pointer-events-none fixed inset-x-0 bottom-0 z-0 h-[360px] overflow-hidden sm:h-[450px] lg:h-[520px]"
          aria-hidden="true"
        >
          <img src={germanySkyline} alt="" className="h-full w-full object-cover object-bottom opacity-[0.28] saturate-[0.95]" />
          <div className="absolute inset-0 bg-gradient-to-t from-transparent via-[#f7fbfc]/15 to-[#f7fbfc]/90" />
        </div>
        <header className="relative z-20 border-b border-[#dcebef] bg-white/95 backdrop-blur">
          <div className="mx-auto flex flex-wrap items-center justify-between gap-3 max-w-4xl px-5 py-4 lg:px-8">
            <span className="font-sans text-xl font-extrabold">
              Lingoin <span className="font-normal text-slate-400">/ {ui.headerSubtitle}</span>
            </span>
            <div className="flex flex-wrap items-center gap-3">
              {renderLanguageSwitcher()}
              <button type="button" onClick={onExit} className="text-sm font-bold text-slate-500 transition hover:text-[#0b2d5b]">
                {ui.exitBtn}
              </button>
            </div>
          </div>
        </header>

        <main className="relative z-10 mx-auto max-w-xl px-5 py-12 lg:py-20">
          <div className="overflow-hidden rounded-[2rem] border border-[#dcebef] bg-white shadow-2xl shadow-[#0b2d5b]/10">
            <div className="bg-[#0b2d5b] px-6 py-7 text-center text-white sm:px-8">
              <div className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-[#14b8a6] text-white shadow-lg">
                <Lock size={26} />
              </div>
              <span className="mt-4 inline-flex items-center gap-1.5 rounded-full border border-[#8ff4e8]/30 bg-white/10 px-3 py-1 text-xs font-extrabold tracking-wide text-[#8ff4e8]">
                <CheckCircle2 size={14} /> {ui.gateBadge}
              </span>
              <h1 className="mt-3 text-2xl font-extrabold sm:text-3xl">{ui.gateTitle}</h1>
              <p className="mt-2.5 text-sm leading-6 text-blue-100/85">{ui.gateSubtitle}</p>
            </div>

            <form onSubmit={handleContactSubmit} className="space-y-4 p-6 sm:p-8" noValidate>
              <div>
                <label htmlFor="pt-whatsapp" className="mb-1.5 block text-xs font-extrabold text-[#0b2d5b]">
                  {ui.whatsappLabel}
                </label>
                <div className="relative">
                  <Phone size={16} className="pointer-events-none absolute start-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input
                    id="pt-whatsapp"
                    type="tel"
                    dir="ltr"
                    value={studentWhatsapp}
                    onChange={(e) => {
                      setStudentWhatsapp(e.target.value);
                      if (contactError) setContactError(null);
                    }}
                    placeholder={ui.whatsappPlaceholder}
                    className="w-full rounded-xl border border-[#dcebef] bg-[#f7fbfc] py-3 pe-4 ps-10 text-sm font-semibold text-[#0b2d5b] outline-none transition focus:border-[#14b8a6] focus:bg-white"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="pt-email" className="mb-1.5 block text-xs font-extrabold text-[#0b2d5b]">
                  {ui.emailLabel}
                </label>
                <div className="relative">
                  <Mail size={16} className="pointer-events-none absolute start-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input
                    id="pt-email"
                    type="email"
                    dir="ltr"
                    value={studentEmail}
                    onChange={(e) => {
                      setStudentEmail(e.target.value);
                      if (contactError) setContactError(null);
                    }}
                    placeholder={ui.emailPlaceholder}
                    className="w-full rounded-xl border border-[#dcebef] bg-[#f7fbfc] py-3 pe-4 ps-10 text-sm font-semibold text-[#0b2d5b] outline-none transition focus:border-[#14b8a6] focus:bg-white"
                  />
                </div>
              </div>

              <p className="text-xs font-medium text-slate-500">{ui.contactHint}</p>

              {contactError && (
                <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs font-bold text-red-700">
                  {contactError}
                </div>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#14b8a6] px-6 py-3.5 text-sm font-extrabold text-white shadow-lg shadow-[#14b8a6]/25 transition hover:bg-[#0d9488] disabled:cursor-not-allowed disabled:opacity-65"
              >
                {submitting ? <Loader2 size={18} className="animate-spin" /> : <Send size={17} />}
                <span>{submitting ? ui.sendingBtn : ui.unlockBtn}</span>
              </button>
            </form>
          </div>
        </main>
      </div>
    );
  }

  // Results & Solutions view (localized in active page language; questions remain in German)
  if (testCompleted && contactSubmitted) {
    const { totalScore, level, perLevel } = computedResult;
    const info = LEVEL_INFO[level];

    return (
      <div dir={ui.dir} className="relative min-h-screen overflow-hidden bg-[#f7fbfc] text-[#0b2d5b]">
        <div
          className="theme-skyline-mask pointer-events-none fixed inset-x-0 bottom-0 z-0 h-[360px] overflow-hidden sm:h-[450px] lg:h-[520px]"
          aria-hidden="true"
        >
          <img src={germanySkyline} alt="" className="h-full w-full object-cover object-bottom opacity-[0.28] saturate-[0.95]" />
          <div className="absolute inset-0 bg-gradient-to-t from-transparent via-[#f7fbfc]/15 to-[#f7fbfc]/90" />
        </div>
        <header className="relative z-20 border-b border-[#dcebef] bg-white/95 backdrop-blur">
          <div className="mx-auto flex flex-wrap items-center justify-between gap-3 max-w-5xl px-5 py-4 lg:px-8">
            <span className="font-sans text-xl font-extrabold">Lingoin</span>
            <div className="flex flex-wrap items-center gap-3">
              {renderLanguageSwitcher()}
              <button type="button" onClick={onExit} className="text-sm font-bold text-slate-500 transition hover:text-[#0b2d5b]">
                {ui.backToSite}
              </button>
            </div>
          </div>
        </header>

        <main className="relative z-10 mx-auto max-w-4xl px-5 py-12 lg:py-16">
          <div className="text-center">
            <div className="mx-auto grid h-20 w-20 place-items-center rounded-3xl bg-[#d9f8f4] text-[#14b8a6]">
              <Award size={40} />
            </div>
            <span className="section-kicker mt-7 block">{ui.resultKicker}</span>
            <h1 className="mt-3 text-4xl font-extrabold sm:text-5xl">
              {ui.resultPrefix} <span className="text-[#14b8a6]">{info.names[activeLanguage]}</span>
            </h1>
            <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-slate-600">
              {info.descriptions[activeLanguage]} {info.nextSteps[activeLanguage]}
            </p>
          </div>

          <div className="mx-auto mt-9 rounded-3xl border border-[#dcebef] bg-white p-6 shadow-xl shadow-[#0b2d5b]/8 sm:p-8">
            <div className="flex items-center justify-between text-sm font-extrabold">
              <span>{ui.scoreLabel}</span>
              <span dir="ltr" className="text-base text-[#14b8a6]">
                {totalScore} / {QUESTIONS.length} ({Math.round((totalScore / QUESTIONS.length) * 100)}%)
              </span>
            </div>
            <div className="mt-3 h-3.5 rounded-full bg-[#e4eef1]">
              <div
                className="h-3.5 rounded-full bg-gradient-to-r from-[#14b8a6] to-[#0b2d5b] transition-all duration-700"
                style={{ width: `${Math.max((totalScore / QUESTIONS.length) * 100, 5)}%` }}
              />
            </div>

            <p className="mt-6 text-xs font-extrabold uppercase tracking-wider text-slate-400">{ui.breakdownTitle}</p>
            <div dir="ltr" className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-5">
              {LEVELS.map((lvl) => {
                const stat = perLevel[lvl];
                const pct = Math.round((stat.correct / stat.total) * 100);
                return (
                  <div
                    key={lvl}
                    className={`rounded-2xl border p-3.5 text-center ${
                      lvl === level ? 'border-[#14b8a6] bg-[#e8faf8]' : 'border-[#dcebef] bg-[#f7fbfc]'
                    }`}
                  >
                    <p className="text-xs font-extrabold text-[#0b2d5b]">{lvl}</p>
                    <p className="mt-1 text-lg font-extrabold text-[#0d8e83]">
                      {stat.correct}/{stat.total}
                    </p>
                    <div className="mt-2 h-1.5 rounded-full bg-[#dcebef]">
                      <div className="h-1.5 rounded-full bg-[#14b8a6]" style={{ width: `${pct}%` }} />
                    </div>
                  </div>
                );
              })}
            </div>

            <p className="mt-5 text-xs leading-6 text-slate-500">{ui.levelNote}</p>
          </div>

          <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
            <button
              type="button"
              onClick={restart}
              className="inline-flex items-center justify-center gap-2 rounded-full border border-[#dcebef] bg-white px-6 py-3 font-bold text-[#0b2d5b] transition hover:border-[#14b8a6]"
            >
              <RotateCcw size={17} />
              <span>{ui.retakeBtn}</span>
            </button>
            <button
              type="button"
              onClick={onBookCourse ?? onExit}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#f59e0b] px-6 py-3 font-extrabold text-[#0b2d5b] shadow-lg shadow-[#f59e0b]/20 transition hover:bg-[#ffb41d]"
            >
              <span>{ui.bookBtn}</span>
              <ForwardIcon size={17} />
            </button>
          </div>

          <div className="mt-10">
            <button
              type="button"
              onClick={() => setShowSolutions((prev) => !prev)}
              className="flex w-full items-center justify-between rounded-2xl border border-[#dcebef] bg-white px-6 py-4 text-sm font-extrabold text-[#0b2d5b] shadow-sm transition hover:border-[#14b8a6]"
            >
              <span>{showSolutions ? ui.hideSolutions : ui.showSolutions}</span>
              {showSolutions ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
            </button>

            {showSolutions && (
              <div className="mt-4 space-y-6">
                {LEVELS.map((lvl) => (
                  <div key={lvl} className="space-y-3">
                    <div className="flex items-center justify-between px-1">
                      <span className="inline-flex items-center gap-2 text-sm font-extrabold text-[#0b2d5b]">
                        <span dir="ltr" className="rounded-lg bg-[#0b2d5b] px-2.5 py-1 text-xs text-[#8ff4e8]">{lvl}</span>
                        <span>{LEVEL_INFO[lvl].names[activeLanguage]}</span>
                      </span>
                      <span dir="ltr" className="text-xs font-extrabold text-[#0d8e83]">
                        {perLevel[lvl].correct} / {perLevel[lvl].total}
                      </span>
                    </div>

                    {QUESTIONS.filter((q) => q.level === lvl).map((q) => {
                      const chosen = selectedAnswers[q.id - 1];
                      const isCorrect = chosen === q.answer;
                      const chosenText = chosen !== null && chosen !== undefined ? `${String.fromCharCode(65 + chosen)}) ${q.options[chosen]}` : '—';
                      const correctText = `${String.fromCharCode(65 + q.answer)}) ${q.options[q.answer]}`;

                      return (
                        <div
                          key={q.id}
                          className={`rounded-2xl border bg-white p-4 sm:p-5 ${
                            isCorrect ? 'border-emerald-200' : 'border-rose-200'
                          }`}
                        >
                          <div className="flex items-start justify-between gap-3">
                            <p dir="ltr" className="text-left text-sm font-extrabold text-[#0b2d5b] sm:text-base">
                              {q.id}. {q.prompt}
                            </p>
                            {isCorrect ? (
                              <CheckCircle2 size={20} className="mt-0.5 shrink-0 text-emerald-600" />
                            ) : (
                              <XCircle size={20} className="mt-0.5 shrink-0 text-rose-500" />
                            )}
                          </div>
                          <div className="mt-2.5 flex flex-wrap gap-x-5 gap-y-1 text-xs font-bold">
                            <span className={isCorrect ? 'text-emerald-700' : 'text-rose-600'}>
                              {ui.yourAnswerLabel} <span dir="ltr">{chosenText}</span>
                            </span>
                            {!isCorrect && (
                              <span className="text-emerald-700">
                                {ui.correctAnswerLabel} <span dir="ltr">{correctText}</span>
                              </span>
                            )}
                          </div>
                          <p className="mt-2 rounded-xl bg-[#f7fbfc] px-3.5 py-2.5 text-xs leading-5 text-slate-600">
                            {q.explanation[activeLanguage]}
                          </p>
                        </div>
                      );
                    })}
                  </div>
                ))}
              </div>
            )}
          </div>
        </main>
      </div>
    );
  }

  // Active Quiz View (Questions 1–35)
  const progress = ((currentQuestion + 1) / QUESTIONS.length) * 100;

  return (
    <div dir={ui.dir} className="relative min-h-screen overflow-hidden bg-[#f7fbfc] text-[#0b2d5b]">
      <div
        className="theme-skyline-mask pointer-events-none fixed inset-x-0 bottom-0 z-0 h-[360px] overflow-hidden sm:h-[450px] lg:h-[520px]"
        aria-hidden="true"
      >
        <img src={germanySkyline} alt="" className="h-full w-full object-cover object-bottom opacity-[0.28] saturate-[0.95]" />
        <div className="absolute inset-0 bg-gradient-to-t from-transparent via-[#f7fbfc]/15 to-[#f7fbfc]/90" />
      </div>
      <header className="relative z-20 border-b border-[#dcebef] bg-white/95 backdrop-blur">
        <div className="mx-auto flex flex-wrap items-center justify-between gap-3 max-w-4xl px-5 py-4 lg:px-8">
          <span className="font-sans text-xl font-extrabold">
            Lingoin <span className="font-normal text-slate-400">/ {ui.headerSubtitle}</span>
          </span>
          <div className="flex flex-wrap items-center gap-3">
            {renderLanguageSwitcher()}
            <button type="button" onClick={onExit} className="text-sm font-bold text-slate-500 transition hover:text-[#0b2d5b]">
              {ui.exitBtn}
            </button>
          </div>
        </div>
      </header>

      <main className="relative z-10 mx-auto max-w-3xl px-5 py-10 lg:py-16">
        <div className="mb-6 flex items-end justify-between gap-5">
          <h1 className="text-2xl font-extrabold sm:text-3xl">{ui.choosePrompt}</h1>
          <span dir="ltr" className="text-sm font-extrabold text-[#14b8a6]">
            {Math.round(progress)}%
          </span>
        </div>

        <div className="h-2 rounded-full bg-[#dcebef]">
          <div className="h-2 rounded-full bg-[#14b8a6] transition-all duration-300" style={{ width: `${progress}%` }} />
        </div>

        <div className="mt-8 rounded-[2rem] bg-white p-6 shadow-xl shadow-[#0b2d5b]/8 sm:p-10">
          <div className="flex items-center justify-between gap-3">
            <span className="inline-flex items-center gap-2 rounded-full bg-[#0b2d5b] px-3.5 py-1 text-xs font-extrabold tracking-wide text-[#8ff4e8]">
              {ui.questionLabel(currentQuestion + 1, QUESTIONS.length)}
            </span>
          </div>

          <h2 dir="ltr" className="mt-5 text-left text-xl font-extrabold leading-relaxed text-[#0b2d5b] sm:text-2xl">
            {question.prompt}
          </h2>

          <div dir="ltr" className="mt-7 space-y-3">
            {question.options.map((option, index) => (
              <button
                key={`${question.id}-${option}`}
                type="button"
                onClick={() => handleSelectOption(index)}
                className={`flex w-full items-center gap-4 rounded-2xl border p-4 text-left text-sm font-bold transition ${
                  currentSelected === index
                    ? 'border-[#14b8a6] bg-[#e8faf8] text-[#0b2d5b] shadow-sm'
                    : 'border-[#dcebef] bg-white text-slate-600 hover:border-[#14b8a6] hover:bg-[#f7fbfc]'
                }`}
              >
                <span
                  className={`grid h-9 w-9 shrink-0 place-items-center rounded-xl text-sm ${
                    currentSelected === index ? 'bg-[#14b8a6] text-white' : 'bg-[#edf5f6] text-slate-500'
                  }`}
                >
                  {String.fromCharCode(65 + index)}
                </span>
                <span>{option}</span>
              </button>
            ))}
          </div>

          <div className="mt-9 flex items-center justify-between border-t border-slate-100 pt-6">
            <button
              type="button"
              onClick={currentQuestion > 0 ? handlePrev : onExit}
              className="inline-flex items-center gap-1.5 text-sm font-bold text-slate-400 transition hover:text-[#0b2d5b]"
            >
              {currentQuestion > 0 && <BackIcon size={16} />}
              <span>{currentQuestion > 0 ? ui.previousBtn : ui.exitBtn}</span>
            </button>
            <button
              type="button"
              disabled={currentSelected === null}
              onClick={handleNext}
              className="inline-flex items-center gap-2 rounded-full bg-[#0b2d5b] px-6 py-3 text-sm font-extrabold text-white transition hover:bg-[#08254b] disabled:cursor-not-allowed disabled:opacity-40"
            >
              <span>{currentQuestion === QUESTIONS.length - 1 ? ui.finishBtn : ui.nextBtn}</span>
              <ForwardIcon size={17} />
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}
