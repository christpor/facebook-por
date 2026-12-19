import { cn } from "@/lib/cn";

interface LogoProps {
  className?: string;
  size?: number;
}

export function FacebookLogo({ className, size = 40 }: LogoProps) {
  return (
    <svg
      aria-label="Facebook"
      role="img"
      viewBox="0 0 36 36"
      width={size}
      height={size}
      className={cn("shrink-0", className)}
    >
      <circle cx="18" cy="18" r="18" fill="#0866FF" />
      <path
        d="M24.3 11.5h-2.6c-1.4 0-1.7.7-1.7 1.8v2.4h4.3l-.6 4.8h-3.7V30h-5V20.5h-3v-4.8h3v-3.2c0-3.6 2.1-5.6 5.4-5.6 1.6 0 3 .2 3.9.3v4.3Z"
        fill="#fff"
      />
    </svg>
  );
}

export function MetaLogo({ className, size = 28 }: LogoProps) {
  return (
    <svg
      aria-label="Meta"
      role="img"
      viewBox="0 0 36 36"
      width={size}
      height={size}
      className={cn("shrink-0", className)}
    >
      <path
        d="M4.7 24.4c-.9-1.7-1.4-3.7-1.4-5.8 0-4 1.9-7.6 4.9-9.9-2.3 3-3.6 6.7-3.6 10.7 0 2 .4 4 1.2 5.8l3.5-8.4h4.4l-4.9 11.2c-1.6 3.7-3.5 6.4-4.9 6.4-.7 0-1.4-.8-1.4-2.3 0-2.5 3.7-10.7 4.1-11.7l-2.9 2.7ZM13.3 10.1c1.2-1.7 2.9-2.6 4.7-2.6 3.1 0 5.1 2.3 7.2 6.7l-3.8 8.9h-4.4l5.5-12.5c-1-2-2.1-3-3.3-3-1.1 0-2 .6-2.8 1.8l-3.1 4.6-.9-3.9ZM23.6 17.7l-4 9.2c1.9 2.7 3.7 4 5.6 4 2 0 3.9-1.3 5.7-3.7l-3.4-7.9 3.1-7.1h-4.4l-3.5 8-1.1-2.5Z"
        fill="#0866FF"
      />
    </svg>
  );
}
