import type { Metadata } from "next";
import { SurfaceShell } from "@/components/common/SurfaceShell";

export const metadata: Metadata = { title: "Conversation" };

export default async function Page({ params }: { params: Promise<{ [key: string]: string }> }) {
  const values = await params;
  const label = Object.values(values)[0] ?? "item";
  return (
    <SurfaceShell
      title="Conversation"
      notice="Facebook Conversation"
      description={`A Messenger conversation: ${label}. Dynamic content requires sign-in and is not fabricated.`}
      cards={[
        { title: "Overview", description: "Header and cover layout shell." },
        { title: "Timeline", description: "Timeline content requires sign-in." },
        { title: "About", description: "About details require sign-in." },
        { title: "Members", description: "Member data requires sign-in." }
      ]}
    />
  );
}
