import type { Metadata } from "next";
import { SurfaceShell } from "@/components/common/SurfaceShell";

export const metadata: Metadata = { title: "Events" };

export default function Page() {
  return (
    <SurfaceShell
      title="Events"
      notice="Facebook Events"
      description="Upcoming and invited events shell."
      cards={[
        { title: "Upcoming", description: "Event data requires sign-in." },
        { title: "Invitations", description: "Invitations require sign-in." },
        { title: "Created", description: "Hosted events require sign-in." },
        { title: "Past", description: "Past events require sign-in." }
      ]}
    />
  );
}
