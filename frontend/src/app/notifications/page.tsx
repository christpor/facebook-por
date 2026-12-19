import type { Metadata } from "next";
import { SurfaceShell } from "@/components/common/SurfaceShell";

export const metadata: Metadata = { title: "Notifications" };

export default function Page() {
  return (
    <SurfaceShell
      title="Notifications"
      notice="Facebook Notifications"
      description="Activity feed shell for reactions, comments, and tags."
      cards={[
        { title: "All", description: "Notification history requires sign-in." },
        { title: "Unread", description: "Unread state requires sign-in." },
        { title: "Tags", description: "Tag notifications require sign-in." },
        { title: "Settings", description: "Notification preferences require sign-in." }
      ]}
    />
  );
}
