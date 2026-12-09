"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import { usePathname } from "next/navigation";

type Language = "en" | "te";

const listeners = new Set<() => void>();

function getSnapshot(): Language {
  if (typeof window === "undefined") return "en";
  return window.localStorage.getItem("tgms-language") === "te"
    ? "te"
    : "en";
}

function getServerSnapshot(): Language {
  return "en";
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

function emitChange() {
  for (const listener of listeners) listener();
}

import { teDictionary } from "@/lib/te-dictionary";

const LanguageContext = createContext<{
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (text: string) => string;
}>({
  language: "en",
  setLanguage: () => undefined,
  t: (text) => text,
});

const TRANSLATIONS: Record<string, string> = {
  "Government of Telangana": "తెలంగాణ ప్రభుత్వం",
  "School Education Department": "పాఠశాల విద్యా శాఖ",
  Home: "హోమ్",
  About: "మా గురించి",
  Staff: "సిబ్బంది",
  Academics: "విద్యా విషయాలు",
  Admissions: "ప్రవేశాలు",
  Notices: "నోటీసులు",
  Gallery: "గ్యాలరీ",
  Contact: "సంప్రదించండి",
  Menu: "మెనూ",
  "Close navigation menu": "నావిగేషన్ మెనూ మూసివేయి",
  "Open navigation menu": "నావిగేషన్ మెనూ తెరవండి",
};

export function LanguageProvider({ children }: { children: ReactNode }) {
  const language = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot,
  );

  useEffect(() => {
    document.documentElement.lang = language === "te" ? "te" : "en-IN";
  }, [language]);

  const setLanguage = useCallback((lang: Language) => {
    window.localStorage.setItem("tgms-language", lang);
    emitChange();
  }, []);

  const t = useCallback(
    (text: string) => (language === "te" ? (TRANSLATIONS[text] ?? text) : text),
    [language],
  );

  const value = useMemo(
    () => ({ language, setLanguage, t }),
    [language, setLanguage, t],
  );

  return (
    <LanguageContext.Provider value={value}>
      <DomTranslator />
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}

/**
 * When Telugu is selected, replaces matching text nodes across the whole
 * page (headings, paragraphs, buttons, labels) with Telugu translations.
 * Strings without a dictionary entry stay in English.
 */
function DomTranslator() {
  const { language } = useLanguage();
  const pathname = usePathname();

  useEffect(() => {
    if (language !== "te") {
      return;
    }

    const translateNode = (node: Node) => {
      if (node.nodeType !== Node.TEXT_NODE) return;
      const text = node.nodeValue?.trim();
      if (!text) return;
      const translated = teDictionary[text];
      if (translated && translated !== text) {
        node.nodeValue = node.nodeValue?.replace(text, translated) ?? null;
      }
    };

    const walk = () => {
      const walker = document.createTreeWalker(
        document.body,
        NodeFilter.SHOW_TEXT,
      );
      // Skip nodes inside the language toggle itself.
      while (walker.nextNode()) {
        const node = walker.currentNode;
        const parent = node.parentElement;
        if (!parent) continue;
        if (parent.closest("[data-no-translate]")) continue;
        translateNode(node);
      }
    };

    walk();

    const observer = new MutationObserver(() => {
      observer.disconnect();
      walk();
      observer.observe(document.body, {
        childList: true,
        subtree: true,
        characterData: true,
      });
    });
    observer.observe(document.body, {
      childList: true,
      subtree: true,
      characterData: true,
    });

    return () => observer.disconnect();
  }, [language, pathname]);

  return null;
}

export function LanguageToggle() {  const { language, setLanguage } = useLanguage();

  return (
    <div
      className="flex items-center overflow-hidden rounded border border-slate-300 bg-white"
      role="group"
      aria-label="Language selection"
    >
      <button
        type="button"
        aria-pressed={language === "en"}
        onClick={() => setLanguage("en")}
        className="flex h-6 items-center border-l border-slate-200 px-2 text-[0.68rem] font-bold text-navy-900 transition first:border-l-0 hover:bg-navy-50 focus-visible:z-10 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-saffron-500 aria-pressed:bg-navy-900 aria-pressed:text-white"
      >
        English
      </button>
      <button
        type="button"
        aria-pressed={language === "te"}
        onClick={() => setLanguage("te")}
        className="flex h-6 items-center border-l border-slate-200 px-2 text-[0.75rem] font-semibold text-navy-900 transition hover:bg-navy-50 focus-visible:z-10 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-saffron-500 aria-pressed:bg-navy-900 aria-pressed:text-white"
      >
        తెలుగు
      </button>
    </div>
  );
}

export function TopBarLabels({
  state,
  department,
}: {
  state: string;
  department: string;
}) {
  const { t } = useLanguage();

  return (
    <>
      <span className="font-semibold text-slate-700">{t(state)}</span>
      <span className="mx-2 text-slate-400" aria-hidden="true">
        |
      </span>
      {t(department)}
    </>
  );
}
