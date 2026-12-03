import {
  ArrowUpRight,
  CalendarClock,
  CheckCircle2,
  FileCheck2,
  Info,
} from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";

import { ContentNotice } from "@/components/site/content-notice";
import { EnquiryFormPreview } from "@/components/site/enquiry-form-preview";
import { PageCta } from "@/components/site/page-cta";
import { PageHero } from "@/components/site/page-hero";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import {
  admissionDocuments,
  admissionFaqs,
  admissionKeyDates,
  admissionSteps,
  onlineAdmissionSteps,
} from "@/content/placeholders";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Admissions",
  description: "Admissions For Telangana Model School & Junior College, Velimela. Applications, Entrance-Test Notices, Fee Payment And Hall Tickets Are Handled By The Official Telangana Model Schools (CGG) Portal.",
  alternates: { canonical: "/admissions" },
};

export default function AdmissionsPage() {
  return (
    <>
      <PageHero
        eyebrow="Admissions"
        title="Admissions"
        description="Confirm Current Eligibility, Groups, Seat Availability And Application Dates With The School Office."
        breadcrumbs={[{ label: "Admissions" }]}
        badge="Online applications · CGG portal"
        actions={
          <>
            <Button asChild variant="gold" size="lg">
              <a
                href={siteConfig.admissions.portalUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Apply On Official CGG Portal (Opens In A New Tab)"
              >
                Apply on Official CGG Portal
                <ArrowUpRight aria-hidden="true" />
              </a>
            </Button>
            <Button asChild variant="light" size="lg">
              <Link href="#enquiry">Admission enquiry</Link>
            </Button>
          </>
        }
        aside={
          <Card className="border-white/15 bg-white/[0.06] p-6 text-white backdrop-blur-sm">
            <p className="text-[0.65rem] font-bold tracking-[0.16em] text-saffron-300 uppercase">
              Before you apply
            </p>
            <p className="mt-2 font-serif text-2xl font-semibold">
              Check the latest notification
            </p>
            <p className="mt-2 text-sm leading-6 text-white/60">
              Seat numbers are published on this website; admission dates,
              eligibility and fees are published by the Government of Telangana
              on the CGG portal. This website does not accept applications or
              payments.
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              <Badge variant="outline" className="border-white/20 bg-white/5 text-white/80">
                Applications online
              </Badge>
              <Badge variant="outline" className="border-white/20 bg-white/5 text-white/80">
                Dates per official notification
              </Badge>
            </div>
          </Card>
        }
      />

      <section className="bg-paper py-14 sm:py-20">
        <Container>
          <SectionHeading
            eyebrow="How It Will Work"
            title="The Admission Process, Step By Step."
            description="The Full Journey From Notification To Joining. Applications, Fee Payment And Hall Tickets Are Handled On The Official CGG Portal."
          />
          <ol className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {admissionSteps.map((item) => (
              <li
                key={item.step}
                className="relative rounded-xl border border-navy-100 bg-white p-5 shadow-[0_1px_2px_rgba(10,42,74,0.03)]"
              >
                <span className="font-serif text-3xl font-semibold text-saffron-700">
                  {item.step}
                </span>
                <h3 className="mt-2 text-sm font-bold leading-6 text-navy-950">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-xs leading-5 text-slate-600">
                  {item.description}
                </p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <section className="border-y border-navy-100 bg-white py-14 sm:py-20">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-start lg:gap-16">
            <div>
              <SectionHeading
                eyebrow="Key Dates"
                title="Nothing Has Been Scheduled Yet."
                description="Dates Will Be Added Only When The School Issues A Dated Notification. The Current Admission Notification And Deadlines Are Published On The Official CGG Portal."
              />
              <ContentNotice title="Confirm From The Official Notification:" className="mt-6">
                This page does not publish an admission calendar. Check the
                official CGG portal or contact the office for confirmed dates.
              </ContentNotice>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              {admissionKeyDates.map((item) => (
                <div
                  key={item.label}
                  className="rounded-lg border border-navy-100 bg-paper p-5"
                >
                  <p className="flex items-center gap-2 text-[0.65rem] font-bold tracking-[0.12em] text-slate-600 uppercase">
                    <CalendarClock aria-hidden="true" className="size-3.5" />
                    {item.label}
                  </p>
                  <p className="mt-2 font-serif text-xl font-semibold text-navy-950">
                    {item.value}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </section>

      <section className="bg-mist py-14 sm:py-20">
        <Container>
          <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
            <div>
              <SectionHeading
                eyebrow="Prepare In Advance"
                title="Documents To Keep Ready."
                description="Use This As A Preparation Checklist Only. Submit Originals Only When The Official Notification Asks For Them."
              />
              <ul className="mt-7 space-y-3">
                {admissionDocuments.map((document) => (
                  <li
                    key={document}
                    className="flex items-start gap-3 rounded-md border border-navy-100 bg-white px-4 py-3.5 text-sm leading-6 text-navy-900"
                  >
                    <CheckCircle2
                      aria-hidden="true"
                      className="mt-0.5 size-4 shrink-0 text-emerald-700"
                    />
                    {document}
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-5">
              <Card className="p-6">
                <h2 className="flex items-center gap-2 font-serif text-2xl font-semibold text-navy-950">
                  <FileCheck2 aria-hidden="true" className="size-5 text-saffron-800" />
                  Eligibility and seats
                </h2>
                <p className="mt-3 text-sm leading-7 text-slate-600">
                  Classes VI to X have 500 seats in total, and each intermediate
                  group has 40 seats. Age limits, residency rules and category
                  requirements are set out in the official admission
                  notification.
                </p>
                <div className="mt-4 rounded-md border border-navy-100 bg-paper p-4 text-xs leading-5 text-slate-600">
                  <strong className="font-semibold text-navy-900">
                    Official application route:
                  </strong>{" "}
                  applications are submitted on the{" "}
                  <a
                    href={siteConfig.admissions.portalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-navy-900 underline underline-offset-4 hover:text-navy-700 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-saffron-500"
                  >
                    Telangana Model Schools (CGG) portal
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                  . This website does not accept applications or payments.
                </div>
              </Card>

              <Card className="p-6">
                <h2 className="flex items-center gap-2 font-serif text-2xl font-semibold text-navy-950">
                  <Info aria-hidden="true" className="size-5 text-saffron-800" />
                  School office
                </h2>
                <dl className="mt-4 space-y-3 text-sm">
                  <div>
                    <dt className="text-xs font-semibold text-slate-600">Phone</dt>
                    <dd className="mt-0.5 font-medium text-navy-900">
                      <a
                        href={`tel:${siteConfig.contact.phone}`}
                        className="underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-saffron-500"
                      >
                        {siteConfig.contact.phone}
                      </a>
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs font-semibold text-slate-600">Email</dt>
                    <dd className="mt-0.5 font-medium text-navy-900">
                      <a
                        href={`mailto:${siteConfig.contact.email}`}
                        className="break-all underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-saffron-500"
                      >
                        {siteConfig.contact.email}
                      </a>
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs font-semibold text-slate-600">
                      Office hours
                    </dt>
                    <dd className="mt-0.5 font-medium text-navy-900">
                      {siteConfig.contact.officeHours}
                    </dd>
                  </div>
                </dl>
              </Card>
            </div>
          </div>
        </Container>
      </section>

      <section className="bg-white py-14 sm:py-20">
        <Container>
          <div
            id="online-admissions"
            className="scroll-mt-28 overflow-hidden rounded-2xl bg-navy-950 text-white shadow-[0_30px_80px_-40px_rgba(10,42,74,0.7)]"
          >
            <div className="h-1 w-full bg-saffron-500" />
            <div className="p-6 sm:p-9 lg:p-11">
              <div className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-start lg:gap-12">
                <div>
                  <p className="flex items-center gap-3 text-[0.7rem] font-bold tracking-[0.18em] text-saffron-300 uppercase">
                    <span className="h-px w-7 bg-saffron-500" aria-hidden="true" />
                    Official route
                  </p>
                  <h2 className="mt-3 font-serif text-2xl leading-tight font-semibold text-balance sm:text-3xl">
                    {siteConfig.admissions.portalName}
                  </h2>
                  <p className="mt-4 max-w-xl text-[0.95rem] leading-7 text-white/70">
                    Applications, entrance-test notices, fee payment and hall
                    tickets are handled by the official CGG portal. Check the
                    latest admission notification and deadlines before applying.
                  </p>
                </div>

                <div className="lg:pt-1">
                  <Button asChild variant="gold" size="lg" className="w-full sm:w-auto">
                    <a
                      href={siteConfig.admissions.portalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Apply On Official CGG Portal (Opens In A New Tab)"
                    >
                      Apply on Official CGG Portal
                      <ArrowUpRight aria-hidden="true" />
                    </a>
                  </Button>
                  <p className="mt-2.5 flex items-start gap-1.5 text-xs leading-5 text-white/55">
                    <ArrowUpRight
                      aria-hidden="true"
                      className="mt-0.5 size-3.5 shrink-0 text-saffron-400"
                    />
                    <span>
                      Opens the official CGG admissions portal at{" "}
                      <span className="font-medium text-white/75">
                        telanganams.cgg.gov.in
                      </span>{" "}
                      in a new tab.
                    </span>
                  </p>
                </div>
              </div>

              <ol className="mt-9 grid gap-4 border-t border-white/10 pt-8 sm:grid-cols-3">
                {onlineAdmissionSteps.map((item) => (
                  <li
                    key={item.step}
                    className="rounded-xl border border-white/12 bg-white/[0.06] p-5"
                  >
                    <span className="font-serif text-2xl font-semibold text-saffron-300">
                      Step {item.step}
                    </span>
                    <h3 className="mt-2 text-sm font-bold leading-6 text-white">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-5 text-white/65">
                      {item.description}
                    </p>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </Container>
      </section>

      <section className="bg-white py-14 sm:py-20">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-start lg:gap-12">
            <div id="enquiry" className="scroll-mt-28">
              <SectionHeading
                eyebrow="Register Interest"
                title="Ask The School Directly."
                description="Use This Form For Questions About Eligibility, Groups And Documents. Applications Are Not Accepted Here — Submit Them On The Official CGG Portal."
              />
              <div className="mt-6">
                <EnquiryFormPreview kind="admission" />
              </div>
            </div>

            <div>
              <SectionHeading
                eyebrow="Common Questions"
                title="Admission FAQs"
                as="h2"
              />
              <div className="mt-6 divide-y divide-navy-100 border-y border-navy-100">
                {admissionFaqs.map((faq) => (
                  <details key={faq.question} className="group py-4">
                    <summary className="flex cursor-pointer items-start justify-between gap-4 text-sm font-semibold text-navy-950 marker:content-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-saffron-500">
                      {faq.question}
                      <span
                        aria-hidden="true"
                        className="mt-0.5 text-lg leading-none text-saffron-700 transition group-open:rotate-45"
                      >
                        +
                      </span>
                    </summary>
                    <p className="mt-3 pr-6 text-sm leading-6 text-slate-600">
                      {faq.answer}
                    </p>
                  </details>
                ))}
              </div>
            </div>
          </div>
        </Container>
      </section>

      <PageCta
        eyebrow="Need Something Else?"
        title="Talk To The School Office."
        description="For Document Requests, Existing-Student Matters Or General Questions, Use The Contact Page. Phone, Email And Office Hours Are Confirmed; Admission Dates Are Announced On The Official CGG Portal."
        primary={{ label: "Contact The School", href: "/contact" }}
        secondary={{ label: "Read Notices", href: "/notices" }}
      />
    </>
  );
}
