import * as React from "react";
import { cn } from "@/lib/utils";

export function Badge({
  className,
  variant = "default",
  ...props
}: React.HTMLAttributes<HTMLSpanElement> & { variant?: "default" | "outline" | "gold" }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-md px-2.5 py-1 text-xs font-semibold",
        variant === "default" && "bg-primary/10 text-primary",
        variant === "outline" && "border border-border bg-background text-muted-foreground",
        variant === "gold" && "bg-gold/20 text-amber-800 dark:text-amber-200",
        className
      )}
      {...props}
    />
  );
}
