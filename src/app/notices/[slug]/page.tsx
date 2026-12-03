import { ArrowLeft, ArrowRight, FileText, Pin } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";

import { ContentNotice } from "@/components/site/content-notice";
import { EmptyState } from "@/components/site/empty-state";
import { PageHero } from "@/components/site/page-hero";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { placeholderNotices } from "@/content/placeholders";

type NoticePageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return placeholderNotices.map((notice) => ({ slug: notice.slug }));
}

export async function generateMetadata({
  params,
}: NoticePageProps): Promise<Metadata> {
  const { slug } = await params;
  const notice = placeholderNotices.find((item) => item.slug === slug);

  if (!notice) {
    return { title: "Notice Not Found" };
  }

  return {
    title: notice.title,
    description: notice.summary,
    alternates: { canonical: `/notices/${notice.slug}` },
  };
}

export default function NoticeDetailPage({ params }: NoticePageProps) {
  return (
    <Suspense fallback={<DetailSkeleton label="Loading Notice" />}>
      <NoticeDetail params={params} />
    </Suspense>
  );
}

async function NoticeDetail({ params }: NoticePageProps) {
  const { slug } = await params;
  const notice = placeholderNotices.find((item) => item.slug === slug);

  if (!notice) {
    notFound();
  }

  const related = placeholderNotices
    .filter((item) => item.slug !== notice.slug)
    .slice(0, 2);

  return (
    <>
      <PageHero
        eyebrow={notice.label}
        title={notice.title}
        description={notice.summary}
        breadcrumbs={[
          { label: "Notices", href: "/notices" },
          { label: notice.title },
        ]}
        badge="Placeholder notice"
        aside={
          <div className="rounded-xl border border-white/15 bg-white/[0.06] p-6 text-white backdrop-blur-sm">
            <p className="text-[0.65rem] font-bold tracking-[0.16em] text-saffron-300 uppercase">
              Notice details
            </p>
            <dl className="mt-4 space-y-3 text-sm">
              <div className="border-b border-white/10 pb-3">
                <dt className="text-[0.68rem] font-semibold text-white/50">
                  Category
                </dt>
                <dd className="mt-0.5 font-medium text-white/90">
                  {notice.label}
                </dd>
              </div>
              <div className="border-b border-white/10 pb-3">
                <dt className="text-[0.68rem] font-semibold text-white/50">
                  Published
                </dt>
                <dd className="mt-0.5 font-medium text-white/90">
                  {notice.dateLabel}
                </dd>
              </div>
              <div>
                <dt className="text-[0.68rem] font-semibold text-white/50">
                  Status
                </dt>
                <dd className="mt-1">
                  <Badge
                    variant="outline"
                    className="border-white/20 bg-white/5 text-white/80"
                  >
                    {notice.pinned ? "Pinned placeholder" : "Placeholder"}
                  </Badge>
                </dd>
              </div>
            </dl>
          </div>
        }
      />

      <article className="bg-paper py-14 sm:py-20">
        <Container size="narrow">
          <div className="rounded-xl border border-navy-100 bg-white p-6 shadow-sm sm:p-9">
            <div className="flex flex-wrap items-center gap-2 border-b border-navy-100 pb-5">
              <Badge variant="gold">{notice.label}</Badge>
              {notice.pinned ? (
                <Badge variant="soft">
                  <Pin aria-hidden="true" className="size-3" />
                  Pinned
                </Badge>
              ) : null}
              <span className="text-xs text-slate-600">{notice.dateLabel}</span>
            </div>

            <div className="mt-6 space-y-5 text-[0.95rem] leading-7 text-slate-700">
              {notice.body.map((paragraph) => (
                <p key={paragraph.slice(0, 48)}>{paragraph}</p>
              ))}
            </div>

            <ContentNotice title="This Is Not An Official Notice:" className="mt-7">
              The text above is placeholder copy used to preview the layout. Wait
              for a dated notice issued by the school before acting on any
              admission, examination or event information.
            </ContentNotice>

            <div className="mt-7 rounded-lg border border-navy-100 bg-paper p-5">
              <h2 className="flex items-center gap-2 text-sm font-bold text-navy-950">
                <FileText aria-hidden="true" className="size-4 text-saffron-800" />
                Attachments
              </h2>
              <p className="mt-1.5 text-sm leading-6 text-slate-600">
                No files are attached to this placeholder notice. Verified PDFs
                and forms will appear here and in the downloads area.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Button asChild variant="outline">
                <Link href="/notices">
                  <ArrowLeft aria-hidden="true" />
                  All notices
                </Link>
              </Button>
              <Button asChild variant="ghost">
                <Link href="/contact">Ask the school office</Link>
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
                More notices
              </p>
              <h2 className="mt-2 font-serif text-3xl font-semibold text-navy-950">
                Related updates
              </h2>
            </div>
            <Button asChild variant="outline">
              <Link href="/notices">
                View all
                <ArrowRight aria-hidden="true" />
              </Link>
            </Button>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {related.map((item) => (
              <Link
                key={item.slug}
                href={`/notices/${item.slug}`}
                className="group rounded-xl border border-navy-100 bg-paper p-5 outline-none transition hover:-translate-y-0.5 hover:border-navy-200 hover:shadow-card focus-visible:ring-2 focus-visible:ring-saffron-500 focus-visible:ring-offset-2"
              >
                <div className="flex flex-wrap items-center gap-2">
                  <Badge variant="soft" className="text-[0.58rem]">
                    {item.label}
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

          <div className="mt-8">
            <EmptyState
              icon={<FileText aria-hidden="true" className="size-5" />}
              title="No Archived Notices Yet"
              description="Older Notices Will Be Collected Here After The School Publishes More Circulars. The Archive Is Currently Empty."
            />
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
