import { ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";

import { ContentNotice } from "@/components/site/content-notice";
import { PageCta } from "@/components/site/page-cta";
import { PageHero } from "@/components/site/page-hero";
import { Container } from "@/components/ui/container";
import { ContentIcon } from "@/components/ui/content-icon";
import { SectionHeading } from "@/components/ui/section-heading";
import { placeholderAlbums } from "@/content/placeholders";
import { getGalleryPhotos } from "@/lib/cms-store";

export const metadata: Metadata = {
  title: "Gallery",
  description: "Photo Gallery For Telangana Model School & Junior College, Velimela. Approved Campus, Classroom And Event Photographs Published By The School.",
  alternates: { canonical: "/gallery" },
};

export default async function GalleryPage() {
  const photos = await getGalleryPhotos();
  return (
    <>
      <PageHero
        eyebrow="Life At School"
        title="Moments From Our Campus."
        description="Approved Photographs Of Learning, Sport, Culture And Campus Life Will Be Collected Into Albums Here. No Photographs Have Been Supplied Yet."
        breadcrumbs={[{ label: "Gallery" }]}
        badge="School photo albums"
        aside={
          <div className="rounded-xl border border-white/15 bg-white/[0.06] p-6 text-white backdrop-blur-sm">
            <p className="text-[0.65rem] font-bold tracking-[0.16em] text-saffron-300 uppercase">
              Album plan
            </p>
            <p className="mt-2 font-serif text-3xl font-semibold">
              {placeholderAlbums.length} albums
            </p>
            <p className="mt-2 text-sm leading-6 text-white/60">
              Every album is a proposed structure. Photographs require school
              approval, descriptive alt text and consent where students are
              identifiable.
            </p>
          </div>
        }
      />

      <section className="bg-paper py-14 sm:py-20">
        <Container>
          <SectionHeading
            eyebrow="Albums"
            title="Browse By Theme."
            description="Open An Album To Browse The School's Photographs, Uploaded And Managed By The School Office."
          />

          <ContentNotice title="Image Policy:" className="mt-6">
            Only school-owned photographs with appropriate consent are
            published. Albums are updated by the school office.
          </ContentNotice>
          <div className="mt-9 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {placeholderAlbums.map((album) => {
              const albumPhotos = photos.filter(
                (photo) => photo.albumSlug === album.slug,
              );
              const cover = albumPhotos[0];
              return (
                <article key={album.slug}>
                <Link
                  href={`/gallery/${album.slug}`}
                  className="group block overflow-hidden rounded-xl border border-navy-100 bg-white outline-none transition hover:-translate-y-1 hover:border-navy-200 hover:shadow-card focus-visible:ring-2 focus-visible:ring-saffron-500 focus-visible:ring-offset-2"
                >
                  <div className="relative">
                    {cover ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={cover.imageUrl}
                        alt={cover.altText}
                        className="aspect-[16/10] w-full object-cover transition duration-500 group-hover:scale-[1.03]"
                      />
                    ) : (
                      <div className="flex aspect-[16/10] items-center justify-center bg-navy-50 text-navy-300">
                        <ContentIcon name="gallery" className="size-14" />
                      </div>
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-navy-950/75 via-navy-950/5 to-transparent" />
                    <span className="absolute right-3 bottom-3 rounded-full border border-white/20 bg-navy-950/50 px-2.5 py-1 text-[0.62rem] font-semibold text-white/85 uppercase backdrop-blur-sm">
                      {albumPhotos.length > 0
                        ? `${albumPhotos.length} photo${albumPhotos.length === 1 ? "" : "s"}`
                        : "Coming soon"}
                    </span>
                  </div>
                  <div className="p-5">
                    <div className="flex items-center justify-between gap-3">
                      <h2 className="font-serif text-xl font-semibold text-navy-950 group-hover:underline group-hover:decoration-saffron-500 group-hover:underline-offset-4">
                        {album.title}
                      </h2>
                      <ArrowRight
                        aria-hidden="true"
                        className="size-4 shrink-0 text-slate-500 transition group-hover:translate-x-0.5 group-hover:text-navy-900"
                      />
                    </div>
                    <p className="mt-1.5 text-sm leading-6 text-slate-600">
                      {album.description}
                    </p>
                    <p className="mt-3 text-[0.65rem] font-bold tracking-[0.1em] text-slate-600 uppercase">
                      {albumPhotos.length > 0
                        ? `${albumPhotos.length} photo${albumPhotos.length === 1 ? "" : "s"} published`
                        : `${album.expectedImages} planned image slots`}
                    </p>
                  </div>
                </Link>
                </article>
              );
            })}
          </div>
        </Container>
      </section>

      <section className="border-y border-navy-100 bg-white py-14 sm:py-20">
        <Container>
          <SectionHeading
            eyebrow="Image Policy"
            title="Approved Photographs Only."
            description="Only School-Owned Photographs With Appropriate Consent Are Published. Albums Are Updated By The School Office."
            align="center"
          />
        </Container>
      </section>

      <PageCta
        eyebrow="Share A Moment"
        title="Have Approved Photographs For The School?"
        description="Send Original Images And Written Permission To The School Office. Photographs Cannot Be Published Without The School's Consent."
        primary={{ label: "Contact The School", href: "/contact" }}
        secondary={{ label: "See Events", href: "/events" }}
      />
    </>
  );
}
