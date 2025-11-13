import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl text-sm font-medium ring-offset-background transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default:
          "bg-gradient-to-r from-brand-green to-green-600 text-white shadow-soft hover:shadow-card hover:from-brand-green/90 hover:to-green-600/90",
        destructive:
          "bg-gradient-to-r from-red-500 to-red-600 text-white shadow-soft hover:shadow-card hover:from-red-500/90 hover:to-red-600/90",
        outline:
          "border border-brand-green/30 bg-white/60 backdrop-blur-sm hover:bg-brand-green hover:text-white shadow-soft hover:shadow-card",
        secondary:
          "bg-gradient-to-r from-brand-orange/20 to-orange-100 text-brand-orange border border-brand-orange/30 hover:bg-gradient-to-r hover:from-brand-orange hover:to-orange-600 hover:text-white shadow-soft",
        ghost:
          "hover:bg-brand-green/10 hover:text-brand-green transition-colors",
        link: "text-brand-green underline-offset-4 hover:underline",
      },
      size: {
        default: "h-11 px-6 py-2",
        sm: "h-9 rounded-lg px-4",
        lg: "h-12 rounded-xl px-8 text-base",
        icon: "h-11 w-11",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button };
