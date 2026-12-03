import type * as React from "react";
import Link from "next/link";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";

type EmptyStateProps = {
  icon: React.ReactNode;
  title: string;
  description: string;
  action?: { label: string; href: string };
  className?: string;
};

export function EmptyState({
  icon,
  title,
  description,
  action,
  className,
}: EmptyStateProps) {
  return (
    <Card className={cn("border-dashed bg-white/70 p-8 text-center sm:p-12", className)}>
      <span className="mx-auto flex size-12 items-center justify-center rounded-full border border-navy-200 bg-navy-50 text-navy-700">
        {icon}
      </span>
      <h3 className="mt-4 font-serif text-2xl font-semibold text-navy-950">
        {title}
      </h3>
      <p className="mx-auto mt-2 max-w-lg text-sm leading-6 text-slate-600">
        {description}
      </p>
      {action ? (
        <div className="mt-6 flex justify-center">
          <Button asChild variant="outline">
            <Link href={action.href}>{action.label}</Link>
          </Button>
        </div>
      ) : null}
    </Card>
  );
}
