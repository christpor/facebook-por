import type { Metadata } from "next";
import { SurfaceShell } from "@/components/common/SurfaceShell";

export const metadata: Metadata = { title: "Reels" };

export default function Page() {
  return (
    <SurfaceShell
      title="Reels"
      notice="Reels"
      description="Short-form video feed shell."
      cards={[
        { title: "For You", description: "Reels feed requires sign-in." },
        { title: "Following", description: "Followed reels require sign-in." },
        { title: "Liked", description: "Liked reels require sign-in." },
        { title: "Create", description: "Reel creation requires sign-in." }
      ]}
    />
  );
}
