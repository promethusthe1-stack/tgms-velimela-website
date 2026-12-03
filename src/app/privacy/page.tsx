import type { Metadata } from "next";

import { LegalPlaceholder } from "@/components/site/legal-placeholder";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Privacy Policy Placeholder For The Proposed School Website. Final Policy Content Is Pending Client Approval.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function PrivacyPolicyPage() {
  return (
    <LegalPlaceholder
      title="Privacy Policy"
      description="The Final Privacy Policy Will Explain What Information The School Collects Through This Website, Why It Is Collected, How It Is Protected And How Families Can Request Access Or Correction."
    />
  );
}
