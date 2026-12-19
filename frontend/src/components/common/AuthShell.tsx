import type { ReactNode } from "react";
import Link from "next/link";
import { FacebookLogo, MetaLogo } from "@/components/ui/Logo";

interface AuthShellProps {
  children: ReactNode;
}

export function AuthShell({ children }: AuthShellProps) {
  return (
    <main className="min-h-dvh bg-fb-bg px-4 pb-8 pt-6 sm:pt-10">
      <header className="mx-auto flex max-w-[980px] flex-col items-center justify-between gap-6 sm:flex-row sm:items-start">
        <div className="flex flex-col items-center gap-4 text-center sm:items-start sm:gap-2 sm:text-left">
          <FacebookLogo size={64} />
          <div>
            <h1 className="text-[1.75rem] font-bold leading-tight tracking-tight text-fb-blue sm:text-[2.25rem]">
              facebook
            </h1>
            <p className="mt-2 max-w-[500px] text-[1.0625rem] leading-snug text-fb-text sm:text-[1.25rem]">
              Facebook helps you connect and share with the people in your life.
            </p>
          </div>
        </div>
        <div className="w-full max-w-[396px]">{children}</div>
      </header>
      <footer className="mx-auto mt-10 max-w-[980px] border-t border-fb-border pt-4 text-[0.75rem] text-fb-text2">
        <nav aria-label="Footer" className="flex flex-wrap items-center gap-x-3 gap-y-2">
          <Link href="/help" className="hover:underline">Help</Link>
          <Link href="/privacy" className="hover:underline">Privacy</Link>
          <Link href="/terms" className="hover:underline">Terms</Link>
          <Link href="/policies" className="hover:underline">Policies</Link>
          <span>Meta © 2026</span>
        </nav>
        <div className="mt-3 flex items-center gap-2 text-[0.6875rem]">
          <MetaLogo size={16} />
          <span>An educational UI reconstruction. Not affiliated with Meta.</span>
        </div>
      </footer>
    </main>
  );
}
