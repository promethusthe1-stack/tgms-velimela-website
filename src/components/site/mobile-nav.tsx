"use client";

import * as Dialog from "@radix-ui/react-dialog";
import { ChevronRight, Menu, X } from "lucide-react";
import Link from "next/link";

import { primaryNavigation } from "@/config/navigation";
import { siteConfig } from "@/config/site";
import { Crest } from "@/components/brand/crest";
import { useLanguage } from "@/components/site/language-context";
import { Button } from "@/components/ui/button";

export function MobileNav() {
  const { t } = useLanguage();
  return (
    <Dialog.Root>
      <Dialog.Trigger asChild>
        <button
          type="button"
          aria-label={t("Open navigation menu")}
          className="inline-flex size-10 items-center justify-center rounded-md border border-white/20 text-white transition hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-saffron-400 lg:hidden"
        >
          <Menu aria-hidden="true" className="size-5" />
        </button>
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-navy-950/55 backdrop-blur-[2px] data-[state=closed]:animate-[fade-out_150ms_ease-in] data-[state=open]:animate-[fade-in_180ms_ease-out]" />
        <Dialog.Content className="fixed inset-y-0 right-0 z-50 flex w-[min(88vw,380px)] flex-col overflow-y-auto bg-white text-navy-950 shadow-2xl outline-none data-[state=closed]:animate-[slide-out_180ms_ease-in] data-[state=open]:animate-[slide-in_240ms_ease-out]">
          <div className="flex items-center justify-between border-b border-navy-100 px-5 py-4">
            <div className="flex items-center gap-3">
              <Crest className="size-10" />
              <div>
                <p className="text-[0.64rem] font-bold tracking-[0.12em] text-saffron-800 uppercase">
                  {siteConfig.government.state}
                </p>
                <Dialog.Title className="font-serif text-lg font-semibold text-navy-950">
                  {t("Menu")}
                </Dialog.Title>
              </div>
            </div>
            <Dialog.Close asChild>
              <button
                type="button"
                aria-label={t("Close navigation menu")}
                className="inline-flex size-9 items-center justify-center rounded-md border border-navy-100 text-navy-700 transition hover:bg-navy-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-saffron-500"
              >
                <X aria-hidden="true" className="size-5" />
              </button>
            </Dialog.Close>
          </div>

          <Dialog.Description className="sr-only">
            Main website navigation for {siteConfig.name}.
          </Dialog.Description>

          <nav className="flex-1 px-3 py-4" aria-label="Mobile navigation">
            <ul className="space-y-1">
              {primaryNavigation.map((item) => (
                <li key={item.label}>
                  <Dialog.Close asChild>
                    <Link
                      href={item.href}
                      className="flex items-center justify-between rounded-md px-4 py-3 text-[0.95rem] font-semibold text-navy-900 transition hover:bg-navy-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-saffron-500"
                    >
                      {t(item.label)}
                      <ChevronRight
                        aria-hidden="true"
                        className="size-4 text-slate-400"
                      />
                    </Link>
                  </Dialog.Close>
                </li>
              ))}
            </ul>
          </nav>

          <div className="border-t border-navy-100 bg-slate-50 p-5">
            <p className="text-xs leading-5 text-slate-600">
              {siteConfig.contact.phone}
              <br />
              {siteConfig.contact.email}
            </p>
            <Dialog.Close asChild>
              <Button asChild variant="primary" className="mt-4 w-full">
                <Link href="/contact">Contact the school</Link>
              </Button>
            </Dialog.Close>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
