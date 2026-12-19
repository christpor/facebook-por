import type { Metadata } from "next";
import { SurfaceShell } from "@/components/common/SurfaceShell";

export const metadata: Metadata = { title: "Stories" };

export default function Page() {
  return (
    <SurfaceShell
      title="Stories"
      notice="Stories"
      description="Story viewer layout shell."
      cards={[
        { title: "Active", description: "Active stories require sign-in." },
        { title: "Archive", description: "Story archive requires sign-in." },
        { title: "Highlights", description: "Highlights require sign-in." },
        { title: "Create", description: "Story creation requires sign-in." }
      ]}
    />
  );
}
