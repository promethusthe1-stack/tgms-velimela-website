import { Info, ShieldAlert } from "lucide-react";
import type * as React from "react";

import { cn } from "@/lib/utils";

type ContentNoticeProps = {
  children: React.ReactNode;
  title?: string;
  tone?: "warning" | "info";
  className?: string;
};

export function ContentNotice({
  children,
  title,
  tone = "warning",
  className,
}: ContentNoticeProps) {
  const Icon = tone === "info" ? Info : ShieldAlert;

  return (
    <div
      className={cn(
        "rounded-lg border p-5 text-sm leading-6",
        tone === "warning"
          ? "border-saffron-200 bg-saffron-50/70 text-navy-800"
          : "border-navy-200 bg-navy-50 text-navy-800",
        className,
      )}
    >
      <p className="flex items-start gap-3">
        <Icon
          aria-hidden="true"
          className={cn(
            "mt-0.5 size-4 shrink-0",
            tone === "warning" ? "text-saffron-800" : "text-navy-700",
          )}
        />
        <span>
          {title ? <strong className="font-semibold">{title} </strong> : null}
          {children}
        </span>
      </p>
    </div>
  );
}
