import type { Metadata } from "next";

import { LegalPlaceholder } from "@/components/site/legal-placeholder";

export const metadata: Metadata = {
  title: "Terms And Conditions",
  description: "Terms And Conditions Placeholder For The Proposed School Website. Final Policy Content Is Pending Client Approval.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function TermsPage() {
  return (
    <LegalPlaceholder
      title="Terms And Conditions"
      description="The Final Terms Will Set Out The Acceptable Use Of This Website, The Limits Of The Information Published Here And The Official Contact Route For Corrections Or Complaints."
    />
  );
}
