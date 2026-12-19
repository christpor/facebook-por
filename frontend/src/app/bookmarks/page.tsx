import type { Metadata } from "next";
import { SurfaceShell } from "@/components/common/SurfaceShell";

export const metadata: Metadata = { title: "Saved" };

export default function Page() {
  return (
    <SurfaceShell
      title="Saved"
      notice="Saved items"
      description="Saved posts and collections shell."
      cards={[
        { title: "All", description: "Saved items require sign-in." },
        { title: "Posts", description: "Saved posts require sign-in." },
        { title: "Collections", description: "Collections require sign-in." },
        { title: "Links", description: "Saved links require sign-in." }
      ]}
    />
  );
}
