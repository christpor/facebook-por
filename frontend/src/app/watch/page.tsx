import type { Metadata } from "next";
import { SurfaceShell } from "@/components/common/SurfaceShell";

export const metadata: Metadata = { title: "Watch" };

export default function Page() {
  return (
    <SurfaceShell
      title="Watch"
      notice="Facebook Watch"
      description="Video discovery and playback UI shell."
      cards={[
        { title: "For You", description: "Personalized video grid shell; no live recommendations are loaded." },
        { title: "Following", description: "Shows from followed pages appear here after sign-in." },
        { title: "Live", description: "Live streams require an authenticated Facebook session." },
        { title: "Saved", description: "Saved videos require an authenticated Facebook session." }
      ]}
    />
  );
}
