import { useCallback, useEffect, useId, useRef, useState } from 'react';
import { Check, RefreshCw, ShieldCheck } from 'lucide-react';

type Language = 'en' | 'fr' | 'de' | 'ar';

type TurnstileRenderOptions = {
  sitekey: string;
  theme?: 'light' | 'dark' | 'auto';
  language?: string;
  callback?: (token: string) => void;
  'expired-callback'?: () => void;
  'error-callback'?: () => void;
};

type TurnstileApi = {
  render: (container: HTMLElement, options: TurnstileRenderOptions) => string;
  reset: (widgetId?: string) => void;
  remove: (widgetId: string) => void;
};

declare global {
  interface Window {
    turnstile?: TurnstileApi;
  }
}

type HumanVerificationProps = {
  language: Language;
  resetSignal: number;
  onVerifiedChange: (verified: boolean, token: string | null) => void;
};

const copyByLang: Record<
  Language,
  {
    dir: 'ltr' | 'rtl';
    checkboxLabel: string;
    badgeLabel: string;
    promptPrefix: string;
    placeholder: string;
    verifyBtn: string;
    refreshAria: string;
    verifiedLabel: string;
    wrongAnswer: string;
    cloudflareLoading: string;
  }
> = {
  en: {
    dir: 'ltr',
    checkboxLabel: 'Verify you are human',
    badgeLabel: 'Bot Protection',
    promptPrefix: 'Quick check: What is',
    placeholder: 'Answer',
    verifyBtn: 'Verify',
    refreshAria: 'New verification challenge',
    verifiedLabel: 'Verified — you are human',
    wrongAnswer: 'Incorrect answer, please try again.',
    cloudflareLoading: 'Loading Cloudflare verification...',
  },
  fr: {
    dir: 'ltr',
    checkboxLabel: 'Vérifier que vous êtes humain',
    badgeLabel: 'Protection anti-bot',
    promptPrefix: 'Vérification rapide : Combien font',
    placeholder: 'Réponse',
    verifyBtn: 'Vérifier',
    refreshAria: 'Nouveau défi de vérification',
    verifiedLabel: 'Vérifié — vous êtes bien humain',
    wrongAnswer: 'Réponse incorrecte, veuillez réessayer.',
    cloudflareLoading: 'Chargement de la vérification Cloudflare...',
  },
  de: {
    dir: 'ltr',
    checkboxLabel: 'Bestätigen Sie, dass Sie ein Mensch sind',
    badgeLabel: 'Bot-Schutz',
    promptPrefix: 'Kurzer Check: Was ergibt',
    placeholder: 'Antwort',
    verifyBtn: 'Prüfen',
    refreshAria: 'Neue Aufgabe laden',
    verifiedLabel: 'Verifiziert — Mensch bestätigt',
    wrongAnswer: 'Falsche Antwort, bitte erneut versuchen.',
    cloudflareLoading: 'Cloudflare-Prüfung wird geladen...',
  },
  ar: {
    dir: 'rtl',
    checkboxLabel: 'تحقق من أنك إنسان',
    badgeLabel: 'حماية ضد البوتات',
    promptPrefix: 'تحقق سريع: كم يساوي',
    placeholder: 'الإجابة',
    verifyBtn: 'تأكيد',
    refreshAria: 'تحديث سؤال التحقق',
    verifiedLabel: 'تم التحقق بنجاح — أنت إنسان',
    wrongAnswer: 'إجابة غير صحيحة، يرجى المحاولة مرة أخرى.',
    cloudflareLoading: 'جارٍ تحميل تحقق Cloudflare...',
  },
};

const TURNSTILE_SCRIPT_SRC = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';
let turnstileLoaderPromise: Promise<TurnstileApi | null> | null = null;

function loadTurnstileScript(): Promise<TurnstileApi | null> {
  if (typeof window === 'undefined') return Promise.resolve(null);
  if (window.turnstile) return Promise.resolve(window.turnstile);
  if (turnstileLoaderPromise) return turnstileLoaderPromise;

  turnstileLoaderPromise = new Promise((resolve) => {
    const existing = document.querySelector<HTMLScriptElement>(`script[src="${TURNSTILE_SCRIPT_SRC}"]`);
    const finish = () => resolve(window.turnstile ?? null);

    if (existing) {
      existing.addEventListener('load', finish, { once: true });
      existing.addEventListener('error', () => resolve(null), { once: true });
      window.setTimeout(() => resolve(window.turnstile ?? null), 4000);
      return;
    }

    const script = document.createElement('script');
    script.src = TURNSTILE_SCRIPT_SRC;
    script.async = true;
    script.defer = true;
    script.onload = finish;
    script.onerror = () => resolve(null);
    document.head.appendChild(script);
    window.setTimeout(() => resolve(window.turnstile ?? null), 5000);
  });

  return turnstileLoaderPromise;
}

