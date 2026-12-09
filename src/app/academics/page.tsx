import { ArrowRight, FileText, Leaf } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import { ContentNotice } from "@/components/site/content-notice";
import { PageCta } from "@/components/site/page-cta";
import { PageHero } from "@/components/site/page-hero";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Container } from "@/components/ui/container";
import { ContentIcon, type ContentIconName } from "@/components/ui/content-icon";
import { SectionHeading } from "@/components/ui/section-heading";

const weeklyMenu = [
  { day: "Monday", menu: "Rice, dal and a vegetable curry, with egg" },
  { day: "Tuesday", menu: "Rice, sambar and a vegetable fry" },
  { day: "Wednesday", menu: "Rice, dal-leafy vegetable curry, with egg" },
  { day: "Thursday", menu: "Rice, vegetable curry and rasam" },
  { day: "Friday", menu: "Rice, dal, curd and a fry, with egg" },
  { day: "Saturday", menu: "Rice, sambar and a sweet" },
];

const breakfastItems = [
  "Dosa With Chutney",
  "Idly With Sambar",
  "Poori With Aloo Kurma",
  "Bonda With Chutney",
  "Millet Upma With Chutney",
  "Millet Idli With Sambar",
];
import {
  academicPathways,
  academicSupport,
  courseOfferings,
  facilities,
  intermediateGroups,
  offeredSubjects,
  vocationalCourses,
} from "@/content/placeholders";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Academics",
  description: "Academics At Telangana Model School & Junior College, Velimela: Secondary Classes, Intermediate Groups MPC, BiPC, CEC And ACE With 40 Seats Each, And Vocational Education In IT/ITES And Beauty & Wellness.",
  alternates: { canonical: "/academics" },
};

