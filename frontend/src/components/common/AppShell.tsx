"use client";

import { useState, type ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Bell, Bookmark, CalendarDays, ChevronDown, CircleHelp, Flag,
  Gamepad2, Group, Home, Menu, MessageCircle, PlaySquare, Search, Settings,
  Store, UserRound, UsersRound, X
} from "lucide-react";
import { cn } from "@/lib/cn";
import { FacebookLogo } from "@/components/ui/Logo";

const LEFT_LINKS = [
  { href: "/profile/me", label: "Christpor Rin", icon: UserRound },
  { href: "/friends", label: "Friends", icon: UsersRound },
  { href: "/groups", label: "Groups", icon: Group },
  { href: "/marketplace", label: "Marketplace", icon: Store },
  { href: "/gaming", label: "Gaming", icon: Gamepad2 },
  { href: "/stories", label: "Stories", icon: Flag },
  { href: "/reels", label: "Reels", icon: PlaySquare }
];

const MOBILE_TABS = [
  { href: "/feed", label: "Home", icon: Home },
  { href: "/friends", label: "Friends", icon: UsersRound },
  { href: "/watch", label: "Watch", icon: PlaySquare },
  { href: "/marketplace", label: "Marketplace", icon: Store },
  { href: "/notifications", label: "Menu", icon: Menu }
];

interface AppShellProps {
  title: string;
  children: ReactNode;
  aside?: ReactNode;
}

