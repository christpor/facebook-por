import { AppShell, AuthGateNotice, RightRail } from "@/components/common/AppShell";
import { Composer } from "@/features/composer/Composer";
import { StoryTray } from "@/features/stories/StoryTray";
import { PostCard } from "@/features/feed/PostCard";
import { SEED_POSTS } from "@/data/seed/app";

export function FeedView() {
  return (
    <AppShell title="Feed" aside={<RightRail />}>
      <AuthGateNotice surface="Facebook feed" />
      <Composer />
      <StoryTray />
      {SEED_POSTS.map((post) => <PostCard key={post.id} post={post} />)}
      <p className="py-6 text-center text-sm text-fb-text2">End of local demo feed. No live Facebook data is loaded.</p>
    </AppShell>
  );
}
