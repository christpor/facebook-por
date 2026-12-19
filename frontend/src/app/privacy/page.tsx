import type { Metadata } from "next";
import { PublicPageShell, ArticleList } from "@/components/common/PublicPageShell";

export const metadata: Metadata = { title: "Privacy Policy" };

export default function Page() {
  return (
    <PublicPageShell title="Privacy Policy" intro="A high-level layout shell for privacy information.">
      <ArticleList items={[
        { title: "Data we collect", summary: "Category heading shell; original text not collected." },
        { title: "How data is used", summary: "Category heading shell; original text not collected." },
        { title: "Your choices", summary: "Category heading shell; original text not collected." }
      ]} />
    </PublicPageShell>
  );
}
