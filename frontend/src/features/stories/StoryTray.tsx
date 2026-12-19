import { Plus } from "lucide-react";
import { Avatar } from "@/components/ui/Avatar";
import { SEED_USERS } from "@/data/seed/app";

export function StoryTray() {
  return (
    <div className="no-scrollbar mb-4 flex snap-x gap-2 overflow-x-auto pb-1">
      <button type="button" className="relative min-w-[110px] snap-start overflow-hidden rounded-lg bg-[var(--fb-surface)] shadow-card sm:min-w-[140px]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/assets/images/feed/river-morning.svg" alt="Create story background" className="h-[180px] w-full object-cover opacity-70 sm:h-[220px]" />
        <span className="absolute left-1/2 top-1/2 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-4 border-white bg-fb-blue text-white"><Plus size={22} /></span>
        <span className="absolute bottom-3 left-3 text-sm font-semibold text-white drop-shadow">Create story</span>
      </button>
      {SEED_USERS.slice(1).map((user) => (
        <button key={user.id} type="button" className="relative min-w-[110px] snap-start overflow-hidden rounded-lg bg-[var(--fb-surface)] shadow-card sm:min-w-[140px]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/assets/images/feed/river-morning.svg" alt={`${user.name} story`} className="h-[180px] w-full object-cover sm:h-[220px]" />
          <span className="absolute left-3 top-3 rounded-full ring-4 ring-fb-blue"><Avatar initials={user.initials} color={user.color} size="sm" /></span>
          <span className="absolute bottom-3 left-3 text-sm font-semibold text-white drop-shadow">{user.name.split(" ")[0]}</span>
        </button>
      ))}
    </div>
  );
}
