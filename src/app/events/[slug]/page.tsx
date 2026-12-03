import {
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  Clock3,
  MapPin,
} from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";

import { ContentNotice } from "@/components/site/content-notice";
import { PageHero } from "@/components/site/page-hero";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { placeholderEvents } from "@/content/placeholders";

type EventPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return placeholderEvents.map((event) => ({ slug: event.slug }));
}

export async function generateMetadata({
  params,
}: EventPageProps): Promise<Metadata> {
  const { slug } = await params;
  const event = placeholderEvents.find((item) => item.slug === slug);

  if (!event) {
    return { title: "Event Not Found" };
  }

  return {
    title: event.title,
    description: event.summary,
    alternates: { canonical: `/events/${event.slug}` },
  };
}

export default function EventDetailPage({ params }: EventPageProps) {
  return (
    <Suspense fallback={<DetailSkeleton label="Loading Event" />}>
      <EventDetail params={params} />
    </Suspense>
  );
}

async function EventDetail({ params }: EventPageProps) {
  const { slug } = await params;
  const event = placeholderEvents.find((item) => item.slug === slug);

  if (!event) {
    notFound();
  }

  const otherEvents = placeholderEvents
    .filter((item) => item.slug !== event.slug)
    .slice(0, 2);

  return (
    <>
      <PageHero
        eyebrow="School Event"
        title={event.title}
        description={event.summary}
        breadcrumbs={[
          { label: "Events", href: "/events" },
          { label: event.title },
        ]}
        badge={`${event.status} · placeholder`}
        aside={
          <div className="rounded-xl border border-white/15 bg-white/[0.06] p-6 text-white backdrop-blur-sm">
            <p className="text-[0.65rem] font-bold tracking-[0.16em] text-saffron-300 uppercase">
              Event details
            </p>
            <dl className="mt-4 space-y-3 text-sm">
              <div className="flex items-start gap-3 border-b border-white/10 pb-3">
                <CalendarDays
                  aria-hidden="true"
                  className="mt-0.5 size-4 shrink-0 text-saffron-400"
                />
                <div>
                  <dt className="text-[0.68rem] font-semibold text-white/50">
                    Date
                  </dt>
                  <dd className="mt-0.5 font-medium text-white/90">
                    {event.dateLabel}
                  </dd>
                </div>
              </div>
              <div className="flex items-start gap-3 border-b border-white/10 pb-3">
                <Clock3
                  aria-hidden="true"
                  className="mt-0.5 size-4 shrink-0 text-saffron-400"
                />
                <div>
                  <dt className="text-[0.68rem] font-semibold text-white/50">
                    Time
                  </dt>
                  <dd className="mt-0.5 font-medium text-white/90">
                    {event.timeLabel}
                  </dd>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <MapPin
                  aria-hidden="true"
                  className="mt-0.5 size-4 shrink-0 text-saffron-400"
                />
                <div>
                  <dt className="text-[0.68rem] font-semibold text-white/50">
                    Venue
                  </dt>
                  <dd className="mt-0.5 font-medium text-white/90">
                    {event.venue}
                  </dd>
                </div>
              </div>
            </dl>
          </div>
        }
      />

      <article className="bg-paper py-14 sm:py-20">
        <Container size="narrow">
          <div className="rounded-xl border border-navy-100 bg-white p-6 shadow-sm sm:p-9">
            <div className="flex flex-wrap items-center gap-2 border-b border-navy-100 pb-5">
              <Badge variant="gold">{event.status}</Badge>
              <Badge variant="outline">Placeholder event</Badge>
              <span className="text-xs text-slate-600">{event.dateLabel}</span>
            </div>

            <div className="mt-6 space-y-5 text-[0.95rem] leading-7 text-slate-700">
              {event.body.map((paragraph) => (
                <p key={paragraph.slice(0, 48)}>{paragraph}</p>
              ))}
            </div>

            <ContentNotice title="Tentative Listing:" className="mt-7">
              This event has not been confirmed by the school. Check the notice
              board for an official circular before attending or making travel
              arrangements.
            </ContentNotice>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Button asChild variant="outline">
                <Link href="/events">
                  <ArrowLeft aria-hidden="true" />
                  All events
                </Link>
              </Button>
              <Button asChild variant="ghost">
                <Link href="/notices">Check notices</Link>
              </Button>
            </div>
          </div>
        </Container>
      </article>

      <section className="border-t border-navy-100 bg-white py-14 sm:py-20">
        <Container>
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-[0.65rem] font-bold tracking-[0.16em] text-saffron-800 uppercase">
                More events
              </p>
              <h2 className="mt-2 font-serif text-3xl font-semibold text-navy-950">
                Other proposed events
              </h2>
            </div>
            <Button asChild variant="outline">
              <Link href="/events">
                View calendar
                <ArrowRight aria-hidden="true" />
              </Link>
            </Button>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {otherEvents.map((item) => (
              <Link
                key={item.slug}
                href={`/events/${item.slug}`}
                className="group rounded-xl border border-navy-100 bg-paper p-5 outline-none transition hover:-translate-y-0.5 hover:border-navy-200 hover:shadow-card focus-visible:ring-2 focus-visible:ring-saffron-500 focus-visible:ring-offset-2"
              >
                <div className="flex flex-wrap items-center gap-2">
                  <Badge variant="soft" className="text-[0.58rem]">
                    {item.status}
                  </Badge>
                  <span className="text-[0.65rem] text-slate-600">
                    {item.dateLabel}
                  </span>
                </div>
                <h3 className="mt-2 font-serif text-xl font-semibold leading-snug text-navy-950 group-hover:underline group-hover:decoration-saffron-500 group-hover:underline-offset-4">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-sm leading-6 text-slate-600">
                  {item.summary}
                </p>
              </Link>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}

function DetailSkeleton({ label }: { label: string }) {
  return (
    <div role="status" aria-live="polite" aria-busy="true">
      <span className="sr-only">{label}…</span>
      <section className="bg-navy-950 py-14 text-white sm:py-20">
        <Container>
          <div className="h-3 w-40 animate-pulse rounded bg-white/15" />
          <div className="mt-6 h-10 w-full max-w-2xl animate-pulse rounded bg-white/15 sm:h-12" />
          <div className="mt-4 h-4 w-full max-w-xl animate-pulse rounded bg-white/10" />
        </Container>
      </section>
      <section className="bg-paper py-14 sm:py-20">
        <Container size="narrow">
          <div className="rounded-xl border border-navy-100 bg-white p-6 sm:p-9">
            <div className="h-4 w-32 animate-pulse rounded bg-navy-100" />
            <div className="mt-6 space-y-3">
              <div className="h-3 w-full animate-pulse rounded bg-slate-100" />
              <div className="h-3 w-11/12 animate-pulse rounded bg-slate-100" />
              <div className="h-3 w-4/5 animate-pulse rounded bg-slate-100" />
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
