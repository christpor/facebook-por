import type { Metadata } from "next";
import { SurfaceShell } from "@/components/common/SurfaceShell";

export const metadata: Metadata = { title: "Settings section" };

export default async function Page({ params }: { params: Promise<{ [key: string]: string }> }) {
  const values = await params;
  const label = Object.values(values)[0] ?? "item";
  return (
    <SurfaceShell
      title="Settings section"
      notice="Facebook Settings section"
      description={`A specific settings section: ${label}. Dynamic content requires sign-in and is not fabricated.`}
      cards={[
        { title: "Overview", description: "Header and cover layout shell." },
        { title: "Timeline", description: "Timeline content requires sign-in." },
        { title: "About", description: "About details require sign-in." },
        { title: "Members", description: "Member data requires sign-in." }
      ]}
    />
  );
}
