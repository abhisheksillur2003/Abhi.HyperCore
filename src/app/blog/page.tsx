import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { posts, categories } from "@/content/blog";
import { site } from "@/content/site";
import { Container } from "@/components/ui/Container";
import { Badge } from "@/components/ui/Badge";
import { BlogIndex } from "@/components/blog/BlogIndex";
import { NewsletterForm } from "@/components/blog/NewsletterForm";

export const metadata: Metadata = {
  title: "Blog",
  description: `Essays on engineering, projects, and learning by ${site.name}.`,
  alternates: { canonical: `${site.url}/blog` },
};

export default function BlogPage() {
  return (
    <div className="pb-28">
      <header className="relative overflow-hidden pt-28 pb-14 sm:pt-36">
        <div aria-hidden className="bg-grid pointer-events-none absolute inset-0 opacity-40" />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-0 mx-auto h-80 max-w-3xl bg-[radial-gradient(ellipse_at_top,rgba(79,140,255,0.12),transparent_70%)]"
        />
        <Container className="relative">
          <Link
            href="/"
            className="inline-flex items-center gap-2 font-mono text-xs tracking-wide text-silver transition-colors hover:text-white"
          >
            <ArrowLeft className="h-4 w-4" />
            Home
          </Link>
          <div className="mt-8">
            <Badge>Writing</Badge>
          </div>
          <h1 className="text-gradient mt-5 font-display text-5xl font-semibold sm:text-6xl">
            The Blog
          </h1>
          <p className="mt-4 max-w-xl text-lg leading-relaxed text-silver">
            Short essays on engineering, the projects I build, and what I learn along the way.
          </p>
        </Container>
      </header>

      <Container>
        <BlogIndex posts={posts} categories={categories} />

        <div className="glass mt-20 flex flex-col items-start justify-between gap-6 rounded-3xl border border-line p-8 sm:flex-row sm:items-center sm:p-10">
          <div>
            <h2 className="font-display text-2xl font-semibold text-white">
              Never miss a new piece
            </h2>
            <p className="mt-2 max-w-md text-sm text-silver">
              Occasional notes, straight to your inbox. Unsubscribe anytime.
            </p>
          </div>
          <NewsletterForm />
        </div>
      </Container>
    </div>
  );
}
