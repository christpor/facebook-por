import type { Metadata } from "next";
import { PublicPageShell, ArticleList } from "@/components/common/PublicPageShell";

export const metadata: Metadata = { title: "Policies" };

export default function Page() {
  return (
    <PublicPageShell title="Policies" intro="A high-level layout shell for community and product policies.">
      <ArticleList items={[
        { title: "Community Standards", summary: "Policy category shell; original text not collected." },
        { title: "Advertising", summary: "Policy category shell; original text not collected." },
        { title: "Developer", summary: "Policy category shell; original text not collected." }
      ]} />
    </PublicPageShell>
  );
}
