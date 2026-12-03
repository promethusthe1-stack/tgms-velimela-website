import { ArrowLeft, Images } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";

import { ContentNotice } from "@/components/site/content-notice";
import { PageHero } from "@/components/site/page-hero";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { placeholderAlbums } from "@/content/placeholders";
import { extractYouTubeId, getAlbumVideos, getGalleryPhotos } from "@/lib/cms-store";

type AlbumPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return placeholderAlbums.map((album) => ({ slug: album.slug }));
}

export async function generateMetadata({
  params,
}: AlbumPageProps): Promise<Metadata> {
  const { slug } = await params;
  const album = placeholderAlbums.find((item) => item.slug === slug);

  if (!album) {
    return { title: "Album Not Found" };
  }

  return {
    title: album.title,
    description: album.description,
    alternates: { canonical: `/gallery/${album.slug}` },
  };
}

export default function AlbumPage({ params }: AlbumPageProps) {
  return (
    <Suspense fallback={<AlbumSkeleton label="Loading Album" />}>
      <AlbumDetail params={params} />
    </Suspense>
  );
}

async function AlbumDetail({ params }: AlbumPageProps) {
  const { slug } = await params;
  const album = placeholderAlbums.find((item) => item.slug === slug);

  if (!album) {
    notFound();
  }

  const albumPhotos = (await getGalleryPhotos()).filter(
    (photo) => photo.albumSlug === slug,
  );
  const albumVideo = (await getAlbumVideos()).find((v) => v.albumSlug === slug);
  const videoId = albumVideo ? extractYouTubeId(albumVideo.youtubeUrl) : null;

  return (
    <>
      <PageHero
        eyebrow="Gallery Album"
        title={album.title}
        description={album.description}
        breadcrumbs={[
          { label: "Gallery", href: "/gallery" },
          { label: album.title },
        ]}
        badge={
          albumPhotos.length > 0
            ? `${albumPhotos.length} photo${albumPhotos.length === 1 ? "" : "s"} published`
            : "Photographs coming soon"
        }
        aside={
          <div className="rounded-xl border border-white/15 bg-white/[0.06] p-6 text-white backdrop-blur-sm">
            <p className="text-[0.65rem] font-bold tracking-[0.16em] text-saffron-300 uppercase">
              Album status
            </p>
            <p className="mt-2 font-serif text-2xl font-semibold">
              {albumPhotos.length > 0
                ? `${albumPhotos.length} photograph${albumPhotos.length === 1 ? "" : "s"} published`
                : "Awaiting approved photographs"}
            </p>
            <p className="mt-2 text-sm leading-6 text-white/60">
              {album.description} Only photographs approved by the school are
              published here.
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              <Badge
                variant="outline"
                className="border-white/20 bg-white/5 text-white/80"
              >
                Consent required
              </Badge>
              <Badge
                variant="outline"
                className="border-white/20 bg-white/5 text-white/80"
              >
                Alt text required
              </Badge>
            </div>
          </div>
        }
      />

      <section className="bg-paper py-14 sm:py-20">
        <Container>
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-[0.65rem] font-bold tracking-[0.16em] text-saffron-800 uppercase">
                Photo layout
              </p>
              <h2 className="mt-2 font-serif text-3xl font-semibold text-navy-950">
                Album preview
              </h2>
            </div>
            <Button asChild variant="outline">
              <Link href="/gallery">
                <ArrowLeft aria-hidden="true" />
                All albums
              </Link>
            </Button>
          </div>

          <ContentNotice title="Album Policy:" className="mt-6">
            Only photographs approved by the school are published here. Images
            appear in this album as soon as the school uploads them.
          </ContentNotice>

          {videoId ? (
            <div className="mt-8 overflow-hidden rounded-xl border border-navy-100 bg-white">
              <div className="aspect-video w-full">
                <iframe
                  src={`https://www.youtube.com/embed/${videoId}`}
                  title={albumVideo?.caption ?? `${album.title} video`}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="strict-origin-when-cross-origin"
                  className="size-full"
                />
              </div>
              <p className="px-4 py-3 text-sm font-semibold text-navy-950">
                {albumVideo?.caption}
              </p>
            </div>
          ) : null}

          {albumPhotos.length > 0 ? (
            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {albumPhotos.map((photo) => (
                <figure
                  key={photo.id}
                  className="group overflow-hidden rounded-lg border border-navy-100 bg-white"
                >
                  <div className="relative aspect-[4/3] bg-navy-50">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={photo.imageUrl}
                      alt={photo.altText}
                      className="size-full object-cover transition duration-500 group-hover:scale-[1.03]"
                    />
                  </div>
                  <figcaption className="p-4">
                    <p className="font-serif text-sm font-semibold text-navy-950">
                      {photo.title}
                    </p>
                    {photo.dateLabel ? (
                      <p className="mt-0.5 text-[0.68rem] text-slate-500">
                        {photo.dateLabel}
                      </p>
                    ) : null}
                  </figcaption>
                </figure>
              ))}
            </div>
          ) : null}

          {albumPhotos.length === 0 && !videoId ? (
            <p className="mt-8 rounded-lg border border-dashed border-navy-200 bg-white p-8 text-center text-sm leading-6 text-slate-600">
              No photographs have been published in this album yet. Photos will
              appear here as soon as the school uploads them.
            </p>
          ) : null}

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Button asChild variant="primary">
              <Link href="/contact">
                <Images aria-hidden="true" />
                Offer approved photographs
              </Link>
            </Button>
            <Button asChild variant="outline">
              <Link href="/gallery">Browse other albums</Link>
            </Button>
          </div>
        </Container>
      </section>
    </>
  );
}

function AlbumSkeleton({ label }: { label: string }) {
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
        <Container>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 6 }, (_, index) => (
              <div
                key={index}
                className="aspect-[4/3] animate-pulse rounded-lg bg-navy-100"
              />
            ))}
          </div>
        </Container>
      </section>
    </div>
  );
}
