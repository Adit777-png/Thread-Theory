import { ButtonHTMLAttributes, forwardRef } from "react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "md", ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(
          "inline-flex items-center justify-center rounded-[4px] font-medium transition-all focus:outline-none disabled:opacity-50 disabled:pointer-events-none",
          {
            "bg-brand-taupe text-white hover:bg-brand-taupe/90 shadow-sm hover:shadow": variant === "primary",
            "bg-brand-gold text-brand-charcoal hover:bg-brand-gold/90 shadow-sm hover:shadow": variant === "secondary",
            "border border-brand-charcoal bg-transparent text-brand-charcoal hover:bg-brand-charcoal/5": variant === "outline",
            "bg-transparent text-brand-charcoal hover:bg-brand-charcoal/5": variant === "ghost",
            "h-9 px-4 text-xs": size === "sm",
            "h-12 px-6 text-sm": size === "md",
            "h-14 px-8 text-base": size === "lg",
          },
          className
        )}
        {...props}
      />
    );
  }
);

Button.displayName = "Button";
