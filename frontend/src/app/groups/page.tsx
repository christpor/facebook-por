import type { Metadata } from "next";
import { SurfaceShell } from "@/components/common/SurfaceShell";

export const metadata: Metadata = { title: "Groups" };

export default function Page() {
  return (
    <SurfaceShell
      title="Groups"
      notice="Facebook Groups"
      description="Discover and manage communities in a responsive shell."
      cards={[
        { title: "Discover", description: "Group discovery cards shown as a layout shell." },
        { title: "Your groups", description: "Membership data requires sign-in." },
        { title: "Pending", description: "Pending invitations require sign-in." },
        { title: "Create", description: "Group creation requires sign-in." }
      ]}
    />
  );
}
