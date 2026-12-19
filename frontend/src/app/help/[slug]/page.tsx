import type { Metadata } from "next";
import { PublicPageShell, ArticleList } from "@/components/common/PublicPageShell";

export const metadata: Metadata = { title: "Help article" };

export default async function Page({ params }: { params: Promise<{ [key: string]: string }> }) {
  const values = await params;
  const slug = Object.values(values)[0] ?? "article";
  return (
    <PublicPageShell title="Help article" intro="An article layout shell. Original copy was not collected.">
      <ArticleList items={[
        { title: "Article: " + slug, summary: "Generic layout only; source copy unavailable due to access restrictions." },
        { title: "Related topics", summary: "Related links require source evidence before authoring." },
        { title: "Feedback", summary: "This reconstruction does not submit feedback." }
      ]} />
    </PublicPageShell>
  );
}
