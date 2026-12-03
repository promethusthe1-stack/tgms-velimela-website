import {
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  CheckCircle2,
  FileText,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { NoticeTicker } from "@/components/site/notice-ticker";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Container } from "@/components/ui/container";
import {
  ContentIcon,
  type ContentIconName,
} from "@/components/ui/content-icon";
import { SectionHeading } from "@/components/ui/section-heading";
import {
  academicPathways,
  facilities,
  principalMessageHeading,
  principalMessageParagraphs,
  schoolWelcome,
  values,
} from "@/content/placeholders";
import { exploreLinks } from "@/config/navigation";
import { siteConfig } from "@/config/site";
import { getGalleryPhotos, getNotices, getPrincipalOverride } from "@/lib/cms-store";

export const metadata = {
  title: "Home",
};

const exploreIcons: Record<string, ContentIconName> = {
  Admissions: "admissions",
  Academics: "academics",
  "Our staff": "staff",
  Notices: "notices",
  Gallery: "gallery",
  Contact: "contact",
};

export default function HomePage() {
  return (
    <>
      <NoticeTicker />
      <Hero />
      <StatsBand />
      <AboutSection />
      <ExploreSection />
      <AcademicsSection />
      <FacilitiesSection />
      <NoticesSection />
      <GallerySection />
      <AdmissionsSection />
    </>
  );
}

async function PrincipalCard() {
  const override = await getPrincipalOverride();
  const name = override?.name ?? siteConfig.principal.name;
  const qualification =
    override?.qualification ?? siteConfig.principal.qualification;
  const photo = override?.photoUrl ?? "/images/principal-mari-padma-latha.jpg";
  return (
    <div className="mx-auto w-full max-w-[268px] overflow-hidden rounded-xl border border-white/20 bg-white shadow-[0_24px_70px_-24px_rgba(0,0,0,0.7)] lg:mx-0">
      <div className="relative aspect-[4/4.6] overflow-hidden bg-navy-100">
        {override?.photoUrl ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={override.photoUrl}
            alt={`${name}, Principal of Telangana Model School & Junior College, Velimela`}
            className="size-full object-cover object-top"
          />
        ) : (
          <Image
            src={photo}
            alt={`${name}, Principal of Telangana Model School & Junior College, Velimela`}
            fill
            sizes="268px"
            className="object-cover object-top"
          />
        )}
      </div>
      <div className="px-5 py-5 text-center text-navy-950">
        <p className="text-[0.65rem] font-bold tracking-[0.16em] text-saffron-800 uppercase">
          Principal
        </p>
        <p className="mt-1 font-serif text-xl leading-tight font-semibold">
          {name}
        </p>
        <p className="mt-1 text-xs leading-5 text-slate-600">
          Telangana Model School &amp; Junior College, Velimela
        </p>
        <p className="mt-1 text-xs font-semibold text-navy-900">
          {qualification}
        </p>
      </div>
    </div>
  );
}

