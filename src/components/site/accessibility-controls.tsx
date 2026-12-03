"use client";

import { useEffect, useState, useSyncExternalStore } from "react";

const SCALES = [100, 112.5, 125] as const;
type Scale = (typeof SCALES)[number];

type Contrast = "normal" | "high";

const contrastListeners = new Set<() => void>();

function getContrastSnapshot(): Contrast {
  if (typeof window === "undefined") return "normal";
  return window.localStorage.getItem("tgms-contrast") === "high"
    ? "high"
    : "normal";
}

function getContrastServerSnapshot(): Contrast {
  return "normal";
}

function subscribeContrast(listener: () => void) {
  contrastListeners.add(listener);
  return () => {
    contrastListeners.delete(listener);
  };
}

function emitContrastChange() {
  for (const listener of contrastListeners) listener();
}

function setContrastMode(mode: Contrast) {
  window.localStorage.setItem("tgms-contrast", mode);
  document.documentElement.classList.toggle(
    "contrast-high",
    mode === "high",
  );
  emitContrastChange();
}

export function AccessibilityControls() {
  const [scale, setScale] = useState<Scale>(100);
  const contrast = useSyncExternalStore(
    subscribeContrast,
    getContrastSnapshot,
    getContrastServerSnapshot,
  );

  useEffect(() => {
    document.documentElement.style.fontSize = `${scale}%`;

    return () => {
      document.documentElement.style.fontSize = "";
    };
  }, [scale]);

  return (
    <div className="flex items-center gap-2">
      <div
        className="flex items-center overflow-hidden rounded border border-slate-300 bg-white"
        role="group"
        aria-label="Contrast mode"
      >
        <button
          type="button"
          aria-label="Normal contrast"
          aria-pressed={contrast === "normal"}
          onClick={() => contrast === "high" && setContrastMode("normal")}
          className="flex h-6 items-center px-2 text-[0.68rem] font-bold text-navy-900 transition hover:bg-navy-50 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-saffron-500 aria-pressed:bg-navy-900 aria-pressed:text-white"
        >
          ◐
        </button>
        <button
          type="button"
          aria-label="High contrast"
          aria-pressed={contrast === "high"}
          onClick={() => contrast === "normal" && setContrastMode("high")}
          className="flex h-6 items-center border-l border-slate-200 px-2 text-[0.68rem] font-bold text-navy-900 transition hover:bg-navy-50 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-saffron-500 aria-pressed:bg-navy-900 aria-pressed:text-white"
        >
          ◑
        </button>
      </div>
      <span className="hidden text-[0.65rem] font-semibold tracking-[0.1em] text-slate-600 uppercase md:inline">
        Text size
      </span>
      <div
        className="flex items-center overflow-hidden rounded border border-slate-300 bg-white"
        role="group"
        aria-label="Text size"
      >
        {SCALES.map((value, index) => {
          const label = [
            "Default text size (A)",
            "Large text size (A+)",
            "Largest text size (A++)",
          ][index]!;
          return (
            <button
              key={value}
              type="button"
              aria-label={label}
              aria-pressed={scale === value}
              onClick={() => setScale(value)}
              className="flex h-6 min-w-7 items-center justify-center border-l border-slate-200 px-1.5 text-[0.68rem] font-bold text-navy-900 transition first:border-l-0 hover:bg-navy-50 focus-visible:z-10 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-saffron-500 aria-pressed:bg-navy-900 aria-pressed:text-white"
            >
              {index === 0 ? "A" : index === 1 ? "A+" : "A++"}
            </button>
          );
        })}
      </div>
      <span className="sr-only" aria-live="polite">
        Text size set to {scale} percent.
      </span>
    </div>
  );
}
