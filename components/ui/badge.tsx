import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center rounded-full border px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.14em] transition-colors",
  {
    variants: {
      variant: {
        up: "border-gold/30 bg-gold/10 text-gold-bright",
        down: "border-silver/30 bg-silver/10 text-silver-bright",
        flat: "border-border-strong bg-transparent text-silver",
      },
    },
    defaultVariants: { variant: "flat" },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return <span className={cn(badgeVariants({ variant }), className)} {...props} />;
}

export { Badge, badgeVariants };