function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-navy-950 text-white">
      <Image
        src="/images/school-campus.jpg"
        alt="The Telangana Model School and Junior College campus building in Velimela, with the school name on the entrance"
        fill
        priority
        sizes="100vw"
        className="object-cover object-center"
      />
      <div aria-hidden="true" className="absolute inset-0 hero-vignette" />
      <div
        aria-hidden="true"
        className="absolute inset-0 hero-grain opacity-30"
      />

      <Container className="relative py-12 sm:py-16 lg:py-20">
        <div className="grid items-center gap-9 lg:grid-cols-[268px_minmax(0,1fr)] lg:gap-16">
          <div className="order-2 lg:order-1">
            <PrincipalCard />
          </div>

          <div className="order-1 max-w-3xl lg:order-2">
            <p className="mb-4 flex items-center gap-3 text-[0.62rem] font-bold tracking-[0.14em] text-saffron-300 uppercase sm:text-[0.68rem] sm:tracking-[0.2em]">
              <span className="h-px w-8 bg-saffron-400" aria-hidden="true" />
              {siteConfig.name}
            </p>
            <h1 className="max-w-3xl font-serif text-[2.4rem] leading-[1.06] font-semibold tracking-[-0.03em] text-balance sm:text-[3.2rem] lg:text-[3.6rem]">
              {schoolWelcome.headline}
            </h1>
            {schoolWelcome.paragraphs.map((paragraph, index) => (
              <p
                key={paragraph}
                className={`max-w-2xl text-[0.97rem] leading-7 text-white/80 sm:text-[1.02rem] sm:leading-7 ${
                  index === 0 ? "mt-5" : "mt-3"
                }`}
              >
                {paragraph}
              </p>
            ))}

            <blockquote className="mt-6 max-w-2xl border-l-2 border-saffron-400 bg-white/[0.07] px-5 py-4 text-white/85 backdrop-blur-[2px]">
              <p className="text-[0.65rem] font-bold tracking-[0.16em] text-saffron-300 uppercase">
                {principalMessageHeading}
              </p>
              {principalMessageParagraphs.map((paragraph) => (
                <p
                  key={paragraph}
                  className="mt-2.5 font-serif text-[1rem] leading-7 font-medium italic sm:text-[1.05rem]"
                >
                  {paragraph}
                </p>
              ))}
              <footer className="mt-3 text-[0.68rem] font-semibold tracking-[0.08em] text-saffron-300 uppercase not-italic">
                {siteConfig.principal.name} · Principal
              </footer>
            </blockquote>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Button asChild variant="gold" size="lg">
                <Link href="/about">
                  About the school
                  <ArrowRight aria-hidden="true" />
                </Link>
              </Button>
              <Button asChild variant="light" size="lg">
                <Link href="/admissions">Admissions information</Link>
              </Button>
            </div>

            <p className="mt-5 flex items-start gap-2 text-xs leading-5 text-white/55">
              <CheckCircle2
                aria-hidden="true"
                className="mt-0.5 size-3.5 shrink-0 text-saffron-400"
              />
              Design preview only. No applications or payments are accepted
              through this build.
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}

