import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Clock } from "lucide-react";
import { posts, getPost, readingTime, formatDate } from "@/content/blog";
import { site } from "@/content/site";
import { Container } from "@/components/ui/Container";
import { Tag } from "@/components/ui/Tag";
import { PostBody } from "@/components/blog/PostBody";
import { PostCard } from "@/components/blog/PostCard";

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};

  return {
    title: post.title,
    description: post.excerpt,
    alternates: { canonical: `${site.url}/blog/${post.slug}` },
    openGraph: {
      type: "article",
      title: post.title,
      description: post.excerpt,
      publishedTime: post.date,
      images: [{ url: post.cover }],
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.excerpt,
      images: [post.cover],
    },
  };
}

export default async function PostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  const related = posts.filter((p) => p.slug !== post.slug).slice(0, 3);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt,
    datePublished: post.date,
    author: { "@type": "Person", name: site.name, url: site.url },
    image: post.cover,
  };

  return (
    <article className="pb-28">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <header className="relative overflow-hidden pt-28 pb-12 sm:pt-36">
        <div aria-hidden className="absolute inset-0 -z-10">
          <Image src={post.cover} alt="" fill priority sizes="100vw" className="object-cover opacity-20" />
          <div className="absolute inset-0 bg-gradient-to-b from-void/70 via-void/90 to-void" />
        </div>

        <Container>
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 font-mono text-xs tracking-wide text-silver transition-colors hover:text-white"
          >
            <ArrowLeft className="h-4 w-4" />
            All articles
          </Link>

          <div className="mt-8 flex items-center gap-3 font-mono text-xs tracking-widest uppercase">
            <span style={{ color: post.accent }}>{post.category}</span>
            <span className="h-px w-6 bg-line" />
            <span className="text-slate">{formatDate(post.date)}</span>
            <span className="inline-flex items-center gap-1 text-slate">
              <Clock className="h-3 w-3" />
              {readingTime(post)} min read
            </span>
          </div>

          <h1 className="text-gradient mt-5 max-w-4xl font-display text-4xl leading-[1.08] font-semibold sm:text-5xl">
            {post.title}
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-silver">{post.excerpt}</p>
        </Container>
      </header>

      <Container>
        <div className="relative aspect-[16/9] overflow-hidden rounded-3xl border border-line">
          <Image
            src={post.cover}
            alt=""
            fill
            sizes="(max-width: 1024px) 100vw, 1024px"
            className="object-cover"
          />
        </div>

        <div className="mx-auto mt-14 max-w-3xl">
          <PostBody blocks={post.content} />

          <div className="mt-12 flex flex-wrap gap-2 border-t border-line pt-8">
            {post.tags.map((t) => (
              <Tag key={t}>#{t}</Tag>
            ))}
          </div>

          <div className="mt-10 flex items-center justify-between rounded-2xl border border-line bg-carbon/60 p-6">
            <div>
              <div className="text-sm text-white">Written by {site.name}</div>
              <div className="font-mono text-xs text-slate">{site.roles[0]}</div>
            </div>
            <Link
              href="/#contact"
              className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-medium text-black transition-transform hover:-translate-y-0.5"
            >
              Get in touch
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>

        {/* Related */}
        <div className="mt-24">
          <h2 className="font-display text-2xl font-semibold text-white">Keep reading</h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((p) => (
              <PostCard key={p.slug} post={p} />
            ))}
          </div>
        </div>
      </Container>
    </article>
  );
}
