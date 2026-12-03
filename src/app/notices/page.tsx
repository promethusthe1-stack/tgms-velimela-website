import { ArrowRight, Bell, FileText, Pin } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";

import { ContentNotice } from "@/components/site/content-notice";import { PageCta } from "@/components/site/page-cta";
import { PageHero } from "@/components/site/page-hero";
import { Badge } from "@/components/ui/badge";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { getNotices } from "@/lib/cms-store";

export const metadata: Metadata = {
  title: "Notices And Circulars",
  description: "School Notices, Circulars And Examination Updates For Telangana Model School & Junior College, Velimela. Published By The School Office.",
  alternates: { canonical: "/notices" },
};

const categories = ["Admissions", "Examination", "General", "Event"];

export default async function NoticesPage() {
  const publishedNotices = await getNotices();
  const pinned = publishedNotices.filter((n) => n.pinned);
  const rest = publishedNotices.filter((n) => !n.pinned);
  const orderedPublished = [...pinned, ...rest];
  return (
    <>
      <PageHero
        eyebrow="Notices And Circulars"
        title="Latest Updates In One Place."
        description="Verified Circulars, Examination Schedules And School Announcements Will Be Published Here In Reverse Chronological Order."
        breadcrumbs={[{ label: "Notices" }]}
        badge="Official school notices"
        aside={
          <div className="rounded-xl border border-white/15 bg-white/[0.06] p-6 text-white backdrop-blur-sm">
            <p className="text-[0.65rem] font-bold tracking-[0.16em] text-saffron-300 uppercase">
              In this section
            </p>
            <ul className="mt-4 space-y-2.5 text-sm text-white/70">
              {categories.map((category) => (
                <li key={category} className="flex items-center gap-2.5">
                  <span
                    aria-hidden="true"
                    className="size-1.5 rounded-full bg-saffron-400"
                  />
                  {category}
                </li>
              ))}
            </ul>
            <p className="mt-4 border-t border-white/10 pt-4 text-xs leading-5 text-white/55">
              Only dated notices issued by the school office will be treated as
              official.
            </p>
          </div>
        }
      />

      <section className="bg-paper py-14 sm:py-20">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[0.72fr_1.28fr] lg:gap-16">
            <div>
              <SectionHeading
                eyebrow="Notice Board"
                title="Recent Notices."
                description="Newest Notices Appear First. Pinned Notices Stay At The Top Of The List And In The Homepage Ticker."
              />
              <ContentNotice title="Official Notices Only:" className="mt-6">
                Only dated notices published by the school office appear on this
                page. Contact the office if you cannot find the circular you are
                looking for.
              </ContentNotice>
            </div>

            <div className="divide-y divide-navy-100 border-y border-navy-100">
              {orderedPublished.length === 0 ? (
                <div className="rounded-lg border border-dashed border-navy-200 bg-white p-10 text-center">
                  <Bell
                    aria-hidden="true"
                    className="mx-auto size-8 text-navy-700"
                  />
                  <p className="mt-3 font-serif text-lg font-semibold text-navy-950">
                    No notices published yet
                  </p>
                  <p className="mt-1 text-sm leading-6 text-slate-600">
                    Dated circulars and announcements published by the school
                    office will appear here.
                  </p>
                </div>
              ) : null}

              {orderedPublished.map((notice) => (
                    <article key={notice.id} className="py-6">
                      <div className="grid gap-3 sm:grid-cols-[7rem_1fr] sm:items-start sm:gap-5">
                        <div className="flex h-fit w-fit flex-col items-center rounded-md border border-navy-200 bg-white px-3 py-2 text-center sm:w-full">
                          <span className="text-[0.6rem] font-bold tracking-[0.12em] text-saffron-800 uppercase">
                            {notice.type === "examination" ? "Exam" : "Notice"}
                          </span>
                          <span className="mt-0.5 text-xs font-semibold text-navy-800">
                            {notice.dateLabel}
                          </span>
                        </div>
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-2">
                            <Badge variant="soft" className="text-[0.58rem]">
                              {notice.label}
                            </Badge>
                            {notice.pinned ? (
                              <span className="inline-flex items-center gap-1 text-[0.58rem] font-bold tracking-[0.08em] text-saffron-800 uppercase">
                                <Pin aria-hidden="true" className="size-3" />
                                Pinned
                              </span>
                            ) : null}
                            <span className="text-[0.58rem] font-bold tracking-[0.08em] text-emerald-800 uppercase">
                              Official
                            </span>
                          </div>
                          <h3 className="mt-2 font-serif text-xl font-semibold leading-snug text-navy-950">
                            {notice.title}
                          </h3>
                          <p className="mt-1.5 text-sm leading-6 text-slate-600">
                            {notice.summary}
                          </p>
                          {notice.body.length > 0 ? (
                            <div className="mt-3 space-y-2.5 rounded-md border border-navy-100 bg-white p-4 text-sm leading-6 text-navy-900">
                              {notice.body.map((paragraph) => (
                                <p key={paragraph}>{paragraph}</p>
                              ))}
                            </div>
                          ) : null}
                          {notice.pdfUrl ? (
                            <a
                              href={notice.pdfUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="mt-3 inline-flex items-center gap-2 rounded-md border border-navy-200 bg-white px-3.5 py-2 text-xs font-bold text-navy-900 transition hover:border-navy-400 hover:bg-navy-50 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-saffron-500"
                            >
                              <FileText
                                aria-hidden="true"
                                className="size-3.5 text-saffron-800"
                              />
                              Download PDF circular
                              <span className="text-[0.58rem] font-semibold tracking-[0.08em] text-slate-500 uppercase">
                                PDF · opens in new tab
                              </span>
                            </a>
                          ) : null}
                        </div>
                      </div>
                    </article>
                  ))}
            </div>
          </div>
        </Container>
      </section>

      <section className="border-y border-navy-100 bg-white py-14 sm:py-20">
        <Container>
          <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr] lg:items-start lg:gap-16">
            <SectionHeading
              eyebrow="Attachments"
              title="Circulars And Downloads."
              description="Official Notices May Include A PDF Circular Or A Form. Attachments Are Published Only After The School Uploads And Approves Them."
            />
            <div className="rounded-xl border border-navy-100 bg-paper p-6">
              <p className="flex items-start gap-3 text-sm leading-6 text-slate-600">
                <FileText
                  aria-hidden="true"
                  className="mt-0.5 size-4 shrink-0 text-saffron-800"
                />
                <span>
                  No verified documents have been attached to any notice yet.
                  The downloads area will list approved circulars, forms and
                  examination documents when they are supplied.
                </span>
              </p>
              <Link
                href="/downloads"
                className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-navy-800 underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-saffron-500"
              >
                Visit downloads
                <ArrowRight aria-hidden="true" className="size-3.5" />
              </Link>
            </div>
          </div>
        </Container>
      </section>

      <PageCta
        eyebrow="Stay Informed"
        title="Need An Update Confirmed?"
        description="This Preview Does Not Send Automatic Notifications. Contact The School Office For Verified Information About A Notice Or Circular."
        primary={{ label: "Contact The School", href: "/contact" }}
        secondary={{ label: "See Events", href: "/events" }}
      />
    </>
  );
}
