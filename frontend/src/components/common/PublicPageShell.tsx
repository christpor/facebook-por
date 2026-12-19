import Link from "next/link";
import type { ReactNode } from "react";
import { FacebookLogo } from "@/components/ui/Logo";

interface PublicPageShellProps {
  title: string;
  intro: string;
  children?: ReactNode;
}

export function PublicPageShell({ title, intro, children }: PublicPageShellProps) {
  return (
    <main className="min-h-dvh bg-fb-bg">
      <header className="border-b border-fb-border bg-[var(--fb-surface)]">
        <div className="mx-auto flex h-16 max-w-[980px] items-center justify-between px-4">
          <Link href="/login" aria-label="Facebook login" className="flex items-center gap-2"><FacebookLogo size={36} /><span className="font-bold text-fb-blue">facebook</span></Link>
          <Link href="/login" className="fb-secondary">Log in</Link>
        </div>
      </header>
      <div className="mx-auto max-w-[980px] px-4 py-8 sm:py-12">
        <h1 className="text-2xl font-bold sm:text-3xl">{title}</h1>
        <p className="mt-3 max-w-[700px] text-sm text-fb-text2 sm:text-base">{intro}</p>
        <div className="mt-6 rounded-lg bg-[var(--fb-surface)] p-5 shadow-card sm:p-8">
          <p className="mb-5 rounded-md border-l-4 border-fb-blue bg-fb-hover px-4 py-3 text-sm text-fb-text2">
            Reconstruction notice: original page copy was not collected because facebook.com prohibits automated collection. This page uses generic interface text, not scraped Facebook copy.
          </p>
          {children}
        </div>
        <nav aria-label="Public links" className="mt-6 flex flex-wrap gap-4 text-sm text-fb-text2">
          <Link href="/help" className="hover:underline">Help</Link>
          <Link href="/privacy" className="hover:underline">Privacy</Link>
          <Link href="/terms" className="hover:underline">Terms</Link>
          <Link href="/policies" className="hover:underline">Policies</Link>
        </nav>
      </div>
    </main>
  );
}

export function ArticleList({ items }: { items: { title: string; summary: string }[] }) {
  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
      {items.map((item) => (
        <article key={item.title} className="rounded-md border border-fb-border p-4">
          <h2 className="font-semibold">{item.title}</h2>
          <p className="mt-1 text-sm text-fb-text2">{item.summary}</p>
        </article>
      ))}
    </div>
  );
}
