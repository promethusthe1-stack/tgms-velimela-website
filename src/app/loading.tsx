import { Container } from "@/components/ui/container";

export default function Loading() {
  return (
    <div role="status" aria-live="polite" aria-busy="true">
      <span className="sr-only">Loading page content…</span>
      <section className="bg-navy-950 py-14 text-white sm:py-20">
        <Container>
          <div className="h-3 w-40 animate-pulse rounded bg-white/15" />
          <div className="mt-6 h-10 w-full max-w-2xl animate-pulse rounded bg-white/15 sm:h-12" />
          <div className="mt-4 h-4 w-full max-w-xl animate-pulse rounded bg-white/10" />
          <div className="mt-2 h-4 w-full max-w-lg animate-pulse rounded bg-white/10" />
        </Container>
      </section>
      <section className="bg-paper py-14 sm:py-20">
        <Container>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 6 }, (_, index) => (
              <div
                key={index}
                className="rounded-xl border border-navy-100 bg-white p-6"
              >
                <div className="size-10 animate-pulse rounded-md bg-navy-100" />
                <div className="mt-4 h-5 w-2/3 animate-pulse rounded bg-navy-100" />
                <div className="mt-3 h-3 w-full animate-pulse rounded bg-slate-100" />
                <div className="mt-2 h-3 w-5/6 animate-pulse rounded bg-slate-100" />
              </div>
            ))}
          </div>
        </Container>
      </section>
    </div>
  );
}
