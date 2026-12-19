import type { Metadata } from "next";
import { SurfaceShell } from "@/components/common/SurfaceShell";

export const metadata: Metadata = { title: "Friends" };

export default function Page() {
  return (
    <SurfaceShell
      title="Friends"
      notice="Facebook Friends"
      description="Friend requests, suggestions, and your friends list shell."
      cards={[
        { title: "People you may know", description: "Suggestions require an authenticated session." },
        { title: "Friend requests", description: "Requests require sign-in." },
        { title: "All friends", description: "Friends list requires sign-in." },
        { title: "Birthdays", description: "Birthday data requires sign-in." }
      ]}
    />
  );
}
