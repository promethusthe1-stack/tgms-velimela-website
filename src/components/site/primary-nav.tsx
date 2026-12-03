"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { primaryNavigation } from "@/config/navigation";
import { useLanguage } from "@/components/site/language-context";
import { cn } from "@/lib/utils";

function isActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function PrimaryNav() {
  const pathname = usePathname();
  const { t } = useLanguage();

  return (
    <nav className="hidden lg:block" aria-label="Primary navigation">
      <ul className="flex items-stretch">
        {primaryNavigation.map((item) => {
          const active = isActive(pathname, item.href);
          return (
            <li key={item.label}>
              <Link
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "relative flex h-12 items-center border-b-[3px] border-transparent px-3.5 text-[0.82rem] font-semibold text-white/90 transition hover:bg-white/[0.06] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-saffron-400 xl:px-4",
                  active &&
                    "border-saffron-500 bg-white/[0.06] text-saffron-400",
                )}
              >
                {t(item.label)}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
