import type * as React from "react";

import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
  titleClassName?: string;
  as?: "h1" | "h2" | "h3";
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  className,
  titleClassName,
  as: Heading = "h2",
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "max-w-2xl",
        align === "center" && "mx-auto text-center",
        className,
      )}
    >
      {eyebrow ? (
        <p className="mb-3 flex items-center gap-3 text-[0.7rem] font-bold tracking-[0.18em] text-saffron-800 uppercase">
          <span className="h-px w-7 bg-saffron-500" aria-hidden="true" />
          {eyebrow}
        </p>
      ) : null}
      <Heading
        className={cn(
          "font-serif text-3xl leading-[1.12] font-semibold tracking-[-0.02em] text-navy-950 text-balance sm:text-4xl lg:text-[2.7rem]",
          titleClassName,
        )}
      >
        {title}
      </Heading>
      {description ? (
        <p className="mt-4 max-w-xl text-[0.98rem] leading-7 text-slate-600">
          {description}
        </p>
      ) : null}
    </div>
  );
}