function generateChallenge(): { a: number; b: number } {
  const a = Math.floor(Math.random() * 8) + 2; // 2..9
  const b = Math.floor(Math.random() * 8) + 1; // 1..8
  return { a, b };
}

export function HumanVerification({ language, resetSignal, onVerifiedChange }: HumanVerificationProps) {
  const siteKey = (import.meta.env.VITE_TURNSTILE_SITE_KEY as string | undefined)?.trim() ?? '';
  const ui = copyByLang[language];
  const inputId = useId();

  const [useFallbackChallenge, setUseFallbackChallenge] = useState(!siteKey);
  const [turnstileReady, setTurnstileReady] = useState(false);
  const [challengeOpen, setChallengeOpen] = useState(false);
  const [verified, setVerified] = useState(false);
  const [challenge, setChallenge] = useState(generateChallenge);
  const [answer, setAnswer] = useState('');
  const [answerError, setAnswerError] = useState(false);

  const turnstileContainerRef = useRef<HTMLDivElement | null>(null);
  const widgetIdRef = useRef<string | null>(null);
  const mountedAtRef = useRef<number>(Date.now());
  const onVerifiedChangeRef = useRef(onVerifiedChange);
  onVerifiedChangeRef.current = onVerifiedChange;

  const resetLocalChallenge = useCallback(() => {
    setVerified(false);
    setChallengeOpen(false);
    setAnswer('');
    setAnswerError(false);
    setChallenge(generateChallenge());
    mountedAtRef.current = Date.now();
    onVerifiedChangeRef.current(false, null);
  }, []);

  // Mount / re-render official Cloudflare Turnstile when VITE_TURNSTILE_SITE_KEY is configured
  useEffect(() => {
    if (!siteKey) {
      setUseFallbackChallenge(true);
      return;
    }

    let cancelled = false;
    setUseFallbackChallenge(false);
    setTurnstileReady(false);
    onVerifiedChangeRef.current(false, null);

    loadTurnstileScript().then((api) => {
      if (cancelled) return;
      if (!api || !turnstileContainerRef.current) {
        setUseFallbackChallenge(true);
        return;
      }

      try {
        if (widgetIdRef.current) {
          api.remove(widgetIdRef.current);
          widgetIdRef.current = null;
        }
        widgetIdRef.current = api.render(turnstileContainerRef.current, {
          sitekey: siteKey,
          theme: 'light',
          language,
          callback: (token: string) => {
            setVerified(true);
            onVerifiedChangeRef.current(true, token);
          },
          'expired-callback': () => {
            setVerified(false);
            onVerifiedChangeRef.current(false, null);
          },
          'error-callback': () => {
            setUseFallbackChallenge(true);
            onVerifiedChangeRef.current(false, null);
          },
        });
        setTurnstileReady(true);
      } catch {
        setUseFallbackChallenge(true);
      }
    });

    return () => {
      cancelled = true;
      if (widgetIdRef.current && window.turnstile) {
        try {
          window.turnstile.remove(widgetIdRef.current);
        } catch {
          // ignore cleanup errors
        }
        widgetIdRef.current = null;
      }
    };
  }, [siteKey, language]);

  // Reset verification state after form submission
  useEffect(() => {
    if (resetSignal === 0) return;
    if (!useFallbackChallenge && widgetIdRef.current && window.turnstile) {
      try {
        window.turnstile.reset(widgetIdRef.current);
      } catch {
        // ignore reset error
      }
      setVerified(false);
      onVerifiedChangeRef.current(false, null);
      return;
    }
    resetLocalChallenge();
  }, [resetSignal, useFallbackChallenge, resetLocalChallenge]);

  const expected = challenge.a + challenge.b;

  const verifyAnswer = (rawValue: string) => {
    const trimmed = rawValue.trim();
    if (!trimmed) return;
    const numeric = Number(trimmed);
    // Reject instant automated DOM fills (< 700ms after mounting/opening)
    if (Date.now() - mountedAtRef.current < 700) {
      setChallenge(generateChallenge());
      setAnswer('');
      return;
    }
    if (Number.isInteger(numeric) && numeric === expected) {
      setAnswerError(false);
      setVerified(true);
      setChallengeOpen(false);
      onVerifiedChangeRef.current(true, `human-verified-${challenge.a}-${challenge.b}`);
    } else {
      setAnswerError(true);
    }
  };

  if (!useFallbackChallenge && siteKey) {
    return (
      <div
        dir={ui.dir}
        className="rounded-2xl border border-[#dcebef] bg-[#f8fbfc] px-4 py-3.5 transition-colors"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div ref={turnstileContainerRef} className="min-h-[65px]" />
          {!turnstileReady && (
            <span className="text-xs font-semibold text-slate-500">{ui.cloudflareLoading}</span>
          )}
        </div>
      </div>
    );
  }

  return (
    <div
      dir={ui.dir}
      className={`rounded-2xl border px-4 py-3.5 transition-all ${
        verified
          ? 'border-[#14b8a6]/45 bg-[#eefcf9]'
          : answerError
            ? 'border-[#f59e0b]/60 bg-[#fffaf0]'
            : 'border-[#dcebef] bg-[#f8fbfc]'
      }`}
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => {
            if (verified) return;
            setChallengeOpen((prev) => !prev);
            setAnswerError(false);
          }}
          aria-pressed={verified}
          className="flex items-center gap-3 text-start focus:outline-none"
        >
          <span
            className={`grid h-6 w-6 shrink-0 place-items-center rounded-md border-2 transition ${
              verified
                ? 'border-[#14b8a6] bg-[#14b8a6] text-white'
                : 'border-[#0b2d5b]/30 bg-white text-transparent hover:border-[#14b8a6]'
            }`}
          >
            <Check size={15} strokeWidth={3} />
          </span>
          <span className={`text-sm font-bold ${verified ? 'text-[#0d8e83]' : 'text-[#0b2d5b]'}`}>
            {verified ? ui.verifiedLabel : ui.checkboxLabel}
          </span>
        </button>

        <div className="flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-slate-500">
          <ShieldCheck size={15} className="text-[#14b8a6]" />
          <span>{ui.badgeLabel}</span>
        </div>
      </div>

      {challengeOpen && !verified && (
        <div className="mt-3 flex flex-wrap items-center gap-2.5 border-t border-[#dcebef] pt-3">
          <label htmlFor={inputId} className="text-xs font-bold text-[#0b2d5b]">
            {ui.promptPrefix}{' '}
            <span dir="ltr" className="mx-1 inline-block rounded-md bg-white px-2 py-0.5 font-extrabold text-[#0b2d5b] ring-1 ring-[#dcebef]">
              {challenge.a} + {challenge.b}
            </span>
            ?
          </label>
          <div className="flex items-center gap-2">
            <input
              id={inputId}
              type="text"
              inputMode="numeric"
              dir="ltr"
              autoFocus
              autoComplete="off"
              maxLength={3}
              value={answer}
              onChange={(e) => {
                const cleaned = e.target.value.replace(/[^\d]/g, '');
                setAnswer(cleaned);
                setAnswerError(false);
                if (Number(cleaned) === expected && cleaned.length >= String(expected).length) {
                  verifyAnswer(cleaned);
                }
              }}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  e.preventDefault();
                  verifyAnswer(answer);
                }
              }}
              placeholder={ui.placeholder}
              className="h-9 w-20 rounded-xl border border-[#dcebef] bg-white px-3 text-center text-sm font-bold text-[#0b2d5b] outline-none transition focus:border-[#14b8a6] focus:ring-2 focus:ring-[#14b8a6]/15"
            />
            <button
              type="button"
              onClick={() => verifyAnswer(answer)}
              className="h-9 rounded-xl bg-[#0b2d5b] px-3.5 text-xs font-extrabold text-white transition hover:bg-[#14b8a6]"
            >
              {ui.verifyBtn}
            </button>
            <button
              type="button"
              onClick={() => {
                setChallenge(generateChallenge());
                setAnswer('');
                setAnswerError(false);
              }}
              aria-label={ui.refreshAria}
              title={ui.refreshAria}
              className="grid h-9 w-9 place-items-center rounded-xl border border-[#dcebef] bg-white text-slate-500 transition hover:border-[#14b8a6] hover:text-[#0b2d5b]"
            >
              <RefreshCw size={14} />
            </button>
          </div>
          {answerError && (
            <p className="w-full text-xs font-semibold text-[#b45309]">{ui.wrongAnswer}</p>
          )}
        </div>
      )}
    </div>
  );
}
