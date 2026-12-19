import type { Metadata } from "next";
import { SurfaceShell } from "@/components/common/SurfaceShell";

export const metadata: Metadata = { title: "Search" };

export default function Page() {
  return (
    <SurfaceShell
      title="Search"
      notice="Facebook Search"
      description="Search results layout for people, posts, groups, and pages."
      cards={[
        { title: "Top", description: "Search results require sign-in." },
        { title: "People", description: "People search requires sign-in." },
        { title: "Posts", description: "Post search requires sign-in." },
        { title: "Groups", description: "Group search requires sign-in." }
      ]}
    />
  );
}
