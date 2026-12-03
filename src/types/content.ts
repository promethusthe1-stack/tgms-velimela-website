export type ContentStatus = "draft" | "published" | "archived";

export type SeoFields = {
  title?: string;
  description?: string;
  ogImage?: string;
  canonicalPath?: string;
  noIndex?: boolean;
};

export type ContentMeta = {
  status: ContentStatus;
  publishedAt?: string;
  createdAt: string;
  updatedAt: string;
  createdBy?: string;
  updatedBy?: string;
};

export type PageSection =
  | {
      id: string;
      type: "richText";
      heading?: string;
      body: string;
    }
  | {
      id: string;
      type: "cards";
      heading?: string;
      body?: string;
      items: Array<{
        title: string;
        description: string;
        image?: string;
        href?: string;
      }>;
    }
  | {
      id: string;
      type: "stats";
      heading?: string;
      items: Array<{
        label: string;
        value: string;
        note?: string;
      }>;
    };

export type PageContent = {
  slug: string;
  title: string;
  eyebrow?: string;
  summary: string;
  heroImage?: string;
  sections: PageSection[];
  seo: SeoFields;
  meta: ContentMeta;
};

export type AnnouncementType =
  | "general"
  | "admissions"
  | "examination"
  | "holiday"
  | "event"
  | "urgent";

export type Announcement = {
  id: string;
  title: string;
  slug: string;
  type: AnnouncementType;
  summary: string;
  body: string;
  pinned: boolean;
  publishedAt?: string;
  expiresAt?: string;
  attachmentIds?: string[];
  seo: SeoFields;
  meta: ContentMeta;
};

export type SchoolEvent = {
  id: string;
  title: string;
  slug: string;
  summary: string;
  startsAt: string;
  endsAt?: string;
  venue?: string;
  coverImage?: string;
  seo: SeoFields;
  meta: ContentMeta;
};

export type FacultyMember = {
  id: string;
  name: string;
  designation: string;
  subject?: string;
  qualifications?: string;
  biography?: string;
  photo?: string;
  staffType: "teaching" | "non-teaching";
  displayOrder: number;
  meta: ContentMeta;
};

export type GalleryAlbum = {
  id: string;
  title: string;
  slug: string;
  description?: string;
  coverImage?: string;
  imageCount?: number;
  displayOrder: number;
  meta: ContentMeta;
};

export type GalleryImage = {
  id: string;
  albumId: string;
  title?: string;
  altText: string;
  imageUrl: string;
  publicId?: string;
  caption?: string;
  displayOrder: number;
  meta: ContentMeta;
};

export type DocumentCategory =
  | "admissions"
  | "examination"
  | "circular"
  | "curriculum"
  | "form"
  | "other";

export type DownloadableDocument = {
  id: string;
  title: string;
  category: DocumentCategory;
  fileUrl: string;
  publicId?: string;
  fileType: "pdf" | "docx" | "xlsx" | "image";
  fileSizeBytes: number;
  meta: ContentMeta;
};

export type AdmissionEnquiry = {
  id: string;
  studentFullName: string;
  dateOfBirth?: string;
  gender?: "female" | "male" | "other" | "prefer-not-to-say";
  classSeekingAdmission: string;
  category?: string;
  parentGuardianName: string;
  motherName?: string;
  parentMobile: string;
  email?: string;
  previousSchool?: string;
  address?: string;
  consent: boolean;
  status: "new" | "contacted" | "closed" | "spam";
  assignedTo?: string;
  adminNotes?: string;
  createdAt: string;
  updatedAt: string;
};

export type ContactEnquiry = {
  id: string;
  name: string;
  phone: string;
  message: string;
  consent: boolean;
  status: "new" | "contacted" | "closed" | "spam";
  assignedTo?: string;
  adminNotes?: string;
  createdAt: string;
  updatedAt: string;
};

export type HomeBanner = {
  id: string;
  eyebrow?: string;
  heading: string;
  body?: string;
  image?: string;
  primaryCta?: { label: string; href: string };
  secondaryCta?: { label: string; href: string };
  displayOrder: number;
  enabled: boolean;
  meta: ContentMeta;
};

export type SiteRole =
  | "super_admin"
  | "school_admin"
  | "admissions_staff"
  | "content_editor";

export type AdminUser = {
  id: string;
  name: string;
  email: string;
  role: SiteRole;
  active: boolean;
  lastLoginAt?: string;
  createdAt: string;
  updatedAt: string;
};

export type SiteSettings = {
  schoolName: string;
  shortName: string;
  address: string;
  phone: string;
  email: string;
  whatsapp?: string;
  officeHours: string;
  udiseCode?: string;
  collegeCode?: string;
  mapUrl?: string;
  socialLinks?: Array<{ label: string; href: string }>;
  seo: SeoFields;
};
