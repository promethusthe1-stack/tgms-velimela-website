import { CheckCircle2, Quote } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import { PageCta } from "@/components/site/page-cta";
import { PageHero } from "@/components/site/page-hero";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { siteConfig } from "@/config/site";
import { getPrincipalOverride } from "@/lib/cms-store";
import {
  facultyTeams,
  principalMessageParagraphs,
} from "@/content/placeholders";
import {
  getStaffMembers,
  type StaffCategory,
  type StaffMember,
} from "@/lib/cms-store";

export const metadata: Metadata = {
  title: "Faculty And Staff",
  description: "Faculty And Staff Information For Telangana Model School & Junior College, Velimela. Principal Mari Padma Latha And School-Published Staff Profiles.",
  alternates: { canonical: "/faculty" },
};

const publishedDetails = [
  "Name and official designation, approved by the staff member and the school",
  "Subject or responsibilities, where relevant",
  "Verified qualifications, if the school chooses to publish them",
  "An approved photograph with consent, or initials if no photo is supplied",
];

const TEAM_CATEGORY_MAP: Record<string, StaffCategory> = {
  "School leadership": "leadership",
  "Teaching faculty": "teaching",
  "Non-teaching staff": "non-teaching",
};

export default async function FacultyPage() {
  const [staffMembers, principalOverride] = await Promise.all([
    getStaffMembers(),
    getPrincipalOverride(),
  ]);
  const principalName = principalOverride?.name ?? siteConfig.principal.name;
  const principalQualification =
    principalOverride?.qualification ?? siteConfig.principal.qualification;
  const principalPhoto =
    principalOverride?.photoUrl ?? "/images/principal-mari-padma-latha.jpg";

  return (
    <>
      <PageHero
        eyebrow="Faculty And Staff"
        title="The People Behind Everyday Learning."
        description="The Principal’s Name And Photograph Are Confirmed. Additional Teaching And Non-Teaching Staff Profiles Published Through The School Admin Portal Appear Below."
        breadcrumbs={[{ label: "Faculty" }]}
        badge={
          staffMembers.length > 0
            ? `Principal + ${staffMembers.length} staff published`
            : "Principal confirmed"
        }
        aside={
          <div className="rounded-xl border border-white/15 bg-white/[0.06] p-6 text-white backdrop-blur-sm">
            <p className="text-[0.65rem] font-bold tracking-[0.16em] text-saffron-300 uppercase">
              School office
            </p>
            <p className="mt-3 text-sm font-semibold text-white">
              {siteConfig.contact.officeHours}
            </p>
            <p className="mt-1 text-xs leading-5 text-white/70">
              Monday to Saturday (second Saturdays and holidays excepted)
            </p>
            <div className="mt-4 border-t border-white/10 pt-4">
              <p className="text-[0.65rem] font-bold tracking-[0.16em] text-saffron-300 uppercase">
                Campus address
              </p>
              <p className="mt-2 text-sm leading-6 text-white/80">
                {siteConfig.contact.address}
              </p>
              <p className="mt-3 text-xs font-semibold text-white">
                Phone: {siteConfig.contact.phone}
              </p>
            </div>
          </div>
        }
      />

      <section className="bg-paper py-14 sm:py-20">
        <Container>
          <SectionHeading
            eyebrow="School Leadership"
            title="Principal"
            description="The Principal’s Name, Photograph, Qualifications And Message Are Published."
          />

          <div className="mt-8 grid gap-6 lg:grid-cols-[0.85fr_1.15fr] lg:items-stretch">
            <Card className="overflow-hidden">
              <div className="relative aspect-[4/3] bg-navy-100">
                {principalOverride?.photoUrl ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={principalOverride.photoUrl}
                    alt={`${principalName}, Principal of Telangana Model School & Junior College, Velimela`}
                    className="size-full object-cover object-top"
                  />
                ) : (
                  <Image
                    src={principalPhoto}
                    alt={`${principalName}, Principal of Telangana Model School & Junior College, Velimela`}
                    fill
                    sizes="(min-width: 1024px) 40vw, 100vw"
                    className="object-cover object-top"
                  />
                )}
              </div>
              <div className="p-5">
                <p className="text-[0.62rem] font-bold tracking-[0.16em] text-saffron-800 uppercase">
                  Principal
                </p>
                <p className="mt-1 font-serif text-lg font-semibold text-navy-950">
                  {principalName}
                </p>
                <p className="mt-1 text-xs leading-5 text-slate-600">
                  Principal, Telangana Model School &amp; Junior College,
                  Velimela.
                </p>
                <p className="mt-1 text-xs font-semibold text-navy-900">
                  {principalQualification}
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  <Badge variant="outline" className="text-[0.6rem]">Principal</Badge>
                  <Badge variant="outline" className="text-[0.6rem]">School leadership</Badge>
                </div>
              </div>
            </Card>

            <Card className="flex flex-col justify-center p-7 sm:p-9">
              <Quote aria-hidden="true" className="size-8 text-saffron-500" />
              <blockquote className="mt-4">
                {principalMessageParagraphs.map((paragraph, index) => (
                  <p
                    key={paragraph}
                    className={`font-serif text-lg leading-[1.6] font-medium text-navy-950 italic sm:text-[1.3rem] ${
                      index === 0 ? "mt-0" : "mt-4"
                    }`}
                  >
                    {paragraph}
                  </p>
                ))}
                <footer className="mt-4 text-xs font-semibold tracking-[0.08em] text-slate-600 uppercase">
                  {principalName} · Principal
                </footer>
              </blockquote>
              <div className="mt-6">
                <Button asChild variant="outline">
                  <Link href="/about">Read about the school</Link>
                </Button>
              </div>
            </Card>
          </div>
        </Container>
      </section>

      <section className="border-y border-navy-100 bg-white py-14 sm:py-20">
        <Container>
          <SectionHeading
            eyebrow="Staff Directory"
            title="Teaching And Support Teams."
            description="Staff Profiles Published By The School Administration Appear Under Their Respective Teams Below."
          />

          <div className="mt-10 space-y-12">
            {facultyTeams.map((team) => {
              const category = TEAM_CATEGORY_MAP[team.title] ?? "teaching";
              const membersInGroup = staffMembers
                .filter((member) => member.category === category)
                .sort(
                  (a, b) => staffRank(a) - staffRank(b),
                );

              return (
                <div key={team.title}>
                  <div className="flex flex-wrap items-end justify-between gap-3 border-b-2 border-navy-100 pb-3">
                    <div>
                      <h3 className="font-serif text-2xl font-semibold text-navy-950">
                        {team.title}
                      </h3>
                      <p className="mt-1 text-sm text-slate-600">
                        {team.description}
                      </p>
                    </div>
                    <p className="text-xs font-bold tracking-[0.08em] text-slate-500 uppercase">
                      {membersInGroup.length}{" "}
                      {membersInGroup.length === 1 ? "profile" : "profiles"}
                    </p>
                  </div>

                  {membersInGroup.length === 0 ? (
                    <p className="mt-6 rounded-md border border-dashed border-navy-200 bg-paper p-5 text-sm text-slate-600">
                      No profiles published in this group yet. Profiles appear
                      here once the school adds them.
                    </p>
                  ) : (
                    <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-5 lg:grid-cols-4 xl:grid-cols-5">
                      {membersInGroup.map((member) => (
                        <StaffCard key={member.id} member={member} />
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </Container>
      </section>

      <section className="bg-mist py-14 sm:py-20">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start lg:gap-16">
            <SectionHeading
              eyebrow="Publication Rules"
              title="What The School Must Approve."
              description="Publishing Staff Details Carries Privacy And Safeguarding Responsibilities. These Rules Apply To Every Profile."
            />
            <ul className="space-y-3">
              {publishedDetails.map((detail) => (
                <li
                  key={detail}
                  className="flex items-start gap-3 rounded-md border border-navy-100 bg-white px-4 py-3.5 text-sm leading-6 text-navy-900"
                >
                  <CheckCircle2
                    aria-hidden="true"
                    className="mt-0.5 size-4 shrink-0 text-emerald-700"
                  />
                  {detail}
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      <PageCta
        eyebrow="Contact"
        title="Need To Reach A Member Of Staff?"
        description="Use The School Office As The First Point Of Contact. Direct Staff Contact Details Will Not Be Published Without Consent."
        primary={{ label: "Contact The School", href: "/contact" }}
        secondary={{ label: "About The School", href: "/about" }}
      />
    </>
  );
}

function staffRank(member: StaffMember): number {
  const designation = member.designation.toUpperCase();
  if (designation.startsWith("PRINCIPAL")) return 0;
  if (designation.startsWith("PGT")) return 1;
  if (designation.startsWith("TGT")) return 2;
  return 3;
}

function StaffCard({ member }: { member: StaffMember }) {
  const initials = member.name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");

  return (
    <article className="overflow-hidden rounded-lg border border-navy-100 bg-white shadow-[0_1px_2px_rgba(10,42,74,0.05)]">
      <div className="relative aspect-[3/4] bg-navy-50">
        {member.photoUrl ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={member.photoUrl}
            alt={`${member.name}, ${member.designation}`}
            className="size-full object-cover object-top"
          />
        ) : (
          <span className="flex size-full items-center justify-center bg-gradient-to-b from-navy-50 to-navy-100 font-serif text-3xl font-semibold text-navy-700">
            {initials}
          </span>
        )}
      </div>
      <div className="h-[3px] bg-saffron-500" aria-hidden="true" />
      <div className="p-3.5 text-center">
        <p className="font-serif text-sm font-semibold leading-snug text-navy-950">
          {member.name}
        </p>
        <p className="mt-0.5 text-xs font-bold text-navy-900">
          {member.designation}
        </p>
        {member.qualification ? (
          <p className="mt-1 text-[0.68rem] leading-4 text-slate-500">
            {member.qualification}
          </p>
        ) : null}
        {member.joiningDate ? (
          <p className="mt-2 border-t border-dashed border-navy-100 pt-2 text-[0.62rem] leading-4 text-slate-500">
            Date of joining: {member.joiningDate}
          </p>
        ) : null}
      </div>
    </article>
  );
}