function StatsBand() {
  const stats = [
    { value: "500", label: "Seats In VI–X", note: "Secondary school" },
    { value: "40", label: "Seats Per Group", note: "MPC, BiPC, CEC and ACE" },
    { value: "VI–XII", label: "Classes", note: "School and junior college" },
    {
      value: "4",
      label: "Intermediate Groups",
      note: "MPC, BiPC, CEC and ACE",
    },
  ];

  return (
    <section
      aria-label="School At A Glance"
      className="border-b border-white/10 bg-navy-900 text-white"
    >
      <Container>
        <dl className="grid grid-cols-2 lg:grid-cols-4">
          {stats.map((stat, index) => (
            <div
              key={stat.label}
              className={`px-3 py-6 text-center sm:px-6 sm:py-8 ${
                index % 2 === 1 ? "border-l border-white/10" : ""
              } ${index > 1 ? "border-t border-white/10 lg:border-t-0" : ""} ${
                index > 0 ? "lg:border-l lg:border-white/10" : ""
              }`}
            >
              <dt className="sr-only">{stat.label}</dt>
              <dd>
                <span className="block font-serif text-3xl leading-none font-semibold text-saffron-400 sm:text-4xl">
                  {stat.value}
                </span>
                <span className="mt-2 block text-xs font-semibold text-white/85 sm:text-sm">
                  {stat.label}
                </span>
                <span className="mt-1 block text-[0.63rem] leading-4 text-white/65">
                  {stat.note}
                </span>
              </dd>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  );
}

function AboutSection() {
  const facts = [
    ["Established", siteConfig.established],
    ["Classes", "VI to XII · 500 seats in VI–X"],
    ["Medium", "English"],
    ["Intermediate groups", "MPC · BiPC · CEC · ACE · 40 seats each"],
    ["Board", siteConfig.board],
    ["Management", siteConfig.management],
    ["UDISE", "36162600108"],
    ["College Code", "49032"],
    ["Academic year", siteConfig.academicYear],
    ["School hours", siteConfig.schoolHours],
    ["Working days", siteConfig.workingDays],
  ];

  return (
    <section id="about" className="bg-paper py-16 sm:py-20 lg:py-24">
      <Container>
        <div className="grid gap-12 lg:grid-cols-[1.08fr_0.92fr] lg:items-start lg:gap-20">
          <div>
            <SectionHeading
              eyebrow="About Our School"
              title="A School Designed Around The Whole Child."
            />

            <p className="mt-5 max-w-xl text-sm leading-7 text-slate-600">
              Our School Serves Students From Velimela And Surrounding Areas,
              Offering Education From Class VI To Senior Intermediate,
              Following The State Syllabus In English Medium. We Work With
              Parents, Teachers And The Community For The Overall Development
              Of Every Child.
            </p>

            <div className="mt-8">
              <h3 className="text-xs font-bold tracking-[0.15em] text-slate-600 uppercase">
                Our values
              </h3>
              <p className="mt-2 max-w-xl text-xs leading-5 text-slate-500">
                These Values Guide Every Classroom, Activity And Interaction On
                Campus.
              </p>
              <ul className="mt-4 flex flex-wrap gap-2.5">
                {values.map((value) => (
                  <li key={value}>
                    <Badge
                      variant="gold"
                      className="border-saffron-200/80 bg-white px-3.5 py-1.5 text-[0.62rem] tracking-[0.04em] text-navy-800 normal-case"
                    >
                      {value}
                    </Badge>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <Card className="overflow-hidden border-navy-100 shadow-soft">
            <div className="border-b border-navy-100 bg-navy-900 px-6 py-5 text-white">
              <p className="text-[0.64rem] font-bold tracking-[0.16em] text-saffron-400 uppercase">
                At a glance
              </p>
              <h3 className="mt-1 font-serif text-2xl font-semibold">
                School profile
              </h3>
            </div>
            <dl className="divide-y divide-slate-100 px-6">
              {facts.map(([label, value]) => (
                <div
                  key={label}
                  className="grid gap-1 py-3.5 sm:grid-cols-[8rem_1fr] sm:gap-4"
                >
                  <dt className="text-xs font-semibold text-slate-600">
                    {label}
                  </dt>
                  <dd className="text-sm font-medium text-navy-900">
                    {value}
                  </dd>
                </div>
              ))}
            </dl>
            <div className="border-t border-saffron-200 bg-saffron-50 px-6 py-3.5 text-[0.68rem] leading-5 text-saffron-900">
              Academic year {siteConfig.academicYear}. Seat availability is
              published in the official admission notification.
            </div>
          </Card>
        </div>
      </Container>
    </section>
  );
}

function ExploreSection() {
  return (
    <section className="bg-white py-16 sm:py-20 lg:py-24">
      <Container>
        <SectionHeading
          eyebrow="Find Your Way"
          title="Explore The School"
          description="A Clear Starting Point For Families, Students And Visitors. These Links Will Connect To The Full Public Pages In The Next Phase."
          align="center"
        />
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {exploreLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="group flex items-start gap-4 rounded-xl border border-navy-100 bg-white p-5 shadow-[0_1px_2px_rgba(10,42,74,0.03)] outline-none transition duration-200 hover:-translate-y-0.5 hover:border-navy-200 hover:shadow-card focus-visible:ring-2 focus-visible:ring-saffron-500 focus-visible:ring-offset-2"
            >
              <span className="flex size-11 shrink-0 items-center justify-center rounded-lg bg-saffron-100 text-navy-900 transition group-hover:bg-saffron-200">
                <ContentIcon
                  name={exploreIcons[link.label] ?? "academics"}
                  className="size-5"
                />
              </span>
              <span className="min-w-0 flex-1">
                <span className="flex items-center justify-between gap-3">
                  <span className="font-serif text-lg font-semibold text-navy-950">
                    {link.label}
                  </span>
                  <ArrowRight
                    aria-hidden="true"
                    className="size-4 shrink-0 text-slate-400 transition group-hover:translate-x-0.5 group-hover:text-navy-800"
                  />
                </span>
                <span className="mt-1 block text-sm leading-6 text-slate-600">
                  {link.description}
                </span>
              </span>
            </Link>
          ))}
        </div>
      </Container>
    </section>
  );
}

function AcademicsSection() {
  return (
    <section id="academics" className="border-y border-navy-100 bg-mist py-16 sm:py-20 lg:py-24">
      <Container>
        <div className="grid gap-10 lg:grid-cols-[0.82fr_1.18fr] lg:items-start lg:gap-16">
          <div>
            <SectionHeading
              eyebrow="Academics"
              title="Clear Pathways From School To Junior College."
              description="Classes VI To X Have 500 Seats In Total, Each Intermediate Group Has 40 Seats, And Vocational Intake Depends On Enrolment."
            />
            <div className="mt-7 inline-flex items-start gap-2 rounded-md border border-navy-200 bg-white px-4 py-3 text-xs leading-5 text-slate-600">
              <FileText
                aria-hidden="true"
                className="mt-0.5 size-4 shrink-0 text-saffron-800"
              />
              Curriculum documents and exam notices will be available in the
              downloads area.
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {academicPathways.map((pathway, index) => (
              <Card
                key={pathway.level}
                className="relative overflow-hidden p-6 before:absolute before:inset-x-0 before:top-0 before:h-1 before:bg-saffron-500"
              >
                <p className="text-[0.63rem] font-bold tracking-[0.16em] text-saffron-800 uppercase">
                  Pathway {String(index + 1).padStart(2, "0")}
                </p>
                <h3 className="mt-3 font-serif text-2xl font-semibold text-navy-950">
                  {pathway.level}
                </h3>
                <p className="mt-1 text-sm font-semibold text-navy-700">
                  {pathway.classes}
                </p>
                <p className="mt-4 text-sm leading-6 text-slate-600">
                  {pathway.description}
                </p>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {pathway.groups.map((group) => (
                    <li key={group}>
                      <span className="inline-flex rounded-full border border-navy-200 bg-navy-50 px-2.5 py-1 text-[0.65rem] font-semibold text-navy-800">
                        {group}
                      </span>
                    </li>
                  ))}
                </ul>
              </Card>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}

function FacilitiesSection() {
  return (
    <section className="bg-white py-16 sm:py-20 lg:py-24">
      <Container>
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            eyebrow="Campus And Facilities"
            title="Spaces That Support Everyday Learning."
            description="Classrooms, Laboratories, Library And A Safe Campus — The Everyday Spaces Our Students Learn In."
          />
          <Badge variant="soft" className="w-fit shrink-0">
            Campus facilities
          </Badge>
        </div>

        <div className="mt-10 grid gap-x-10 gap-y-0 sm:grid-cols-2 lg:grid-cols-3">
          {facilities.map((facility) => (
            <div
              key={facility.title}
              className="flex gap-4 border-t border-navy-100 py-5"
            >
              <span className="flex size-10 shrink-0 items-center justify-center rounded-md bg-navy-50 text-navy-700">
                <ContentIcon
                  name={facility.icon as ContentIconName}
                  className="size-4.5"
                />
              </span>
              <div>
                <h3 className="text-sm font-bold text-navy-950">
                  {facility.title}
                </h3>
                <p className="mt-1.5 text-sm leading-6 text-slate-600">
                  {facility.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}

async function NoticesSection() {
  const published = await getNotices();
  const ordered = [
    ...published.filter((n) => n.pinned),
    ...published.filter((n) => !n.pinned),
  ].slice(0, 3);
  return (
    <section id="notices" className="border-y border-navy-100 bg-paper py-16 sm:py-20 lg:py-24">
      <Container>
        <div className="grid gap-10 lg:grid-cols-[0.72fr_1.28fr] lg:gap-16">
          <div>
            <SectionHeading
              eyebrow="Notices And Circulars"
              title="Latest Updates In One Place."
              description="Official Circulars, Examination Schedules And School Announcements From The School Office, Newest First."
            />
            <div className="mt-7 flex items-center gap-2 text-xs text-slate-600">
              <CalendarDays aria-hidden="true" className="size-4" />
              Newest notices appear first.
            </div>
            <Button asChild variant="outline" className="mt-6">
              <Link href="/notices">
                All notices
                <ArrowRight aria-hidden="true" />
              </Link>
            </Button>
          </div>

          <div className="divide-y divide-navy-100 border-y border-navy-100">
            {ordered.length === 0 ? (
              <p className="py-8 text-sm leading-6 text-slate-600">
                School notices and circulars will appear here as soon as the
                school office publishes them.
              </p>
            ) : (
              ordered.map((notice) => (
              <article key={notice.id}>
                <div className="group grid gap-3 py-5 sm:grid-cols-[5.5rem_1fr] sm:gap-5">
                  <div className="flex h-fit w-fit flex-col items-center rounded-md border border-navy-200 bg-white px-3 py-2 text-center sm:w-full">
                    <span className="text-[0.6rem] font-bold tracking-[0.12em] text-saffron-800 uppercase">
                      {notice.type === "examination" ? "Exam" : "Notice"}
                    </span>
                    <span className="text-xs font-semibold text-navy-800">
                      {notice.dateLabel}
                    </span>
                  </div>
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <Badge variant="soft" className="text-[0.58rem]">
                        {notice.label}
                      </Badge>
                      {notice.pinned ? (
                        <span className="text-[0.58rem] font-bold tracking-[0.08em] text-saffron-800 uppercase">
                          Pinned
                        </span>
                      ) : null}
                    </div>
                    <h3 className="mt-2 font-serif text-lg font-semibold leading-snug text-navy-950">
                      {notice.title}
                    </h3>
                    <p className="mt-1 text-xs leading-5 text-slate-600">
                      {notice.summary}
                    </p>
                  </div>
                </div>
              </article>
              ))
            )}
          </div>
        </div>
      </Container>
    </section>
  );
}

async function GallerySection() {
  const photos = await getGalleryPhotos();
  const latest = photos.slice(0, 8);
  return (
    <section id="gallery" className="border-y border-navy-100 bg-mist py-16 sm:py-20 lg:py-24">
      <Container>
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            eyebrow="Life At School"
            title="Moments From Our Campus."
            description="Approved Photographs Of Learning, Sport, Culture And Campus Life, Published By The School."
          />
          <div className="flex w-fit shrink-0 flex-col items-start gap-2 sm:items-end">
            <Badge variant="outline">
              {latest.length > 0
                ? `${photos.length} photo${photos.length === 1 ? "" : "s"} published`
                : "Images pending"}
            </Badge>
            <Button asChild variant="outline" size="sm">
              <Link href="/gallery">
                View full gallery
                <ArrowRight aria-hidden="true" />
              </Link>
            </Button>
          </div>
        </div>

        {latest.length === 0 ? (
          <p className="mt-10 rounded-lg border border-dashed border-navy-200 bg-white p-8 text-center text-sm leading-6 text-slate-600">
            Photographs will appear here as soon as the school publishes them.
            In the meantime, browse the album structure on the full gallery
            page.
          </p>
        ) : (
          <div className="mt-10 grid auto-rows-[180px] grid-cols-2 gap-3 sm:auto-rows-[200px] sm:grid-cols-3 lg:auto-rows-[225px] lg:grid-cols-4">
            {latest.map((photo) => (
              <figure
                key={photo.id}
                className="group relative overflow-hidden rounded-lg"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={photo.imageUrl}
                  alt={photo.altText}
                  className="size-full object-cover transition duration-500 group-hover:scale-[1.03]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-950/80 via-navy-950/5 to-transparent" />
                <figcaption className="absolute inset-x-0 bottom-0 p-4">
                  <p className="text-sm font-semibold text-white">{photo.title}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        )}
      </Container>
    </section>
  );
}

function AdmissionsSection() {
  return (
    <section
      id="admissions"
      className="relative overflow-hidden bg-saffron-400 py-12 text-navy-950 sm:py-14"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 pattern-dots opacity-25"
      />
      <Container className="relative">
        <div className="flex flex-col gap-7 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-3xl">
            <p className="text-[0.68rem] font-bold tracking-[0.18em] text-navy-800 uppercase">
              Admissions
            </p>
            <h2 className="mt-2 font-serif text-3xl leading-tight font-semibold tracking-[-0.02em] text-navy-950 sm:text-4xl">
              Admissions run through the official CGG portal.
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-6 text-navy-900/75 sm:text-base">
              Applications, entrance-test notices, fee payment and hall tickets
              are handled by the Telangana Model Schools portal. Confirm
              eligibility, groups and seat availability with the school office.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button asChild variant="primary" size="lg">
              <Link href="/admissions">
                Admissions information
                <ArrowRight aria-hidden="true" />
              </Link>
            </Button>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="border-navy-900/30 bg-transparent hover:bg-white/25"
            >
              <a
                href={siteConfig.admissions.portalUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Apply On Official CGG Portal (Opens In A New Tab)"
              >
                Apply on CGG portal
                <ArrowUpRight aria-hidden="true" />
              </a>
            </Button>
          </div>
        </div>
        <p className="mt-6 text-[0.65rem] font-semibold tracking-[0.08em] text-navy-900/55 uppercase">
          {siteConfig.contact.phone} · {siteConfig.contact.email}
        </p>
      </Container>
    </section>
  );
}
