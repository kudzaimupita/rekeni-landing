import Author from "@/components/blog-author";
import { PageShell } from "@/components/page-header";
import { CTA } from "@/components/sections/cta";
import { getPost } from "@/lib/blog";
import { siteConfig } from "@/lib/config";
import { formatDate } from "@/lib/utils";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";

export async function generateMetadata(props: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata | undefined> {
  const params = await props.params;
  const post = await getPost(params.slug);
  const {
    title,
    publishedAt: publishedTime,
    summary: description,
    image,
  } = post.metadata;

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      type: "article",
      publishedTime,
      url: `${siteConfig.url}/blog/${post.slug}`,
      images: [{ url: image }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
  };
}

export default async function BlogPostPage(props: {
  params: Promise<{ slug: string }>;
}) {
  const params = await props.params;
  const post = await getPost(params.slug);
  if (!post) notFound();

  return (
    <>
      <script
        type="application/ld+json"
        suppressHydrationWarning
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BlogPosting",
            headline: post.metadata.title,
            datePublished: post.metadata.publishedAt,
            dateModified: post.metadata.publishedAt,
            description: post.metadata.summary,
            image: post.metadata.image
              ? `${siteConfig.url}${post.metadata.image}`
              : `${siteConfig.url}/blog/${post.slug}/opengraph-image`,
            url: `${siteConfig.url}/blog/${post.slug}`,
            author: { "@type": "Person", name: siteConfig.name },
          }),
        }}
      />
      <PageShell>
        <div className="border-x border-t px-6 sm:px-10 lg:px-16 py-8">
          <Link
            href="/blog"
            className="text-[13px] text-muted-foreground hover:text-foreground transition-colors"
          >
            ← All posts
          </Link>
        </div>
        <article className="border-x border-b px-6 sm:px-10 lg:px-16 py-10 max-w-3xl mx-auto">
          <Suspense
            fallback={
              <div className="mb-8 w-full h-64 bg-muted animate-pulse rounded-xl" />
            }
          >
            {post.metadata.image ? (
              <div className="mb-8">
                <Image
                  width={1920}
                  height={1080}
                  src={post.metadata.image}
                  alt={post.metadata.title}
                  className="w-full h-auto rounded-xl border border-border"
                />
              </div>
            ) : null}
          </Suspense>
          <time
            dateTime={post.metadata.publishedAt}
            className="text-[11px] uppercase tracking-[0.2em] text-muted-foreground"
          >
            {formatDate(post.metadata.publishedAt)}
          </time>
          <h1 className="mt-4 text-3xl sm:text-4xl font-semibold tracking-tight text-foreground leading-[1.15]">
            {post.metadata.title}
          </h1>
          <div className="mt-6 flex items-center">
            <Author
              twitterUsername={post.metadata.author}
              name={post.metadata.author}
              image="/author.jpg"
            />
          </div>
          <div
            className="prose dark:prose-invert mt-10 max-w-none"
            dangerouslySetInnerHTML={{ __html: post.source }}
          />
        </article>
      </PageShell>
      <CTA />
    </>
  );
}
