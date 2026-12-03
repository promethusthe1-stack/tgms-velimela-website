import { ArrowRight, Quote } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import { PageCta } from "@/components/site/page-cta";
import { PageHero } from "@/components/site/page-hero";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Container } from "@/components/ui/container";
import { ContentIcon, type ContentIconName } from "@/components/ui/content-icon";
import { SectionHeading } from "@/components/ui/section-heading";
import {
  facilities,
  missionStatement,
  principalMessageParagraphs,
  schoolProfileFacts,
  schoolStory,
  values,
  visionStatement,
} from "@/content/placeholders";
import { siteConfig } from "@/config/site";
import { getPrincipalOverride } from "@/lib/cms-store";

export const metadata: Metadata = {
  title: "About The School",
  description: "About Telangana Model School & Junior College, Velimela: Established In June 2013, Classes VI To XII And Intermediate Groups, Governed By Telangana Model Schools, Department Of School Education.",
  alternates: { canonical: "/about" },
};

export default async function AboutPage() {
  const principal = await getPrincipalOverride();
  const principalName = principal?.name ?? siteConfig.principal.name;
  const principalQualification =
    principal?.qualification ?? siteConfig.principal.qualification;
  const principalPhoto =
    principal?.photoUrl ?? "/images/principal-mari-padma-latha.jpg";
  return (
    <>
      <PageHero
        eyebrow="About Our School"
        title="A School Community Rooted In Care And Purpose."
        description="Our School Serves Students From Velimela And Surrounding Areas, Offering Education From Class VI To Senior Intermediate, Following The State Syllabus In English Medium."
        breadcrumbs={[{ label: "About" }]}
        badge="School profile published"
        aside={<ProfileCard />}
      />

      <section className="bg-paper py-14 sm:py-20">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-start lg:gap-16">
            <div>
              <SectionHeading
                eyebrow="Our Story"
                title="Welcome To Our School."
              />
              <div className="mt-6 space-y-4 text-sm leading-7 text-slate-600">
                {schoolStory.map((paragraph) => (
                  <p key={paragraph.slice(0, 40)}>{paragraph}</p>
                ))}
              </div>

              <div className="mt-7 flex flex-wrap gap-3">
                <Button asChild variant="primary">
                  <Link href="/academics">
                    Explore academics
                    <ArrowRight aria-hidden="true" />
                  </Link>
                </Button>
                <Button asChild variant="outline">
                  <Link href="/faculty">Meet the staff</Link>
                </Button>
              </div>
            </div>

            <div>
              <div className="relative aspect-[4/3] overflow-hidden rounded-xl border border-navy-100 bg-navy-100">
                <Image
                  src="/images/school-campus.jpg"
                  alt="The Telangana Model School and Junior College campus building in Velimela"
                  fill
                  sizes="(min-width: 1024px) 45vw, 100vw"
                  className="object-cover object-center"
                />
              </div>
              <p className="mt-3 text-xs leading-5 text-slate-600">
                The school campus in Velimela, Sangareddy district.
              </p>

              <Card className="mt-6 border-navy-100 p-5">
                <h2 className="text-xs font-bold tracking-[0.14em] text-saffron-800 uppercase">
                  At a glance
                </h2>
                <dl className="mt-3 divide-y divide-slate-100">
                  {schoolProfileFacts.map(([label, value]) => (
                    <div
                      key={label}
                      className="grid gap-1 py-2.5 sm:grid-cols-[7.5rem_1fr] sm:gap-3"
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
              </Card>
            </div>
          </div>
        </Container>
      </section>

      <section className="bg-white py-14 sm:py-20">
        <Container>
          <SectionHeading
            eyebrow="Purpose And Direction"
            title="Aim And Vision"
            description="The School’s Official Aim And Vision Statements, Published Word For Word."
            align="center"
          />
          <div className="mt-9 grid gap-5 lg:grid-cols-2">
            <Card className="relative overflow-hidden p-7 before:absolute before:inset-x-0 before:top-0 before:h-1 before:bg-saffron-500">
              <p className="text-[0.65rem] font-bold tracking-[0.16em] text-saffron-800 uppercase">
                Aim
              </p>
              <h3 className="mt-2 font-serif text-2xl font-semibold text-navy-950">
                Why the school exists
              </h3>
              <p className="mt-3 text-sm leading-7 text-slate-600">
                {missionStatement}
              </p>
            </Card>
            <Card className="relative overflow-hidden p-7 before:absolute before:inset-x-0 before:top-0 before:h-1 before:bg-navy-700">
              <p className="text-[0.65rem] font-bold tracking-[0.16em] text-navy-700 uppercase">
                Vision
              </p>
              <h3 className="mt-2 font-serif text-2xl font-semibold text-navy-950">
                What the school is working towards
              </h3>
              <p className="mt-3 text-sm leading-7 text-slate-600">
                {visionStatement}
              </p>
            </Card>
          </div>
        </Container>
      </section>

      <section className="border-y border-navy-100 bg-mist py-14 sm:py-20">
        <Container>
          <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-start lg:gap-16">
            <SectionHeading
              eyebrow="What We Stand For"
              title="Values That Shape Everyday Life."
              description="These Values Are Part Of The Proposed School Identity Supplied In The Brief. The School Should Confirm The Final List And Any Wording."
            />
            <ul className="grid gap-3 sm:grid-cols-2">
              {values.map((value) => (
                <li
                  key={value}
                  className="flex items-center gap-3 rounded-lg border border-navy-100 bg-white px-4 py-3.5 text-sm font-semibold text-navy-900"
                >
                  <span
                    aria-hidden="true"
                    className="size-2 rounded-full bg-saffron-500"
                  />
                  {value}
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      <section className="bg-white py-14 sm:py-20">
        <Container>
          <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:gap-16">
            <div className="rounded-xl border border-navy-100 bg-paper p-7">
              <div className="flex items-center gap-4">
                <span className="relative size-16 shrink-0 overflow-hidden rounded-full border border-navy-200 bg-navy-100">
                  {principal?.photoUrl ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={principal.photoUrl}
                      alt={`${principalName}, Principal`}
                      className="size-full object-cover object-top"
                    />
                  ) : (
                    <Image
                      src={principalPhoto}
                      alt={`${principalName}, Principal`}
                      fill
                      sizes="64px"
                      className="object-cover object-top"
                    />
                  )}
                </span>
                <div>
                  <p className="text-[0.65rem] font-bold tracking-[0.16em] text-saffron-800 uppercase">
                    Principal
                  </p>
                  <p className="mt-1 font-serif text-2xl font-semibold text-navy-950">
                    {principalName}
                  </p>
                  <p className="mt-1 text-xs leading-5 text-slate-600">
                    Principal, Telangana Model School &amp; Junior College
                  </p>
                  <p className="mt-1 text-xs font-semibold text-navy-900">
                    {principalQualification}
                  </p>
                </div>
              </div>
              <div className="mt-6 flex flex-wrap gap-2">
                <Badge variant="outline">Principal</Badge>
                <Badge variant="outline">School leadership</Badge>
              </div>
            </div>

            <div>
              <p className="flex items-center gap-2 text-[0.65rem] font-bold tracking-[0.16em] text-saffron-800 uppercase">
                <Quote aria-hidden="true" className="size-4" />
                Principal’s message
              </p>
              <blockquote className="mt-4 border-l-2 border-saffron-500 pl-5">
                {principalMessageParagraphs.map((paragraph, index) => (
                  <p
                    key={paragraph}
                    className={`font-serif text-xl leading-[1.5] font-medium text-navy-950 italic sm:text-[1.55rem] ${
                      index === 0 ? "" : "mt-4"
                    }`}
                  >
                    {paragraph}
                  </p>
                ))}
                <footer className="mt-4 text-xs font-semibold tracking-[0.08em] text-slate-600 uppercase">
                  {principalName} · Principal
                </footer>
              </blockquote>
              <Button asChild variant="outline" className="mt-6">
                <Link href="/faculty">View the staff section</Link>
              </Button>
            </div>
          </div>
        </Container>
      </section>

      <section id="facilities" className="border-t border-navy-100 bg-paper py-14 sm:py-20">
        <Container>
          <SectionHeading
            eyebrow="Campus And Facilities"
            title="Spaces That Support Everyday Learning."
            description="Every Facility Must Be Confirmed On Site Before Publication. The List Below Is A Proposed Structure, Not A Verified Inventory."
          />
          <div className="mt-9 grid gap-x-10 gap-y-0 sm:grid-cols-2 lg:grid-cols-3">
            {facilities.map((facility) => (
              <div
                key={facility.title}
                className="flex gap-4 border-t border-navy-100 py-5"
              >
                <span className="flex size-10 shrink-0 items-center justify-center rounded-md bg-white text-navy-700">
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
          <div className="mt-8">
            <Button asChild variant="outline">
              <Link href="/gallery">
                Browse the gallery
                <ArrowRight aria-hidden="true" />
              </Link>
            </Button>
          </div>
        </Container>
      </section>

      <PageCta
        eyebrow="Next Step"
        title="See What Learning Looks Like Here."
        description="Review The Academic Pathways And The Admission Process, Then Contact The School Office With Any Questions."
        primary={{ label: "Explore Academics", href: "/academics" }}
        secondary={{ label: "Admissions", href: "/admissions" }}
      />
    </>
  );
}

function ProfileCard() {
  const facts = [
    ["Established", siteConfig.established],
    ["Classes", "VI to XII"],
    ["Board", siteConfig.board],
    ["UDISE", "36162600108"],
    ["College Code", "49032"],
  ];

  return (
    <Card className="border-white/15 bg-white/[0.06] p-6 text-white backdrop-blur-sm">
      <p className="text-[0.65rem] font-bold tracking-[0.16em] text-saffron-300 uppercase">
        School profile
      </p>
      <dl className="mt-4 divide-y divide-white/10">
        {facts.map(([label, value]) => (
          <div key={label} className="grid gap-1 py-2.5">
            <dt className="text-[0.68rem] font-semibold text-white/50">
              {label}
            </dt>
            <dd className="text-sm font-medium text-white/90">{value}</dd>
          </div>
        ))}
      </dl>
    </Card>
  );
}
