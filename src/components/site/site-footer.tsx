import { ArrowUp, ExternalLink, Mail, MapPin, Phone } from "lucide-react";
import Link from "next/link";

import { Crest } from "@/components/brand/crest";
import { Container } from "@/components/ui/container";
import { footerLinks } from "@/config/navigation";
import { siteConfig } from "@/config/site";

export function SiteFooter() {
  return (
    <footer id="site-footer" className="bg-navy-950 text-white">
      <div className="h-1 w-full bg-saffron-500" />
      <Container className="py-12 lg:py-16">
        <div className="grid gap-10 lg:grid-cols-[1.35fr_0.8fr_0.8fr] lg:gap-16">
          <div>
            <div className="flex items-start gap-4">
              <Crest className="size-16 shrink-0" />
              <div>
                <p className="font-serif text-xl font-semibold text-white">
                  {siteConfig.name}
                </p>
                <p className="mt-1 max-w-md text-sm leading-6 text-white/65">
                  Run by the Government of Telangana, School Education
                  Department.
                </p>
              </div>
            </div>

            <address className="mt-6 grid gap-3 text-sm not-italic text-white/75">
              <p className="flex items-start gap-3">
                <MapPin
                  aria-hidden="true"
                  className="mt-0.5 size-4 shrink-0 text-saffron-400"
                />
                <span>{siteConfig.contact.address}</span>
              </p>
              <p className="flex items-start gap-3">
                <ExternalLink
                  aria-hidden="true"
                  className="mt-0.5 size-4 shrink-0 text-saffron-400"
                />
                <a
                  href={siteConfig.links.maps}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline-offset-4 hover:text-white hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-saffron-400"
                >
                  View on Google Maps
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </p>
              <p className="flex items-start gap-3">
                <Phone
                  aria-hidden="true"
                  className="mt-0.5 size-4 shrink-0 text-saffron-400"
                />
                <a
                  href={`tel:${siteConfig.contact.phone}`}
                  className="underline-offset-4 hover:text-white hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-saffron-400"
                >
                  {siteConfig.contact.phone}
                </a>
              </p>
              <p className="flex items-start gap-3">
                <Mail
                  aria-hidden="true"
                  className="mt-0.5 size-4 shrink-0 text-saffron-400"
                />
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="break-all underline-offset-4 hover:text-white hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-saffron-400"
                >
                  {siteConfig.contact.email}
                </a>
              </p>
            </address>
          </div>

          <div>
            <h2 className="text-xs font-bold tracking-[0.14em] text-saffron-400 uppercase">
              Explore
            </h2>
            <ul className="mt-5 space-y-3.5 text-sm">
              {footerLinks.school.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-white/75 underline-offset-4 transition hover:text-white hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-saffron-400"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-xs font-bold tracking-[0.14em] text-saffron-400 uppercase">
              Government links
            </h2>
            <ul className="mt-5 space-y-3.5 text-sm">
              <li>
                <a
                  href={siteConfig.links.telangana}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="inline-flex items-center gap-1.5 text-white/75 underline-offset-4 transition hover:text-white hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-saffron-400"
                >
                  Telangana State Portal
                  <ExternalLink aria-hidden="true" className="size-3" />
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.links.schoolEducation}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="inline-flex items-center gap-1.5 text-white/75 underline-offset-4 transition hover:text-white hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-saffron-400"
                >
                  School Education Telangana
                  <ExternalLink aria-hidden="true" className="size-3" />
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.links.india}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="inline-flex items-center gap-1.5 text-white/75 underline-offset-4 transition hover:text-white hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-saffron-400"
                >
                  India.gov.in
                  <ExternalLink aria-hidden="true" className="size-3" />
                </a>
              </li>
            </ul>

            <div className="mt-6 border-t border-white/10 pt-5 text-xs leading-5 text-white/50">
              {siteConfig.codes.udise}
              <br />
              {siteConfig.codes.collegeCode}
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-white/10 pt-6 text-xs text-white/55 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {siteConfig.name}. Content owned by the school.
          </p>
          <ul className="flex flex-wrap items-center gap-x-5 gap-y-2">
            {footerLinks.support.map((link) => (
              <li key={link.label}>
                <Link
                  href={link.href}
                  className="underline-offset-4 transition hover:text-white hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-saffron-400"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </Container>

      <a
        href="#top"
        aria-label="Back to top"
        className="fixed right-5 bottom-5 z-30 inline-flex size-10 items-center justify-center rounded-full border border-white/20 bg-navy-900 text-white shadow-lg transition hover:bg-navy-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-saffron-400"
      >
        <ArrowUp aria-hidden="true" className="size-4" />
      </a>
    </footer>
  );
}
