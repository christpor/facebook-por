import type { Metadata } from "next";
import { PublicPageShell, ArticleList } from "@/components/common/PublicPageShell";

export const metadata: Metadata = { title: "Terms" };

export default function Page() {
  return (
    <PublicPageShell title="Terms" intro="A high-level layout shell for terms information.">
      <ArticleList items={[
        { title: "Agreement", summary: "Category heading shell; original text not collected." },
        { title: "Accounts", summary: "Category heading shell; original text not collected." },
        { title: "Content", summary: "Category heading shell; original text not collected." }
      ]} />
    </PublicPageShell>
  );
}
