import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { featuredPosts } from "@/content/blog";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/motion/Reveal";
import { PostCard } from "@/components/blog/PostCard";
import { NewsletterForm } from "@/components/blog/NewsletterForm";

export function Blog() {
  return (
    <section id="blog" className="relative scroll-mt-24 py-28 sm:py-36">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-line to-transparent"
      />
      <Container>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading
            index="06"
            eyebrow="Writing"
            title="Notes on building and learning."
            description="Short essays on engineering, projects, and what I pick up along the way."
          />
          <Reveal>
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 rounded-full border border-line px-5 py-2.5 text-sm text-cool-gray transition-colors hover:border-slate-800 hover:text-white"
            >
              All articles
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-4 md:grid-cols-3">
          {featuredPosts.map((post, i) => (
            <Reveal key={post.slug} delay={(i % 3) * 0.06}>
              <PostCard post={post} />
            </Reveal>
          ))}
        </div>

        {/* Newsletter */}
        <Reveal className="mt-14">
          <div className="glass flex flex-col items-start justify-between gap-6 rounded-3xl border border-line p-8 sm:flex-row sm:items-center sm:p-10">
            <div>
              <h3 className="font-display text-2xl font-semibold text-white">
                Get new articles in your inbox
              </h3>
              <p className="mt-2 max-w-md text-sm text-silver">
                Occasional notes on engineering and building. No spam — unsubscribe anytime.
              </p>
            </div>
            <NewsletterForm />
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