export default function AcademicsPage() {
  return (
    <>
      <PageHero
        eyebrow="Academics"
        title="Clear Pathways From School To Junior College."
        description="Classes VI To X, Intermediate Groups MPC, BiPC, CEC And ACE, And Vocational Education In IT/ITES And Beauty & Wellness — All Taught In English Medium."
        breadcrumbs={[{ label: "Academics" }]}
        badge={`Academic year ${siteConfig.academicYear}`}
        aside={
          <Card className="border-white/15 bg-white/[0.06] p-6 text-white backdrop-blur-sm">
            <p className="text-[0.65rem] font-bold tracking-[0.16em] text-saffron-300 uppercase">
              At a glance
            </p>
            <dl className="mt-4 space-y-3 text-sm">
              <div className="flex items-center justify-between gap-4 border-b border-white/10 pb-3">
                <dt className="text-white/55">Classes</dt>
                <dd className="font-semibold text-white/90">VI to XII</dd>
              </div>
              <div className="flex items-center justify-between gap-4 border-b border-white/10 pb-3">
                <dt className="text-white/55">Medium</dt>
                <dd className="font-semibold text-white/90">English</dd>
              </div>
              <div className="flex items-center justify-between gap-4">
                <dt className="text-white/55">Intermediate</dt>
                <dd className="text-right font-semibold text-white/90">
                  MPC · BiPC · CEC · ACE
                </dd>
              </div>
            </dl>
            <p className="mt-4 text-xs leading-5 text-white/55">
              Each intermediate group has 40 seats for the current academic
              year; group-specific subject combinations can be confirmed with
              the school office.
            </p>
          </Card>
        }
      />

      <section className="bg-paper py-14 sm:py-20">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start lg:gap-16">
            <div>
              <SectionHeading
                eyebrow="Pathway 01"
                title="Secondary School"
                description={academicPathways[0]?.description}
              />
              <div className="mt-6 flex flex-wrap gap-2">
                {academicPathways[0]?.groups.map((group) => (
                  <Badge key={group} variant="soft">
                    {group}
                  </Badge>
                ))}
              </div>
              <ContentNotice title="Academic Information:" className="mt-6">
                The subject list and assessment calendar follow the school’s
                academic planner. Contact the school office for the latest
                subject and language options.
              </ContentNotice>
            </div>

            <Card className="p-6 sm:p-8">
              <h2 className="flex items-center gap-2 text-xs font-bold tracking-[0.14em] text-saffron-800 uppercase">
                <ContentIcon name="academics" className="size-4" />
                Subjects offered
              </h2>
              <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
                {offeredSubjects.map((subject) => (
                  <li
                    key={subject}
                    className="flex items-start gap-2.5 rounded-md border border-navy-100 bg-paper px-3.5 py-3 text-sm leading-6 text-navy-900"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-2 size-1.5 shrink-0 rounded-full bg-saffron-500"
                    />
                    {subject}
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-xs leading-5 text-slate-600">
                These subjects are offered across the school and junior college.
                Group-specific combinations and language options should be
                confirmed with the school office.
              </p>
            </Card>
          </div>
        </Container>
      </section>

      <section className="border-y border-navy-100 bg-white py-14 sm:py-20">
        <Container>
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading
              eyebrow="Pathway 02"
              title="Intermediate Groups"
              description={`The junior college offers group pathways for first and second year. Each group has 40 seats for the ${siteConfig.academicYear} academic year.`}
            />
            <Badge variant="outline" className="w-fit shrink-0">
              40 seats per group
            </Badge>
          </div>

          <div className="mt-9 grid gap-4 sm:grid-cols-2">
            {intermediateGroups.map((group) => (
              <Card
                key={group.code}
                className="relative overflow-hidden p-6 before:absolute before:inset-x-0 before:top-0 before:h-1 before:bg-saffron-500"
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-[0.65rem] font-bold tracking-[0.16em] text-saffron-800 uppercase">
                      Intermediate
                    </p>
                    <h3 className="mt-1 font-serif text-3xl font-semibold text-navy-950">
                      {group.code}
                    </h3>
                  </div>
                  <span className="flex size-10 items-center justify-center rounded-md bg-navy-50 text-navy-700">
                    <ContentIcon name="flask" className="size-5" />
                  </span>
                </div>
                <p className="mt-3 text-sm font-medium text-navy-800">
                  {group.subjects}
                </p>
                <p className="mt-3 text-xs leading-5 text-slate-600">
                  {group.note}
                </p>
              </Card>
            ))}
          </div>

          <div className="mt-12">
            <h2 className="font-serif text-2xl font-semibold text-navy-950 sm:text-3xl">
              Classes And Courses Offered
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600">
              Course Structure For The Academic Year {siteConfig.academicYear}.
              Classes VI To X Have 500 Seats In Total, And Each Intermediate
              Group Has 40 Seats. Vocational Seats Depend On Enrollment.
            </p>
            <div
              className="mt-5 overflow-x-auto rounded-lg border border-navy-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-saffron-500"
              role="region"
              aria-label="Classes And Courses Offered"
              tabIndex={0}
            >
              <table className="w-full min-w-[38rem] border-collapse text-left text-sm">
                <caption className="sr-only">
                  Classes and courses offered, with classes or groups, medium of
                  instruction and seat availability
                </caption>
                <thead>
                  <tr className="bg-navy-950 text-white">
                    {["Course", "Classes / Groups", "Medium", "Seats"].map(
                      (heading) => (
                        <th
                          key={heading}
                          scope="col"
                          className="px-4 py-3 text-[0.66rem] font-bold tracking-[0.12em] uppercase"
                        >
                          {heading}
                        </th>
                      ),
                    )}
                  </tr>
                </thead>
                <tbody className="divide-y divide-navy-100 bg-white">
                  {courseOfferings.map((row) => (
                    <tr key={row.course}>
                      <th
                        scope="row"
                        className="px-4 py-3 font-semibold text-navy-950"
                      >
                        {row.course}
                      </th>
                      <td className="px-4 py-3 text-slate-600">{row.classes}</td>
                      <td className="px-4 py-3 text-slate-600">{row.medium}</td>
                      <td className="px-4 py-3 text-slate-600">{row.seats}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-2 text-xs leading-5 text-slate-600 md:hidden">
              Scroll the table sideways to see the medium and seats.
            </p>
          </div>

          <div className="mt-8 rounded-xl border border-navy-100 bg-paper p-6">
            <h2 className="font-serif text-xl font-semibold text-navy-950">
              Vocational education
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600">
              Alongside the academic groups, the school offers vocational trades:
            </p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {vocationalCourses.map((course) => (
                <li key={course}>
                  <Badge variant="soft">{course}</Badge>
                </li>
              ))}
            </ul>
            <p className="mt-3 text-xs leading-5 text-slate-600">
              Batch intake, eligibility and certification details should be
              confirmed with the school office.
            </p>
          </div>
        </Container>
      </section>

      <section className="bg-mist py-14 sm:py-20">
        <Container>
          <SectionHeading
            eyebrow="Learning Support"
            title="How Learning Is Organised."
            description="A Proposed Overview Of Assessment, Language And Co-Curricular Support. Final Details Come From The School’s Academic Plan."
          />
          <div className="mt-9 grid gap-4 sm:grid-cols-3">
            {academicSupport.map((item) => (
              <Card key={item.title} className="p-6">
                <span className="flex size-11 items-center justify-center rounded-lg bg-saffron-100 text-navy-900">
                  <ContentIcon
                    name={item.icon as ContentIconName}
                    className="size-5"
                  />
                </span>
                <h3 className="mt-4 font-serif text-xl font-semibold text-navy-950">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  {item.description}
                </p>
              </Card>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-white py-14 sm:py-20">
        <Container>
          <div className="grid gap-8 lg:grid-cols-[1fr_1fr] lg:items-center lg:gap-16">
            <div>
              <SectionHeading
                eyebrow="Campus And Resources"
                title="Facilities That Support The Curriculum."
                description="Laboratories, Library And Computer Access Are Proposed Facilities. Their Availability And Condition Must Be Verified Before Publication."
              />
              <div className="mt-6 flex flex-wrap gap-3">
                <Button asChild variant="primary">
                  <Link href="/about#facilities">
                    See campus facilities
                    <ArrowRight aria-hidden="true" />
                  </Link>
                </Button>
                <Button asChild variant="outline">
                  <Link href="/downloads">
                    <FileText aria-hidden="true" />
                    Curriculum downloads
                  </Link>
                </Button>
              </div>
            </div>
            <ul className="grid gap-2 sm:grid-cols-2">
              {facilities.slice(0, 6).map((facility) => (
                <li
                  key={facility.title}
                  className="flex items-center gap-3 rounded-md border border-navy-100 bg-paper px-4 py-3 text-sm font-medium text-navy-900"
                >
                  <ContentIcon
                    name={facility.icon as ContentIconName}
                    className="size-4 shrink-0 text-saffron-800"
                  />
                  {facility.title}
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      <section className="bg-mist py-14 sm:py-20">
        <Container>
          <SectionHeading
            eyebrow="Dining"
            title="Meal Menu"
            description="The Weekly Menu Is Displayed Here And On The School Notice Board. Concerns About Food Quality Can Be Raised With The Principal."
          />
          <div className="mt-8 overflow-x-auto rounded-lg border border-navy-100 bg-white">
            <table className="w-full min-w-[30rem] border-collapse text-left text-sm">
              <caption className="sr-only">
                Weekly Meal Menu, With Day And Menu
              </caption>
              <thead>
                <tr className="border-b border-navy-100 bg-navy-50 text-[0.7rem] font-bold tracking-[0.1em] text-navy-900 uppercase">
                  <th scope="col" className="px-4 py-3">Day</th>
                  <th scope="col" className="px-4 py-3">Menu</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-navy-100">
                {weeklyMenu.map((entry) => (
                  <tr key={entry.day} className="hover:bg-paper/60">
                    <th
                      scope="row"
                      className="w-32 px-4 py-3 align-top font-bold text-navy-950"
                    >
                      {entry.day}
                    </th>
                    <td className="px-4 py-3 leading-6 text-slate-700">
                      {entry.menu}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-12">
            <h3 className="font-serif text-2xl font-semibold text-navy-950">
              Breakfast Scheme
            </h3>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600">
              A Total Of Six Types Of Food Will Be Served Under The Breakfast
              Scheme:
            </p>

            <div className="mt-6 grid gap-6 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
              <div className="rounded-lg border border-saffron-200 bg-saffron-50/70 p-5">
                <ul className="space-y-2 text-sm font-semibold text-navy-900">
                  {breakfastItems.map((item) => (
                    <li key={item} className="flex items-center gap-2.5">
                      <Leaf
                        aria-hidden="true"
                        className="size-4 shrink-0 text-green-700"
                      />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="overflow-hidden rounded-xl border border-navy-100 bg-white">
                <Image
                  src="/images/breakfast-scheme.jpg"
                  alt="Telangana Breakfast Scheme: six food types and their serving quantities for Classes 1–5 and 6–10"
                  width={1086}
                  height={657}
                  sizes="(min-width: 1024px) 40vw, 100vw"
                  className="h-auto w-full"
                />
              </div>
            </div>
          </div>
        </Container>
      </section>

      <PageCta
        eyebrow="Admissions"
        title="Questions About Classes Or Groups?"
        description="Read The Admission Process, Then Contact The School Office About Eligibility, Documents And Seats."
        primary={{ label: "Admissions Information", href: "/admissions" }}
        secondary={{ label: "Contact The School", href: "/contact" }}
      />
    </>
  );
}
