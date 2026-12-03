"use client";

import { Home, RotateCcw } from "lucide-react";
import Link from "next/link";
import { useEffect } from "react";

import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";

export default function ErrorPage({
  error,
  retry,
}: {
  error: unknown;
  retry: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <section className="bg-paper py-20 sm:py-28">
      <Container size="narrow">
        <div className="mx-auto max-w-xl rounded-xl border border-navy-100 bg-white p-8 text-center shadow-sm sm:p-10">
          <span className="mx-auto flex size-14 items-center justify-center rounded-full border border-saffron-200 bg-saffron-50 text-saffron-800">
            <RotateCcw aria-hidden="true" className="size-6" />
          </span>
          <p className="mt-6 text-[0.65rem] font-bold tracking-[0.18em] text-saffron-800 uppercase">
            Something went wrong
          </p>
          <h1 className="mt-2 font-serif text-4xl font-semibold tracking-[-0.02em] text-navy-950 sm:text-5xl">
            This page could not be loaded.
          </h1>
          <p className="mt-4 text-sm leading-7 text-slate-600">
            The page may be temporarily unavailable. Try again, or return to the
            homepage. No personal information has been submitted.
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <Button type="button" onClick={() => retry()}>
              <RotateCcw aria-hidden="true" />
              Try again
            </Button>
            <Button asChild variant="outline">
              <Link href="/">
                <Home aria-hidden="true" />
                Return to homepage
              </Link>
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