export function AppShell({ title, children, aside }: AppShellProps) {
  const pathname = usePathname();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  return (
    <div className="min-h-dvh bg-fb-bg">
      <header className="sticky top-0 z-40 h-14 border-b border-fb-border bg-[var(--fb-surface)] shadow-sm">
        <div className="mx-auto flex h-full max-w-[1512px] items-center gap-2 px-3 sm:px-4">
          <button
            type="button"
            aria-label="Open navigation menu"
            onClick={() => setDrawerOpen(true)}
            className="flex h-11 w-11 items-center justify-center rounded-full bg-fb-hover md:hidden"
          >
            <Menu size={22} strokeWidth={1.5} />
          </button>
          <Link href="/feed" aria-label="Facebook home" className="flex shrink-0 items-center">
            <FacebookLogo size={40} />
            <span className="ml-2 hidden text-xl font-bold text-fb-blue sm:inline">facebook</span>
          </Link>
          <div className="ml-1 hidden min-w-0 flex-1 md:flex md:max-w-[240px] lg:max-w-[280px]">
            <label className="relative w-full">
              <span className="sr-only">Search Facebook</span>
              <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-fb-text2" size={18} strokeWidth={1.5} />
              <input
                type="search"
                placeholder="Search Facebook"
                className="h-10 w-full rounded-full bg-fb-hover pl-10 pr-3 text-sm outline-none placeholder:text-fb-text2"
              />
            </label>
          </div>
          <nav aria-label="Primary" className="mx-auto hidden items-center gap-1 md:flex">
            {[
              { href: "/feed", icon: Home },
              { href: "/watch", icon: PlaySquare },
              { href: "/marketplace", icon: Store },
              { href: "/groups", icon: Group },
              { href: "/gaming", icon: Gamepad2 }
            ].map(({ href, icon: Icon }) => (
              <Link
                key={href}
                href={href}
                aria-label={href.slice(1)}
                aria-current={pathname === href ? "page" : undefined}
                className={cn(
                  "flex h-12 w-[110px] items-center justify-center rounded-md text-fb-blue transition-colors hover:bg-blue-50 lg:w-[130px]",
                  pathname === href && "border-b-4 border-fb-blue bg-blue-50/60"
                )}
              >
                <Icon size={26} strokeWidth={1.7} />
              </Link>
            ))}
          </nav>
          <div className="ml-auto flex items-center gap-1 sm:gap-2">
            <button type="button" aria-label="Search" onClick={() => setSearchOpen((v) => !v)} className="flex h-11 w-11 items-center justify-center rounded-full bg-fb-hover md:hidden">
              <Search size={20} strokeWidth={1.5} />
            </button>
            {[
              { href: "/messages", label: "Messenger", icon: MessageCircle },
              { href: "/notifications", label: "Notifications", icon: Bell }
            ].map(({ href, label, icon: Icon }) => (
              <Link key={href} href={href} aria-label={label} className="relative flex h-11 w-11 items-center justify-center rounded-full bg-fb-hover">
                <Icon size={20} strokeWidth={1.5} />
                <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-red-500" />
              </Link>
            ))}
            <button type="button" aria-label="Account" className="hidden h-10 w-10 items-center justify-center rounded-full bg-fb-blue text-sm font-bold text-white sm:flex">C</button>
          </div>
        </div>
        {searchOpen && (
          <div className="border-t border-fb-border bg-[var(--fb-surface)] p-3 md:hidden">
            <input type="search" placeholder="Search Facebook" aria-label="Search Facebook" className="fb-input" />
          </div>
        )}
      </header>

      <div className="mx-auto flex w-full max-w-[1512px] gap-4 px-0 py-4 sm:px-4 lg:px-6">
        <aside className="hidden w-[280px] shrink-0 lg:block xl:w-[320px]">
          <nav aria-label="Facebook shortcuts" className="sticky top-[72px] flex flex-col gap-1 pb-6">
            {LEFT_LINKS.map(({ href, label, icon: Icon }) => (
              <Link key={href} href={href} className="flex min-h-11 items-center gap-3 rounded-lg px-3 py-2 font-medium text-[0.9375rem] hover:bg-fb-hover">
                <Icon size={28} strokeWidth={1.5} className="text-fb-blue" />
                <span>{label}</span>
              </Link>
            ))}
            <button type="button" className="flex min-h-11 items-center gap-3 rounded-lg px-3 py-2 text-left font-medium hover:bg-fb-hover">
              <ChevronDown size={28} strokeWidth={1.5} className="text-fb-text2" />
              <span>See more</span>
            </button>
            <div className="mt-4 border-t border-fb-border pt-4 text-xs text-fb-text2">
              <Link href="/help" className="mr-2 hover:underline">Help</Link>
              <Link href="/privacy" className="hover:underline">Privacy</Link>
              <p className="mt-2">Educational UI reconstruction. Not affiliated with Meta.</p>
            </div>
          </nav>
        </aside>

        <main id="main" className="min-w-0 flex-1">
          <div className="mx-auto w-full max-w-feed pb-24 md:pb-6">
            <h1 className="sr-only">{title}</h1>
            {children}
          </div>
        </main>

        {aside && <aside className="hidden w-[300px] shrink-0 xl:block">{aside}</aside>}
      </div>

      <nav aria-label="Mobile tabs" className="fixed inset-x-0 bottom-0 z-40 flex h-14 items-stretch justify-around border-t border-fb-border bg-[var(--fb-surface)] md:hidden">
        {MOBILE_TABS.map(({ href, label, icon: Icon }) => (
          <Link key={href} href={href} aria-label={label} aria-current={pathname === href ? "page" : undefined} className="flex min-w-[60px] flex-1 flex-col items-center justify-center gap-0.5 text-[0.625rem] text-fb-text2">
            <Icon size={22} strokeWidth={pathname === href ? 2.2 : 1.6} className={pathname === href ? "text-fb-blue" : ""} />
            <span>{label}</span>
          </Link>
        ))}
      </nav>

      {drawerOpen && (
        <div className="fixed inset-0 z-50 md:hidden">
          <button type="button" aria-label="Close navigation menu" className="absolute inset-0 bg-black/60" onClick={() => setDrawerOpen(false)} />
          <div className="absolute inset-y-0 left-0 w-[85%] max-w-[320px] overflow-y-auto overscroll-contain bg-[var(--fb-surface)] p-4" data-lenis-prevent>
            <div className="mb-4 flex items-center justify-between">
              <Link href="/feed" onClick={() => setDrawerOpen(false)} className="flex items-center gap-2"><FacebookLogo size={36} /><span className="font-bold text-fb-blue">facebook</span></Link>
              <button type="button" aria-label="Close navigation menu" onClick={() => setDrawerOpen(false)} className="flex h-11 w-11 items-center justify-center rounded-full bg-fb-hover"><X size={22} strokeWidth={1.5} /></button>
            </div>
            <nav aria-label="Navigation menu" className="flex flex-col gap-1">
              {LEFT_LINKS.map(({ href, label, icon: Icon }) => (
                <Link key={href} href={href} onClick={() => setDrawerOpen(false)} className="flex min-h-11 items-center gap-3 rounded-lg px-3 py-2 font-medium hover:bg-fb-hover">
                  <Icon size={26} strokeWidth={1.5} className="text-fb-blue" />
                  <span>{label}</span>
                </Link>
              ))}
              {[
                { href: "/watch", label: "Watch", icon: PlaySquare },
                { href: "/notifications", label: "Notifications", icon: Bell },
                { href: "/bookmarks", label: "Saved", icon: Bookmark },
                { href: "/events", label: "Events", icon: CalendarDays },
                { href: "/settings", label: "Settings", icon: Settings },
                { href: "/help", label: "Help & support", icon: CircleHelp }
              ].map(({ href, label, icon: Icon }) => (
                <Link key={href} href={href} onClick={() => setDrawerOpen(false)} className="flex min-h-11 items-center gap-3 rounded-lg px-3 py-2 font-medium hover:bg-fb-hover">
                  <Icon size={26} strokeWidth={1.5} className="text-fb-text2" />
                  <span>{label}</span>
                </Link>
              ))}
            </nav>
          </div>
        </div>
      )}
    </div>
  );
}

export function AuthGateNotice({ surface }: { surface: string }) {
  return (
    <div className="fb-card mb-4 border-l-4 border-fb-blue p-4 text-sm text-fb-text2" role="note">
      <strong className="text-fb-text">{surface}</strong> requires Facebook sign-in. This route is a responsive UI shell; private content is not publicly capturable and is not fabricated here.
    </div>
  );
}

export function RightRail() {
  return (
    <div className="sticky top-[72px] flex flex-col gap-4 pb-6">
      <div className="fb-card p-4">
        <h2 className="mb-3 font-semibold">Sponsored</h2>
        <div className="flex gap-3">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/assets/images/ui/sponsor.svg" alt="Abstract blue sponsored graphic" className="h-20 w-20 rounded-md object-cover" />
          <div className="text-sm"><p className="font-medium">Meta educational series</p><p className="text-fb-text2">ui-reconstruction.local</p></div>
        </div>
      </div>
      <div className="fb-card p-4">
        <h2 className="mb-3 font-semibold">Birthdays</h2>
        <p className="text-sm text-fb-text2">Birthday data requires sign-in and is not shown in this reconstruction.</p>
      </div>
      <p className="px-2 text-xs leading-relaxed text-fb-text2">About · Help · Privacy · Terms · Policies · Meta © 2026</p>
    </div>
  );
}
