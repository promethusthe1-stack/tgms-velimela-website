import type * as React from "react";

import { Breadcrumbs, type BreadcrumbItem } from "@/components/site/breadcrumbs";
import { Badge } from "@/components/ui/badge";
import { Container } from "@/components/ui/container";
import { cn } from "@/lib/utils";

type PageHeroProps = {
  eyebrow: string;
  title: string;
  description: string;
  breadcrumbs: BreadcrumbItem[];
  badge?: string;
  aside?: React.ReactNode;
  actions?: React.ReactNode;
};

export function PageHero({
  eyebrow,
  title,
  description,
  breadcrumbs,
  badge,
  aside,
  actions,
}: PageHeroProps) {
  return (
    <section className="relative isolate overflow-hidden bg-navy-950 text-white">
      <div
        aria-hidden="true"
        className="absolute inset-0 pattern-grid opacity-30"
      />
      <div
        aria-hidden="true"
        className="absolute -top-32 right-0 size-96 rounded-full bg-saffron-500/10 blur-3xl"
      />
      <Container className="relative py-10 sm:py-14 lg:py-16">
        <Breadcrumbs items={breadcrumbs} />

        <div
          className={cn(
            "mt-7 grid gap-8",
            aside && "lg:grid-cols-[1.2fr_0.8fr] lg:items-end lg:gap-12",
          )}
        >
          <div className="max-w-3xl">
            <p className="flex items-center gap-3 text-[0.68rem] font-bold tracking-[0.2em] text-saffron-300 uppercase">
              <span className="h-px w-8 bg-saffron-400" aria-hidden="true" />
              {eyebrow}
            </p>
            <h1 className="mt-3 font-serif text-[2.1rem] leading-[1.08] font-semibold tracking-[-0.03em] text-balance sm:text-5xl lg:text-[3.4rem]">
              {title}
            </h1>
            <p className="mt-4 max-w-2xl text-sm leading-7 text-white/70 sm:text-base">
              {description}
            </p>
            {badge ? (
              <div className="mt-5">
                <Badge
                  variant="outline"
                  className="border-white/20 bg-white/5 text-white/80"
                >
                  {badge}
                </Badge>
              </div>
            ) : null}
            {actions ? (
              <div className="mt-6 flex flex-wrap items-center gap-3">
                {actions}
              </div>
            ) : null}
          </div>
          {aside ? <div className="min-w-0">{aside}</div> : null}
        </div>
      </Container>
    </section>
  );
}
