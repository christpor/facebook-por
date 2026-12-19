import { cn } from "@/lib/cn";

interface AvatarProps {
  initials: string;
  color?: string;
  size?: "sm" | "md" | "lg" | "xl";
  ring?: boolean;
  label?: string;
}

const SIZES = {
  sm: "h-9 w-9 text-xs",
  md: "h-11 w-11 text-sm",
  lg: "h-14 w-14 text-base",
  xl: "h-20 w-20 text-xl sm:h-28 sm:w-28 sm:text-3xl"
};

export function Avatar({ initials, color = "#0866FF", size = "md", ring, label }: AvatarProps) {
  return (
    <span
      role={label ? "img" : undefined}
      aria-label={label}
      className={cn(
        "inline-flex shrink-0 items-center justify-center rounded-full font-bold text-white",
        SIZES[size],
        ring && "ring-4 ring-fb-blue ring-offset-2 ring-offset-[var(--fb-surface)]"
      )}
      style={{ backgroundColor: color }}
    >
      {initials}
    </span>
  );
}
