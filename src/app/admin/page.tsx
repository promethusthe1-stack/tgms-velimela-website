import type { Metadata } from "next";
import { Suspense } from "react";

import { isAdminAuthenticated } from "@/app/admin/actions";
import {
  AdminDashboard,
  AdminLoginCard,
} from "@/components/admin/admin-dashboard";
import { PageHero } from "@/components/site/page-hero";
import { Container } from "@/components/ui/container";
import { placeholderAlbums } from "@/content/placeholders";
import { siteConfig } from "@/config/site";
import {
  getAlbumVideos,
  getGalleryPhotos,
  getNotices,
  getPrincipalOverride,
  getStaffMembers,
} from "@/lib/cms-store";

export const metadata: Metadata = {
  title: "School Admin Dashboard",
  description: "School Administration Dashboard For Managing Faculty & Staff Profiles And Gallery Photographs.",
  robots: { index: false, follow: false },
};

export default function AdminPage() {
  return (
    <>
      <PageHero
        eyebrow="School Administration"
        title="Manage Staff And Gallery."
        description="Add Or Remove Teaching And Non-Teaching Staff Profiles And Upload Approved Photographs Into The School Gallery Albums."
        breadcrumbs={[{ label: "Admin" }]}
        badge="Protected admin portal"
      />

      <section className="bg-paper py-14 sm:py-20">
        <Container>
          <Suspense
            fallback={
              <div
                role="status"
                aria-live="polite"
                className="h-64 animate-pulse rounded-xl border border-navy-100 bg-white p-8"
              >
                <span className="sr-only">Loading admin portal…</span>
              </div>
            }
          >
            <AdminPortalContent />
          </Suspense>
        </Container>
      </section>
    </>
  );
}

async function AdminPortalContent() {
  const authenticated = await isAdminAuthenticated();

  if (!authenticated) {
    return <AdminLoginCard />;
  }

  const [staff, gallery, notices, videos, principalOverride] = await Promise.all([
    getStaffMembers(),
    getGalleryPhotos(),
    getNotices(),
    getAlbumVideos(),
    getPrincipalOverride(),
  ]);

  return (
    <AdminDashboard
      staff={staff}
      gallery={gallery}
      albums={placeholderAlbums}
      notices={notices}
      videos={videos}
      principal={{
        name: principalOverride?.name ?? siteConfig.principal.name,
        qualification:
          principalOverride?.qualification ?? siteConfig.principal.qualification,
        photoUrl: principalOverride?.photoUrl ?? null,
      }}
    />
  );
}
