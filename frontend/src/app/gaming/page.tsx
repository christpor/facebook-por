import type { Metadata } from "next";
import { SurfaceShell } from "@/components/common/SurfaceShell";

export const metadata: Metadata = { title: "Gaming" };

export default function Page() {
  return (
    <SurfaceShell
      title="Gaming"
      notice="Facebook Gaming"
      description="Game discovery and live streams shell."
      cards={[
        { title: "Recommended", description: "Recommendations require sign-in." },
        { title: "Live", description: "Live streams require sign-in." },
        { title: "Following", description: "Followed creators require sign-in." },
        { title: "Saved", description: "Saved games require sign-in." }
      ]}
    />
  );
}
