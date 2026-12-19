import type { Metadata } from "next";
import { PublicPageShell, ArticleList } from "@/components/common/PublicPageShell";

export const metadata: Metadata = { title: "Help Center" };

export default function Page() {
  return (
    <PublicPageShell title="Help Center" intro="Find guidance for common account, privacy, and product topics.">
      <ArticleList items={[
        { title: "Account", summary: "Sign-in, passwords, and account recovery topics." },
        { title: "Privacy", summary: "Privacy settings and data controls topics." },
        { title: "Safety", summary: "Reporting, blocking, and safety tools topics." }
      ]} />
    </PublicPageShell>
  );
}
