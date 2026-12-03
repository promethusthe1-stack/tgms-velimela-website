import { ArrowLeft, FileText, ShieldCheck } from "lucide-react";
import Link from "next/link";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { siteConfig } from "@/config/site";

type LegalPlaceholderProps = {
  title: string;
  description: string;
};

export function LegalPlaceholder({
  title,
  description,
}: LegalPlaceholderProps) {
  return (
    <section className="bg-paper py-14 sm:py-20">
      <Container size="narrow">
        <Badge variant="gold">Content pending legal review</Badge>
        <h1 className="mt-4 font-serif text-4xl font-semibold tracking-[-0.025em] text-navy-950 sm:text-5xl">
          {title}
        </h1>
        <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-600">
          {description}
        </p>

        <div className="mt-9 rounded-xl border border-navy-100 bg-white p-6 shadow-sm sm:p-8">
          <div className="flex items-start gap-4">
            <span className="flex size-11 shrink-0 items-center justify-center rounded-lg bg-saffron-100 text-saffron-800">
              <FileText aria-hidden="true" className="size-5" />
            </span>
            <div>
              <h2 className="font-serif text-2xl font-semibold text-navy-950">
                Policy copy to be supplied
              </h2>
              <p className="mt-2 text-sm leading-7 text-slate-600">
                This route is in place so the website has no broken links. The
                final policy must be prepared or approved by the school and, where
                necessary, reviewed by a legal adviser. It should describe data
                collection, retention, access, correction, deletion and contact
                procedures.
              </p>
            </div>
          </div>

          <div className="mt-6 rounded-lg border border-saffron-200 bg-saffron-50 p-5">
            <p className="flex items-start gap-3 text-sm leading-6 text-saffron-900">
              <ShieldCheck
                aria-hidden="true"
                className="mt-0.5 size-4 shrink-0"
              />
              This placeholder is not a legal policy and must not be published as
              final terms. Contact{" "}
              <span className="font-semibold">
                {siteConfig.contact.email}
              </span>{" "}
              with any questions.
            </p>
          </div>
        </div>

        <div className="mt-8">
          <Button asChild variant="outline">
            <Link href="/">
              <ArrowLeft aria-hidden="true" />
              Back to homepage
            </Link>
          </Button>
        </div>
      </Container>
    </section>
  );
}
