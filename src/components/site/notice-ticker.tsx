"use client";

import { Pause, Play, Sparkles } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

import { placeholderNotices } from "@/content/placeholders";

function NoticeSet({ hidden = false }: { hidden?: boolean }) {
  return (
    <div
      aria-hidden={hidden || undefined}
      className="flex shrink-0 items-center"
    >
      {placeholderNotices.map((notice) => (
        <div
          key={notice.slug}
          className="flex items-center gap-3 border-r border-white/15 px-5 py-3 last:border-r-0"
        >
          <span className="shrink-0 rounded-sm bg-saffron-400 px-1.5 py-0.5 text-[0.6rem] font-bold tracking-[0.1em] text-navy-950 uppercase">
            {notice.label}
          </span>
          <span className="max-w-[34rem] truncate text-xs font-medium text-white/85 sm:text-[0.8rem]">
            {notice.title}
          </span>
          <span className="hidden shrink-0 text-[0.68rem] text-white/65 xl:inline">
            {notice.dateLabel}
          </span>
        </div>
      ))}
    </div>
  );
}

export function NoticeTicker() {
  const [paused, setPaused] = useState(false);

  return (
    <section
      aria-label="Latest school updates"
      className="border-y border-white/10 bg-navy-900"
    >
      <div className="mx-auto flex w-full max-w-[1440px] items-center">
        <Link
          href="/notices"
          className="flex shrink-0 items-center gap-2 self-stretch bg-navy-950 px-4 transition hover:bg-navy-900 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-saffron-400 sm:px-6"
        >
          <Sparkles
            aria-hidden="true"
            className="size-3.5 text-saffron-400"
          />
          <span className="text-[0.65rem] font-bold tracking-[0.14em] text-saffron-400 uppercase">
            Latest
          </span>
        </Link>

        <div className="ticker min-w-0 flex-1 overflow-hidden">
          <div
            className="ticker-track flex w-max"
            style={{ animationPlayState: paused ? "paused" : "running" }}
          >
            <NoticeSet />
            <NoticeSet hidden />
          </div>
        </div>

        <button
          type="button"
          onClick={() => setPaused((value) => !value)}
          aria-label={paused ? "Resume updates ticker" : "Pause updates ticker"}
          className="flex size-9 shrink-0 items-center justify-center border-l border-white/10 text-white/65 transition hover:bg-white/5 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-saffron-400"
        >
          {paused ? (
            <Play aria-hidden="true" className="size-3.5" />
          ) : (
            <Pause aria-hidden="true" className="size-3.5" />
          )}
        </button>
      </div>
    </section>
  );
}
