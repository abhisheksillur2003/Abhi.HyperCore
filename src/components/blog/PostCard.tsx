import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Clock } from "lucide-react";
import type { BlogPost } from "@/types/content";
import { readingTime, formatDate } from "@/content/blog";

interface PostCardProps {
  post: BlogPost;
  priority?: boolean;
}

/** Article preview card, shared by the homepage preview and the /blog index. */
export function PostCard({ post, priority }: PostCardProps) {
  return (
    <Link
      href={`/blog/${post.slug}`}
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-carbon/60 transition-colors duration-300 hover:border-slate-800"
    >
      <div className="relative aspect-[16/10] overflow-hidden">
        <Image
          src={post.cover}
          alt=""
          fill
          priority={priority}
          sizes="(max-width: 768px) 100vw, 33vw"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-carbon/90 via-carbon/10 to-transparent" />
        <span
          className="absolute top-4 left-4 rounded-full border border-white/10 bg-black/50 px-3 py-1 font-mono text-[0.7rem] tracking-wide backdrop-blur-sm"
          style={{ color: post.accent }}
        >
          {post.category}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-center gap-3 font-mono text-xs text-slate">
          <span>{formatDate(post.date)}</span>
          <span className="h-1 w-1 rounded-full bg-slate" />
          <span className="inline-flex items-center gap-1">
            <Clock className="h-3 w-3" />
            {readingTime(post)} min
          </span>
        </div>

        <h3 className="mt-3 font-display text-xl font-semibold text-white transition-colors group-hover:text-white">
          {post.title}
        </h3>
        <p className="mt-3 flex-1 text-sm leading-relaxed text-silver">{post.excerpt}</p>

        <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-cool-gray transition-colors group-hover:text-white">
          Read article
          <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </span>
      </div>
    </Link>
  );
}
