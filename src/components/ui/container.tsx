import type * as React from "react";

import { cn } from "@/lib/utils";

type ContainerProps = React.ComponentProps<"div"> & {
  size?: "default" | "narrow" | "wide";
};

export function Container({
  className,
  size = "default",
  ...props
}: ContainerProps) {
  return (
    <div
      className={cn(
        "mx-auto w-full px-4 sm:px-6 lg:px-8",
        size === "default" && "max-w-[1240px]",
        size === "narrow" && "max-w-[900px]",
        size === "wide" && "max-w-[1440px]",
        className,
      )}
      {...props}
    />
  );
}
