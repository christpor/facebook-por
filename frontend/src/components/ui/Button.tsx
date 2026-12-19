import type { ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/cn";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost" | "green";
  full?: boolean;
  children: ReactNode;
}

const VARIANTS: Record<NonNullable<ButtonProps["variant"]>, string> = {
  primary: "fb-primary",
  secondary: "fb-secondary",
  ghost: "rounded-md px-3 py-2 font-medium hover:bg-black/5 dark:hover:bg-white/10",
  green: "rounded-md px-4 py-2 font-semibold text-white hover:bg-fb-greenHover"
};

export function Button({ variant = "primary", full, className, children, ...props }: ButtonProps) {
  return (
    <button
      className={cn(VARIANTS[variant], full && "w-full", variant === "green" && "bg-fb-green", className)}
      {...props}
    >
      {children}
    </button>
  );
}
