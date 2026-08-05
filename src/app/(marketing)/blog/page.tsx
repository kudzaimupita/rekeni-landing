import BlogCard from "@/components/blog-card";
import { PageHeader, PageShell } from "@/components/page-header";
import { getBlogPosts } from "@/lib/blog";
import { siteConfig } from "@/lib/config";
import { constructMetadata } from "@/lib/utils";

export const metadata = constructMetadata({
  title: "Blog",
  description: `News and updates from ${siteConfig.name}.`,
});

export default async function BlogPage() {
  const articles = (await getBlogPosts()).sort((a, b) =>
    b.publishedAt.localeCompare(a.publishedAt)
  );

  return (
    <PageShell>
      <PageHeader
        label="Blog"
        title="News & updates"
        description={`Field notes, product updates, and engineering from ${siteConfig.name}.`}
      />
      <div className="border-x border-t border-b">
        <div className="grid grid-cols-1 lg:grid-cols-3">
          {articles.map((data, idx) => (
            <BlogCard key={data.slug} data={data} priority={idx <= 1} />
          ))}
        </div>
      </div>
    </PageShell>
  );
}
