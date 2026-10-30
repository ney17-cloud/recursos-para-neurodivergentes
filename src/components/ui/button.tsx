import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 disabled:cursor-not-allowed [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground shadow hover:bg-primary/90",
        destructive: "bg-destructive text-destructive-foreground shadow-sm hover:bg-destructive/90",
        outline:
          "border border-input bg-background shadow-sm hover:bg-accent hover:text-accent-foreground",
        secondary: "bg-secondary text-secondary-foreground shadow-sm hover:bg-secondary/80",
        ghost: "hover:bg-accent hover:text-accent-foreground",
        link: "text-primary underline-offset-4 hover:underline",
        brand:
          "rounded-full bg-primary text-primary-foreground font-semibold shadow-sticker hover:-translate-y-0.5 hover:bg-brand-red-dark motion-reduce:hover:translate-y-0 focus-visible:ring-2 focus-visible:ring-offset-2",
        sun: "rounded-full bg-brand-yellow text-brand-navy font-semibold shadow-sticker hover:-translate-y-0.5 hover:bg-brand-amber motion-reduce:hover:translate-y-0 focus-visible:ring-2 focus-visible:ring-offset-2",
        ivory:
          "rounded-full bg-primary-foreground text-brand-yellow font-semibold shadow-sticker hover:-translate-y-0.5 hover:bg-brand-yellow hover:text-primary-foreground motion-reduce:hover:translate-y-0 focus-visible:ring-2 focus-visible:ring-offset-2",
        line: "rounded-full border-2 border-foreground bg-background text-foreground font-semibold hover:bg-foreground hover:text-background focus-visible:ring-2 focus-visible:ring-offset-2",
        inverse:
          "rounded-full border-2 border-primary-foreground text-primary-foreground font-semibold hover:bg-primary-foreground hover:text-brand-navy focus-visible:ring-2",
      },
      size: {
        default: "h-9 px-4 py-2",
        sm: "h-8 rounded-md px-3 text-xs",
        lg: "h-10 rounded-md px-8",
        xl: "h-12 px-7 text-base",
        icon: "h-9 w-9",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>, VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp className={cn(buttonVariants({ variant, size, className }))} ref={ref} {...props} />
    );
  },
);
Button.displayName = "Button";

export { Button, buttonVariants };
