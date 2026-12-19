import type { ReactNode } from "react";
import { AppShell, AuthGateNotice, RightRail } from "@/components/common/AppShell";
import { SurfaceCard } from "@/components/ui/SurfaceCard";

interface SurfaceShellProps {
  title: string;
  notice: string;
  description: string;
  cards?: { title: string; description: string }[];
  children?: ReactNode;
}

export function SurfaceShell({ title, notice, description, cards = [], children }: SurfaceShellProps) {
  return (
    <AppShell title={title} aside={<RightRail />}>
      <AuthGateNotice surface={notice} />
      <div className="fb-card overflow-hidden">
        <div className="border-b border-fb-border p-5 sm:p-6">
          <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">{title}</h2>
          <p className="mt-2 max-w-[560px] text-sm text-fb-text2 sm:text-base">{description}</p>
        </div>
        <div className="grid grid-cols-1 gap-3 p-4 sm:grid-cols-2 sm:p-5">
          {cards.map((card) => <SurfaceCard key={card.title} title={card.title} description={card.description} />)}
        </div>
      </div>
      {children}
    </AppShell>
  );
}
