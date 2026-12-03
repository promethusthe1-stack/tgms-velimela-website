import { cva, type VariantProps } from "class-variance-authority";
import type * as React from "react";

import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[0.7rem] font-semibold tracking-[0.08em] uppercase",
  {
    variants: {
      variant: {
        nav: "border-navy-800 bg-navy-900 text-saffron-400",
        gold: "border-saffron-200 bg-saffron-50 text-saffron-800",
        soft: "border-navy-100 bg-navy-50 text-navy-700",
        outline: "border-navy-200 bg-white text-navy-700",
        success: "border-emerald-200 bg-emerald-50 text-emerald-800",
        danger: "border-red-200 bg-red-50 text-red-800",
      },
    },
    defaultVariants: {
      variant: "soft",
    },
  },
);

type BadgeProps = React.ComponentProps<"span"> &
  VariantProps<typeof badgeVariants>;

export function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <span
      data-slot="badge"
      className={cn(badgeVariants({ variant }), className)}
      {...props}
    />
  );
}
