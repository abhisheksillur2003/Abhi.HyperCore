"use client";

import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { motion } from "framer-motion";
import type { BlogPost } from "@/types/content";
import { PostCard } from "@/components/blog/PostCard";
import { cn } from "@/lib/utils";
import { EASE } from "@/lib/motion";

interface BlogIndexProps {
  posts: BlogPost[];
  categories: string[];
}

export function BlogIndex({ posts, categories }: BlogIndexProps) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<string>("All");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return posts.filter((post) => {
      const matchesCategory = category === "All" || post.category === category;
      const matchesQuery =
        q === "" ||
        post.title.toLowerCase().includes(q) ||
        post.excerpt.toLowerCase().includes(q) ||
        post.tags.some((t) => t.toLowerCase().includes(q));
      return matchesCategory && matchesQuery;
    });
  }, [posts, query, category]);

  const allCategories = ["All", ...categories];

  return (
    <div>
      {/* Controls */}
      <div className="flex flex-col gap-5 border-b border-line pb-8 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap gap-2">
          {allCategories.map((cat) => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={cn(
                "rounded-full border px-4 py-2 text-sm transition-colors",
                category === cat
                  ? "border-transparent bg-white text-black"
                  : "border-line text-silver hover:border-slate-800 hover:text-white",
              )}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="relative w-full lg:max-w-xs">
          <Search className="absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search articles…"
            aria-label="Search articles"
            className="h-11 w-full rounded-full border border-line bg-black/40 pr-4 pl-10 text-sm text-white placeholder:text-muted transition-colors focus:border-accent focus:outline-none"
          />
        </div>
      </div>

      {/* Grid */}
      {filtered.length > 0 ? (
        <motion.div layout className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((post, i) => (
            <motion.div
              key={post.slug}
              layout
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: EASE.outExpo, delay: (i % 3) * 0.05 }}
            >
              <PostCard post={post} priority={i < 3} />
            </motion.div>
          ))}
        </motion.div>
      ) : (
        <div className="mt-16 rounded-2xl border border-line bg-carbon/60 p-12 text-center">
          <p className="text-silver">No articles match your search.</p>
          <button
            onClick={() => {
              setQuery("");
              setCategory("All");
            }}
            className="mt-4 text-sm text-accent hover:underline"
          >
            Clear filters
          </button>
        </div>
      )}
    </div>
  );
}
