import {
  Accessibility,
  Clock3,
  ExternalLink,
  Mail,
  MapPin,
  Phone,
  Send,
} from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";

import { ContentNotice } from "@/components/site/content-notice";
import { EnquiryFormPreview } from "@/components/site/enquiry-form-preview";
import { PageCta } from "@/components/site/page-cta";
import { PageHero } from "@/components/site/page-hero";
import { Badge } from "@/components/ui/badge";
import { Container } from "@/components/ui/container";
import { ContentIcon } from "@/components/ui/content-icon";
import { SectionHeading } from "@/components/ui/section-heading";
import { contactRoutes } from "@/content/placeholders";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Contact The School",
  description: "Contact Telangana Model School & Junior College, Velimela. Confirmed Address, Phone, Email, Office Hours (9:00 Am To 4:15 Pm) And Google Maps Directions.",
  alternates: { canonical: "/contact" },
};

const contactDetails: Array<{
  label: string;
  value: string;
  icon: typeof MapPin;
  href?: string;
}> = [
  {
    label: "Campus Address",
    value: siteConfig.contact.address,
    icon: MapPin,
  },
  {
    label: "Phone",
    value: siteConfig.contact.phone,
    icon: Phone,
    href: `tel:${siteConfig.contact.phone}`,
  },
  {
    label: "Email",
    value: siteConfig.contact.email,
    icon: Mail,
    href: `mailto:${siteConfig.contact.email}`,
  },
  {
    label: "Office Hours",
    value: siteConfig.contact.officeHours,
    icon: Clock3,
  },
];

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Talk To The School Office."
        description={`Call or email the school office using the details below. Office hours are ${siteConfig.contact.officeHours}.`}
        breadcrumbs={[{ label: "Contact" }]}
        badge={`Office hours ${siteConfig.contact.officeHours}`}
        aside={
          <div className="rounded-xl border border-white/15 bg-white/[0.06] p-6 text-white backdrop-blur-sm">
            <p className="text-[0.65rem] font-bold tracking-[0.16em] text-saffron-300 uppercase">
              Before you visit
            </p>
            <p className="mt-2 text-sm leading-6 text-white/65">
              Please call the school office before travelling to confirm
              availability. Visitors may be asked to report to the school office
              and follow safeguarding rules.
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              <Badge
                variant="outline"
                className="border-white/20 bg-white/5 text-white/80"
              >
                Address confirmed
              </Badge>
              <Badge
                variant="outline"
                className="border-white/20 bg-white/5 text-white/80"
              >
                Phone confirmed
              </Badge>
            </div>
          </div>
        }
      />

      <section className="bg-paper py-14 sm:py-20">
        <Container>
          <SectionHeading
            eyebrow="School Office"
            title="Contact Details."
            description="These Are The School’s Published Contact Details, With A Google Maps Link For Directions."
          />

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {contactDetails.map((detail) => {
              const Icon = detail.icon;
              return (
                <div
                  key={detail.label}
                  className="rounded-xl border border-navy-100 bg-white p-5"
                >
                  <span className="flex size-10 items-center justify-center rounded-md bg-saffron-100 text-navy-900">
                    <Icon aria-hidden="true" className="size-4.5" />
                  </span>
                  <h2 className="mt-4 text-xs font-bold tracking-[0.12em] text-slate-600 uppercase">
                    {detail.label}
                  </h2>
                  {detail.href ? (
                    <a
                      href={detail.href}
                      className="mt-1.5 block text-sm font-medium leading-6 break-words text-navy-950 underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-saffron-500"
                    >
                      {detail.value}
                    </a>
                  ) : (
                    <p className="mt-1.5 text-sm font-medium leading-6 text-navy-950">
                      {detail.value}
                    </p>
                  )}
                </div>
              );
            })}
          </div>

          <div className="mt-8 grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
            <div className="flex flex-col justify-between overflow-hidden rounded-xl border border-navy-100 bg-white">
              <div className="relative flex min-h-40 items-center justify-center overflow-hidden bg-[linear-gradient(145deg,#e8eef5_0%,#cddbe8_52%,#a9c0d5_100%)]">
                <div
                  aria-hidden="true"
                  className="absolute inset-0 opacity-25 [background-image:linear-gradient(#0b2a4a1a_1px,transparent_1px),linear-gradient(90deg,#0b2a4a1a_1px,transparent_1px)] [background-size:28px_28px]"
                />
                <span className="relative flex flex-col items-center text-navy-800">
                  <MapPin aria-hidden="true" className="size-10" />
                  <span className="mt-2 text-[0.62rem] font-bold tracking-[0.12em] uppercase">
                    Velimela · Sangareddy
                  </span>
                </span>
              </div>
              <div className="flex flex-col gap-3 border-t border-navy-100 p-5 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="text-sm font-bold text-navy-950">
                    Campus location and directions
                  </p>
                  <p className="mt-0.5 text-xs leading-5 text-slate-600">
                    Open the school’s Google Maps location for directions.
                  </p>
                </div>
                <a
                  href={siteConfig.links.maps}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-fit shrink-0 items-center gap-1.5 rounded-md bg-navy-900 px-3.5 py-2 text-xs font-bold text-white transition hover:bg-navy-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-saffron-500"
                >
                  Open in Google Maps
                  <ExternalLink aria-hidden="true" className="size-3.5" />
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
              </div>
            </div>

            <ContentNotice title="Privacy Note:" tone="info">
              Do not send Aadhaar numbers, bank details, passwords or identity
              documents through the enquiry form or by email. The school will
              tell you when and how to submit official documents.
            </ContentNotice>
          </div>
        </Container>
      </section>

      <section className="border-y border-navy-100 bg-white py-14 sm:py-20">
        <Container>
          <SectionHeading
            eyebrow="Who To Ask"
            title="Choose The Right Route."
            description="These Links Help Families Reach The Right Information While The School Office Contact Details Are Being Verified."
          />
          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {contactRoutes.map((route) => (
              <article
                key={route.title}
                className="flex flex-col rounded-xl border border-navy-100 bg-paper p-6"
              >
                <h3 className="font-serif text-xl font-semibold text-navy-950">
                  {route.title}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-6 text-slate-600">
                  {route.description}
                </p>
                <Link
                  href={route.href}
                  className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-navy-800 underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-saffron-500"
                >
                  {route.action}
                  <Send aria-hidden="true" className="size-3.5" />
                </Link>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section id="enquiry" className="scroll-mt-28 bg-mist py-14 sm:py-20">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[1fr_1fr] lg:items-start lg:gap-12">
            <div>
              <SectionHeading
                eyebrow="Enquiries"
                title="Send A Message To The School."
                description="For The Quickest Response, Call Or Email The School Office During Working Hours."
              />
              <div className="mt-6 space-y-3 text-sm leading-6 text-slate-600">
                <p>
                  For admission questions, include the class you are asking
                  about. For existing-student matters, include the class and the
                  nature of the request.
                </p>
                <p>
                  The school will not ask for passwords, bank details or identity
                  documents through this form.
                </p>
              </div>
              <div className="mt-6 rounded-lg border border-navy-200 bg-white p-5">
                <p className="flex items-start gap-3 text-sm leading-6 text-navy-800">
                  <Accessibility
                    aria-hidden="true"
                    className="mt-0.5 size-4 shrink-0 text-saffron-800"
                  />
                  <span>
                    Need this page in another format or a larger text size? Use
                    the text-size controls in the header, or ask the school office
                    for assistance.
                  </span>
                </p>
              </div>
            </div>
            <EnquiryFormPreview kind="contact" />
          </div>
        </Container>
      </section>

      <section className="bg-white py-14 sm:py-20">
        <Container>
          <div className="grid gap-8 lg:grid-cols-3">
            <div>
              <h2 className="flex items-center gap-2 text-xs font-bold tracking-[0.14em] text-saffron-800 uppercase">
                <ContentIcon name="contact" className="size-4" />
                School office
              </h2>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                {siteConfig.contact.officeHours}
              </p>
            </div>
            <div>
              <h2 className="text-xs font-bold tracking-[0.14em] text-saffron-800 uppercase">
                Government
              </h2>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                {siteConfig.government.department}, {siteConfig.government.state}
              </p>
            </div>
            <div>
              <h2 className="text-xs font-bold tracking-[0.14em] text-saffron-800 uppercase">
                School codes
              </h2>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                {siteConfig.codes.udise}
                <br />
                {siteConfig.codes.collegeCode}
              </p>
            </div>
          </div>
        </Container>
      </section>

      <PageCta
        eyebrow="Admissions"
        title="Applying To The School?"
        description="Read The Admission Process And The Latest Notices Before Contacting The Office."
        primary={{ label: "Admissions Information", href: "/admissions" }}
        secondary={{ label: "Read Notices", href: "/notices" }}
      />
    </>
  );
}
