import type { Metadata } from "next";
import { SurfaceShell } from "@/components/common/SurfaceShell";

export const metadata: Metadata = { title: "Marketplace" };

export default function Page() {
  return (
    <SurfaceShell
      title="Marketplace"
      notice="Facebook Marketplace"
      description="Browse listings, categories, and seller details in a responsive shell."
      cards={[
        { title: "Browse", description: "Listing grid shell using local placeholders for layout only." },
        { title: "Buying", description: "Conversations and checkout require sign-in." },
        { title: "Selling", description: "Create listing flow requires sign-in." },
        { title: "Saved", description: "Saved items require sign-in." }
      ]}
    />
  );
}
