import { ArrowLeft, Compass } from "lucide-react";
import Link from "next/link";

import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";

export default function NotFound() {
  return (
    <section className="bg-paper py-20 sm:py-28">
      <Container size="narrow">
        <div className="mx-auto max-w-xl text-center">
          <span className="mx-auto flex size-14 items-center justify-center rounded-full border border-saffron-200 bg-saffron-50 text-saffron-800">
            <Compass aria-hidden="true" className="size-6" />
          </span>
          <p className="mt-6 text-[0.65rem] font-bold tracking-[0.18em] text-saffron-800 uppercase">
            Error 404
          </p>
          <h1 className="mt-2 font-serif text-4xl font-semibold tracking-[-0.02em] text-navy-950 sm:text-5xl">
            This page could not be found.
          </h1>
          <p className="mt-4 text-sm leading-7 text-slate-600">
            The link may be out of date, or the page may not have been published
            yet. You can return to the homepage or use the main navigation.
          </p>
          <div className="mt-7 flex justify-center">
            <Button asChild size="lg">
              <Link href="/">
                <ArrowLeft aria-hidden="true" />
                Return to homepage
              </Link>
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
