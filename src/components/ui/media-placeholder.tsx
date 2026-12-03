import type * as React from "react";

import { cn } from "@/lib/utils";

const toneClasses = {
  campus:
    "bg-[linear-gradient(135deg,#153b62_0%,#0b2a4a_48%,#071c33_100%)]",
  terracotta:
    "bg-[linear-gradient(140deg,#bc6048_0%,#8f3d2c_55%,#5d251b_100%)]",
  green:
    "bg-[linear-gradient(140deg,#417b63_0%,#245545_55%,#163b30_100%)]",
  gold:
    "bg-[linear-gradient(140deg,#d99a1e_0%,#a86a0a_55%,#6b4308_100%)]",
  blue:
    "bg-[linear-gradient(140deg,#3c6f9b_0%,#234f77_55%,#163553_100%)]",
  violet:
    "bg-[linear-gradient(140deg,#6e5a8e_0%,#4b3b68_55%,#2f2446_100%)]",
  teal:
    "bg-[linear-gradient(140deg,#407c82_0%,#275d63_55%,#173f44_100%)]",
} as const;

export type MediaTone = keyof typeof toneClasses;

type MediaPlaceholderProps = {
  label: string;
  tone?: MediaTone;
  className?: string;
  icon?: React.ReactNode;
  showLabel?: boolean;
};

export function MediaPlaceholder({
  label,
  tone = "campus",
  className,
  icon,
  showLabel = true,
}: MediaPlaceholderProps) {
  return (
    <div
      role="img"
      aria-label={label}
      className={cn(
        "relative isolate overflow-hidden",
        toneClasses[tone],
        className,
      )}
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-[0.17] [background-image:linear-gradient(30deg,#fff_1px,transparent_1px),linear-gradient(120deg,#fff_1px,transparent_1px)] [background-size:34px_34px]"
      />
      <div
        aria-hidden="true"
        className="absolute -right-16 -bottom-20 size-64 rounded-full border-[30px] border-white/10"
      />
      <div
        aria-hidden="true"
        className="absolute -top-16 -left-10 size-48 rounded-full bg-white/[0.06] blur-2xl"
      />
      {icon ? (
        <div
          aria-hidden="true"
          className="absolute inset-0 flex items-center justify-center text-white/55"
        >
          {icon}
        </div>
      ) : null}
      {showLabel ? (
        <span className="absolute right-3 bottom-3 rounded-full border border-white/20 bg-navy-950/40 px-2.5 py-1 text-[0.65rem] font-semibold tracking-[0.06em] text-white/80 uppercase backdrop-blur-sm">
          Photo placeholder
        </span>
      ) : null}
    </div>
  );
}
