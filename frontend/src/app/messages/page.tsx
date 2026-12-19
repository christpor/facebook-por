import type { Metadata } from "next";
import { SurfaceShell } from "@/components/common/SurfaceShell";

export const metadata: Metadata = { title: "Messenger" };

export default function Page() {
  return (
    <SurfaceShell
      title="Messenger"
      notice="Facebook Messenger"
      description="Conversation list and chat layout shell."
      cards={[
        { title: "Inbox", description: "Recent threads require sign-in." },
        { title: "Requests", description: "Message requests require sign-in." },
        { title: "People", description: "Contacts require sign-in." },
        { title: "New message", description: "Compose requires an authenticated session." }
      ]}
    />
  );
}
