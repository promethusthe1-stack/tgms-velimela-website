import { ArrowRight } from "lucide-react";
import Link from "next/link";

import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";

type PageCtaProps = {
  eyebrow?: string;
  title: string;
  description: string;
  primary: { label: string; href: string };
  secondary?: { label: string; href: string };
};

export function PageCta({
  eyebrow = "Need help?",
  title,
  description,
  primary,
  secondary,
}: PageCtaProps) {
  return (
    <section className="relative overflow-hidden bg-saffron-400 py-12 text-navy-950 sm:py-14">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 pattern-dots opacity-25"
      />
      <Container className="relative flex flex-col gap-7 lg:flex-row lg:items-center lg:justify-between">
        <div className="max-w-3xl">
          <p className="text-[0.68rem] font-bold tracking-[0.18em] text-navy-800 uppercase">
            {eyebrow}
          </p>
          <h2 className="mt-2 font-serif text-3xl leading-tight font-semibold tracking-[-0.02em] text-navy-950 sm:text-4xl">
            {title}
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-navy-900/75 sm:text-base">
            {description}
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Button asChild variant="primary" size="lg">
            <Link href={primary.href}>
              {primary.label}
              <ArrowRight aria-hidden="true" />
            </Link>
          </Button>
          {secondary ? (
            <Button
              asChild
              variant="outline"
              size="lg"
              className="border-navy-900/30 bg-transparent hover:bg-white/25"
            >
              <Link href={secondary.href}>{secondary.label}</Link>
            </Button>
          ) : null}
        </div>
      </Container>
    </section>
  );
}
