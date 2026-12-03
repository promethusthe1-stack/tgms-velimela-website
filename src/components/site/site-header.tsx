import { Clock3, Phone } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { Crest } from "@/components/brand/crest";
import { AccessibilityControls } from "@/components/site/accessibility-controls";
import {
  LanguageProvider,
  LanguageToggle,
  TopBarLabels,
} from "@/components/site/language-context";
import { MobileNav } from "@/components/site/mobile-nav";
import { PrimaryNav } from "@/components/site/primary-nav";
import { Container } from "@/components/ui/container";
import { siteConfig } from "@/config/site";

const OFFICIALS = [
  {
    name: "Sri A. Revanth Reddy",
    designation: "Hon'ble Chief Minister, Telangana",
    image: "/images/official-revanth-reddy.png",
  },
  {
    name: "Dr. Yogita Rana, IAS",
    designation: "Secretary to Government, Education Department",
    image: "/images/official-yogita-rana.png",
  },
  {
    name: "Dr. E. Naveen Nicolas, IAS",
    designation: "Director of School Education, Model Schools",
    image: "/images/official-naveen-nicolas.gif",
  },
  {
    name: "S. Srinivasa Chary",
    designation: "Additional Director, TG Model Schools",
    image: "/images/official-srinivasa-chary.png",
  },
];

export function SiteHeader() {
  return (
    <LanguageProvider>
      <header>
        <div className="border-b border-slate-200 bg-[#f3f5f8] text-slate-600">
          <Container className="flex min-w-0 flex-wrap items-center justify-between gap-x-4 gap-y-1.5 py-1.5">
            <p className="text-[0.7rem] leading-5">
              <TopBarLabels
                state={siteConfig.government.state}
                department={siteConfig.government.department}
              />
            </p>
            <div className="flex flex-wrap items-center justify-end gap-2">
              <Link
                href="/admin"
                className="rounded border border-slate-300 bg-white px-2 py-0.5 text-[0.65rem] font-bold text-navy-900 transition hover:bg-navy-50 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-saffron-500"
              >
                Admin Login
              </Link>
              <LanguageToggle />
              <AccessibilityControls />
            </div>
          </Container>
        </div>

        <div className="border-b border-slate-200 bg-white">
          <Container className="flex min-w-0 flex-wrap items-center gap-4 py-4 xl:gap-4">
            <div className="flex w-full items-center gap-3 xl:w-[24rem] xl:shrink-0">
              <div className="flex shrink-0 items-center gap-2">
                <Image
                  src="/images/telangana-emblem.svg"
                  alt="Emblem of Telangana"
                  width={64}
                  height={64}
                  className="size-12 sm:size-14"
                />
                <Crest className="size-12 sm:size-14" />
              </div>

              <div className="min-w-0 flex-1">
                <p className="text-[0.78rem] font-bold leading-4 text-green-800">
                  Government of Telangana
                </p>
                <p className="text-[0.78rem] font-medium leading-4 text-green-800">
                  School Education Department
                </p>
                <p className="mt-0.5 text-[0.78rem] font-medium leading-4 text-navy-950">
                  Telangana Model School &amp; Junior College
                </p>
                <p className="font-serif text-2xl font-bold leading-7 text-navy-950">
                  Velimela (Vill)
                </p>
                <p className="font-serif text-lg font-semibold leading-6 text-navy-950">
                  Ramachandrapuram (Mdl)
                </p>
                <p className="text-[0.78rem] font-medium text-navy-900">
                  Sangareddy District · Telangana-502300
                </p>
                <p className="mt-1 flex flex-wrap gap-x-3 text-[0.7rem] font-semibold text-navy-900">
                  <span>
                    UDISE+ Code:{" "}
                    <span className="font-bold">36162600108</span>
                  </span>
                  <span>
                    College Code: <span className="font-bold">49032</span>
                  </span>
                </p>
              </div>
            </div>

            <div className="hidden h-20 w-px bg-slate-200 xl:block" aria-hidden="true" />

            <Image
              src="/images/telangana-rising-logo.png"
              alt="Telangana Rising — Cure, Pure, Rare"
              width={80}
              height={158}
              className="mx-auto w-16 shrink-0 xl:mx-0 xl:w-20"
            />

            <div className="hidden h-20 w-px bg-slate-200 xl:block" aria-hidden="true" />

            <ul className="grid grid-cols-2 gap-x-3 gap-y-4 sm:flex sm:w-auto sm:items-start sm:justify-end sm:gap-2">
              {OFFICIALS.map((official) => (
                <li
                  key={official.name}
                  className="flex w-28 shrink-0 flex-col items-center text-center"
                >
                  {official.image ? (
                    <span className="relative size-14 shrink-0 overflow-hidden rounded-full border-2 border-saffron-500 bg-navy-50">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={official.image}
                        alt={official.name}
                        className="size-full bg-white object-cover object-top"
                      />
                    </span>
                  ) : (
                    <span className="flex size-14 shrink-0 items-center justify-center rounded-full border-2 border-saffron-500 bg-navy-900 font-serif text-sm font-bold text-saffron-300">
                      {official.name
                        .replace(/^(Sri|Dr\.)\s+/i, "")
                        .split(/\s+/)
                        .slice(0, 2)
                        .map((part) => part[0])
                        .join("")}
                    </span>
                  )}
                  <p className="mt-2 text-[0.7rem] font-bold leading-4 text-navy-950">
                    {official.name}
                  </p>
                  <p className="mt-0.5 text-[0.6rem] leading-[0.85rem] text-slate-600">
                    {official.designation}
                  </p>
                </li>
              ))}
            </ul>
          </Container>
        </div>

        <div className="sticky top-0 z-40 border-t-2 border-saffron-500 bg-navy-950 shadow-sm">
          <Container className="flex items-center justify-between gap-4">
            <PrimaryNav />

            <div className="flex h-12 items-center gap-3 lg:hidden">
              <span className="font-serif text-sm font-semibold text-white">
                {siteConfig.shortName}
              </span>
            </div>

            <div className="hidden items-center gap-4 text-xs text-white/80 lg:flex">
              <span className="flex items-center gap-1.5">
                <Clock3
                  aria-hidden="true"
                  className="size-3.5 text-saffron-400"
                />
                <span>{siteConfig.contact.officeHours}</span>
              </span>
              <span className="h-3.5 w-px bg-white/20" aria-hidden="true" />
              <a
                href={`tel:${siteConfig.contact.phone}`}
                className="flex items-center gap-1.5 font-medium text-white underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-saffron-500"
              >
                <Phone
                  aria-hidden="true"
                  className="size-3.5 text-saffron-400"
                />
                <span>{siteConfig.contact.phone}</span>
              </a>
            </div>

            <MobileNav />
          </Container>
        </div>
      </header>
    </LanguageProvider>
  );
}
