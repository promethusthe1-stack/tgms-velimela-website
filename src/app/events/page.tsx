import { ArrowRight, CalendarDays, Clock3, MapPin } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";

import { ContentNotice } from "@/components/site/content-notice";
import { EmptyState } from "@/components/site/empty-state";
import { PageCta } from "@/components/site/page-cta";
import { PageHero } from "@/components/site/page-hero";
import { Badge } from "@/components/ui/badge";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { placeholderEvents } from "@/content/placeholders";

export const metadata: Metadata = {
  title: "Events",
  description: "School Events At Telangana Model School & Junior College, Velimela. Event Dates And Venues Are Tentative Placeholders Pending Confirmation.",
  alternates: { canonical: "/events" },
};

export default function EventsPage() {
  return (
    <>
      <PageHero
        eyebrow="School Calendar"
        title="Events That Bring The School Together."
        description="Assemblies, Exhibitions, Parent Meetings And Celebrations Will Be Listed Here Once The School Confirms The Calendar."
        breadcrumbs={[{ label: "Events" }]}
        badge="Dates tentative"
        aside={
          <div className="rounded-xl border border-white/15 bg-white/[0.06] p-6 text-white backdrop-blur-sm">
            <p className="text-[0.65rem] font-bold tracking-[0.16em] text-saffron-300 uppercase">
              Calendar status
            </p>
            <p className="mt-2 font-serif text-2xl font-semibold">
              Awaiting the school calendar
            </p>
            <p className="mt-2 text-sm leading-6 text-white/60">
              No event date on this preview is final. Official circulars will
              confirm dates, times and venues.
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              <Badge
                variant="outline"
                className="border-white/20 bg-white/5 text-white/80"
              >
                Tentative
              </Badge>
              <Badge
                variant="outline"
                className="border-white/20 bg-white/5 text-white/80"
              >
                Venue pending
              </Badge>
            </div>
          </div>
        }
      />

      <section className="bg-paper py-14 sm:py-20">
        <Container>
          <SectionHeading
            eyebrow="Upcoming"
            title="Proposed Events."
            description="These Entries Demonstrate The Event Layout. Each One Must Be Replaced With A Dated, School-Approved Listing."
          />

          <div className="mt-9 grid gap-5 lg:grid-cols-3">
            {placeholderEvents.map((event) => (
              <article key={event.slug}>
                <Link
                  href={`/events/${event.slug}`}
                  className="group flex h-full flex-col rounded-xl border border-navy-100 bg-white p-6 shadow-[0_1px_2px_rgba(10,42,74,0.03)] outline-none transition hover:-translate-y-1 hover:border-navy-200 hover:shadow-card focus-visible:ring-2 focus-visible:ring-saffron-500 focus-visible:ring-offset-2"
                >
                  <div className="flex items-center justify-between gap-3">
                    <Badge variant="gold" className="text-[0.58rem]">
                      {event.status}
                    </Badge>
                    <CalendarDays
                      aria-hidden="true"
                      className="size-5 text-saffron-700"
                    />
                  </div>
                  <h2 className="mt-4 font-serif text-2xl font-semibold leading-tight text-navy-950 group-hover:underline group-hover:decoration-saffron-500 group-hover:underline-offset-4">
                    {event.title}
                  </h2>
                  <p className="mt-2 text-sm leading-6 text-slate-600">
                    {event.summary}
                  </p>

                  <dl className="mt-5 space-y-2 border-t border-navy-100 pt-4 text-xs text-slate-600">
                    <div className="flex items-start gap-2">
                      <dt className="sr-only">Date</dt>
                      <CalendarDays
                        aria-hidden="true"
                        className="mt-0.5 size-3.5 shrink-0 text-navy-500"
                      />
                      <dd>{event.dateLabel}</dd>
                    </div>
                    <div className="flex items-start gap-2">
                      <dt className="sr-only">Time</dt>
                      <Clock3
                        aria-hidden="true"
                        className="mt-0.5 size-3.5 shrink-0 text-navy-500"
                      />
                      <dd>{event.timeLabel}</dd>
                    </div>
                    <div className="flex items-start gap-2">
                      <dt className="sr-only">Venue</dt>
                      <MapPin
                        aria-hidden="true"
                        className="mt-0.5 size-3.5 shrink-0 text-navy-500"
                      />
                      <dd>{event.venue}</dd>
                    </div>
                  </dl>

                  <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-bold text-navy-800">
                    Event details
                    <ArrowRight
                      aria-hidden="true"
                      className="size-3.5 transition group-hover:translate-x-0.5"
                    />
                  </span>
                </Link>
              </article>
            ))}
          </div>

          <ContentNotice title="Preview Data:" className="mt-8">
            These events are placeholders. Confirm every date with an official
            school circular before making travel or leave arrangements.
          </ContentNotice>
        </Container>
      </section>

      <section className="border-y border-navy-100 bg-white py-14 sm:py-20">
        <Container>
          <SectionHeading
            eyebrow="Archive"
            title="Past Events."
            description="Completed Events Will Move Here With Photographs And A Short Summary, Where The School Approves Publication."
          />
          <div className="mt-8">
            <EmptyState
              icon={<CalendarDays aria-hidden="true" className="size-5" />}
              title="No Past Events To Show"
              description="The Archive Is Empty Because No Verified Events Have Been Published Yet. Approved Event Summaries And Photographs Will Appear Here."
              action={{ label: "Browse The Gallery", href: "/gallery" }}
            />
          </div>
        </Container>
      </section>

      <PageCta
        eyebrow="Notices"
        title="Looking For An Official Circular?"
        description="Event Changes And Instructions Are Published As Dated Notices. Check The Notice Board For The Latest School Communication."
        primary={{ label: "Read Notices", href: "/notices" }}
        secondary={{ label: "Contact The School", href: "/contact" }}
      />
    </>
  );
}
