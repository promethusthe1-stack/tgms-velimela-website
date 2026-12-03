import { FileCheck2, FileText, FolderOpen, ShieldCheck } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";

import { ContentNotice } from "@/components/site/content-notice";
import { EmptyState } from "@/components/site/empty-state";
import { PageCta } from "@/components/site/page-cta";
import { PageHero } from "@/components/site/page-hero";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Container } from "@/components/ui/container";
import { ContentIcon, type ContentIconName } from "@/components/ui/content-icon";
import { SectionHeading } from "@/components/ui/section-heading";
import { downloadCategories } from "@/content/placeholders";

export const metadata: Metadata = {
  title: "Downloads",
  description: "Forms, Circulars And Documents For Telangana Model School & Junior College, Velimela. No Verified Files Have Been Published Yet.",
  alternates: { canonical: "/downloads" },
};

export default function DownloadsPage() {
  return (
    <>
      <PageHero
        eyebrow="Downloads"
        title="Forms, Circulars And Documents."
        description="Approved PDFs And Forms Published By The School Will Be Available Here."
        breadcrumbs={[{ label: "Downloads" }]}
        badge="No files published"
        aside={
          <div className="rounded-xl border border-white/15 bg-white/[0.06] p-6 text-white backdrop-blur-sm">
            <p className="text-[0.65rem] font-bold tracking-[0.16em] text-saffron-300 uppercase">
              File policy
            </p>
            <ul className="mt-4 space-y-3 text-sm leading-6 text-white/70">
              <li className="flex items-start gap-2.5">
                <ShieldCheck
                  aria-hidden="true"
                  className="mt-1 size-4 shrink-0 text-saffron-400"
                />
                PDF, DOCX and XLSX only
              </li>
              <li className="flex items-start gap-2.5">
                <FileCheck2
                  aria-hidden="true"
                  className="mt-1 size-4 shrink-0 text-saffron-400"
                />
                Checked and approved by the school office
              </li>
              <li className="flex items-start gap-2.5">
                <FileText
                  aria-hidden="true"
                  className="mt-1 size-4 shrink-0 text-saffron-400"
                />
                Dated and clearly named
              </li>
            </ul>
          </div>
        }
      />

      <section className="bg-paper py-14 sm:py-20">
        <Container>
          <SectionHeading
            eyebrow="Document Library"
            title="Nothing To Download Yet."
            description="The Library Is Intentionally Empty. Files Will Appear Only After The School Uploads, Checks And Approves Them."
          />

          <div className="mt-8">
            <EmptyState
              icon={<FolderOpen aria-hidden="true" className="size-5" />}
              title="No Verified Documents Have Been Published"
              description="This Is The Empty State Families Will See Until The First Approved Circular, Form Or Prospectus Is Added. No Sample Files Have Been Invented."
              action={{ label: "Contact The School Office", href: "/contact" }}
            />
          </div>

          <ContentNotice title="Do Not Use Unofficial Copies:" className="mt-8">
            Until documents appear here, request forms and circulars directly
            from the school office. Do not rely on forwarded or unofficial copies.
          </ContentNotice>
        </Container>
      </section>

      <section className="border-y border-navy-100 bg-white py-14 sm:py-20">
        <Container>
          <SectionHeading
            eyebrow="What Will Be Available"
            title="Document Categories."
            description="These Categories Match The Planned CMS. Each Will Show Only Published, Approved Files."
          />

          <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {downloadCategories.map((category) => (
              <Card key={category.title} className="p-6">
                <span className="flex size-11 items-center justify-center rounded-lg bg-saffron-100 text-navy-900">
                  <ContentIcon
                    name={category.icon as ContentIconName}
                    className="size-5"
                  />
                </span>
                <div className="mt-4 flex items-center justify-between gap-3">
                  <h3 className="font-serif text-xl font-semibold text-navy-950">
                    {category.title}
                  </h3>
                  <Badge variant="outline" className="shrink-0">
                    Empty
                  </Badge>
                </div>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  {category.description}
                </p>
              </Card>
            ))}

            <Card className="flex flex-col justify-between border-navy-900 bg-navy-950 p-6 text-white">
              <div>
                <p className="text-[0.65rem] font-bold tracking-[0.16em] text-saffron-400 uppercase">
                  Need a form?
                </p>
                <h3 className="mt-2 font-serif text-xl font-semibold">
                  Ask the school office
                </h3>
                <p className="mt-2 text-sm leading-6 text-white/60">
                  If a document is not listed, contact the office rather than
                  using an unofficial copy.
                </p>
              </div>
              <div className="mt-5">
                <Button asChild variant="gold" size="sm">
                  <Link href="/contact">Contact the school</Link>
                </Button>
              </div>
            </Card>
          </div>
        </Container>
      </section>

      <section className="bg-mist py-14 sm:py-20">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start lg:gap-16">
            <SectionHeading
              eyebrow="Publication Rules"
              title="How Files Are Checked."
              description="Downloads Are A Common Route For Malware And Outdated Information. These Rules Apply Before Any File Is Published."
            />
            <ul className="space-y-3">
              {[
                "Only file types needed by families are accepted: PDF, DOCX and XLSX.",
                "Executable files and archives are rejected at upload.",
                "The file name, size, category and publication date are recorded.",
                "A staff member confirms the document is current and approved.",
                "Withdrawn documents are hidden from the public site immediately.",
                "Files are served through controlled storage, not from a personal drive.",
              ].map((rule) => (
                <li
                  key={rule}
                  className="flex items-start gap-3 rounded-md border border-navy-100 bg-white px-4 py-3.5 text-sm leading-6 text-navy-900"
                >
                  <FileCheck2
                    aria-hidden="true"
                    className="mt-0.5 size-4 shrink-0 text-emerald-700"
                  />
                  {rule}
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      <PageCta
        eyebrow="Notices"
        title="Looking For A Circular?"
        description="Dated Circulars Are Published On The Notice Board First, With Downloads Attached Where Available."
        primary={{ label: "Read Notices", href: "/notices" }}
        secondary={{ label: "Contact The School", href: "/contact" }}
      />
    </>
  );
}
