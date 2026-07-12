import type { BlogBlock, BlogPost } from "@/types/content";

/*
  BLOG — sample articles written in Abhishek's voice. Edit freely.
  The content model is structured (blocks) so you can later swap in real MDX
  without changing any of the components that render it.
*/

export const posts: BlogPost[] = [
  {
    slug: "teaching-200-students-dsa",
    title: "What mentoring 200 students taught me about writing code",
    excerpt:
      "Spending months explaining data structures and algorithms to beginners changed how I think about my own code. Here's what stuck.",
    category: "Learning",
    date: "2025-03-18",
    tags: ["DSA", "Mentoring", "Career"],
    cover:
      "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1600&q=80",
    accent: "#38bdf8",
    content: [
      {
        type: "p",
        text: "As a Teaching Assistant at Apna College, I helped 150–200 students work through data structures and algorithms in Java. I expected to teach. I didn't expect how much it would teach me.",
      },
      { type: "h2", text: "You don't understand it until you can explain it" },
      {
        type: "p",
        text: "The first time a student asked me why recursion works, I realized my mental model had gaps. Explaining a concept simply forces you to actually understand it — not just recognize it. Every doubt session made my own fundamentals sharper.",
      },
      { type: "h2", text: "Debugging is a teachable skill" },
      {
        type: "p",
        text: "Most students didn't struggle with syntax. They struggled with a process: how to isolate a bug, read an error, and form a hypothesis. Teaching that process made me far more deliberate in my own debugging.",
      },
      {
        type: "ul",
        items: [
          "Read the error message all the way through — it usually tells you where and why.",
          "Reproduce the bug with the smallest possible input.",
          "Change one thing at a time, and predict the outcome before you run it.",
        ],
      },
      { type: "h2", text: "Simple beats clever" },
      {
        type: "p",
        text: "When you have to explain code to a beginner, clever one-liners become a liability. Clear, readable code that someone else can follow is almost always the better engineering choice. That belief now shapes everything I write.",
      },
      {
        type: "quote",
        text: "The best way to learn something deeply is to help someone else learn it.",
      },
    ],
  },
  {
    slug: "building-quantlens-python",
    title: "Building QuantLens: reading the market with Python",
    excerpt:
      "How I turned raw historical stock data into readable technical analysis — moving averages, RSI, and clean candlestick charts.",
    category: "Projects",
    date: "2025-06-10",
    tags: ["Python", "Pandas", "Data Viz"],
    cover:
      "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?auto=format&fit=crop&w=1600&q=80",
    accent: "#22d3ee",
    content: [
      {
        type: "p",
        text: "QuantLens started with a simple frustration: reading stock data by eye is slow, and spotting trends across months of prices is exactly the kind of repetitive work a program should do for you.",
      },
      { type: "h2", text: "The pipeline" },
      {
        type: "p",
        text: "The flow is straightforward — download historical OHLCV data, compute indicators with Pandas and NumPy, then visualize everything in one place with mplfinance and Matplotlib.",
      },
      {
        type: "code",
        lang: "python",
        code: "# 50 and 200-day moving averages\ndf[\"SMA50\"] = df[\"Close\"].rolling(window=50).mean()\ndf[\"SMA200\"] = df[\"Close\"].rolling(window=200).mean()",
      },
      { type: "h2", text: "Indicators that actually help" },
      {
        type: "p",
        text: "I focused on a few well-understood signals rather than a wall of noise: 50-day and 200-day moving averages for trend direction, and RSI for momentum. Fewer, clearer indicators made the charts easier to read.",
      },
      { type: "h2", text: "The real lesson: clarity" },
      {
        type: "p",
        text: "The indicator math was the easy part. The hard part was composing a dense multi-panel chart — price, volume, and indicators — that stays legible. QuantLens taught me that in data visualization, clarity is the feature.",
      },
    ],
  },
  {
    slug: "why-i-learned-vanilla-first",
    title: "Why I built my portfolio with plain HTML, CSS, and JS first",
    excerpt:
      "Before reaching for a framework, I built DevSpace from scratch. Understanding the fundamentals made everything after it easier.",
    category: "Engineering",
    date: "2025-04-02",
    tags: ["HTML", "CSS", "JavaScript", "Fundamentals"],
    cover:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=1600&q=80",
    accent: "#8b5cf6",
    content: [
      {
        type: "p",
        text: "It's tempting to start every project with a framework. But for DevSpace — my first portfolio — I deliberately used plain HTML, CSS, and JavaScript. I wanted to understand the platform before abstracting over it.",
      },
      { type: "h2", text: "What building without a framework teaches you" },
      {
        type: "ul",
        items: [
          "The DOM: how the browser actually turns your markup into a live tree you can change.",
          "Layout: flexbox, grid, and media queries — the real mechanics of responsive design.",
          "State: what it means to manage UI state by hand, which is exactly what frameworks automate.",
        ],
      },
      { type: "h2", text: "Frameworks make more sense afterward" },
      {
        type: "p",
        text: "When I later picked up modern tooling, it clicked immediately — because I understood the problems those tools were solving. A framework is much easier to learn once you've felt the pain it removes.",
      },
      {
        type: "quote",
        text: "Learn the platform first. The abstractions make more sense when you know what they're hiding.",
      },
    ],
  },
];

/** Rough reading-time estimate from a post's text content. */
export function readingTime(post: BlogPost): number {
  const words = post.content
    .map((block) => {
      if (block.type === "ul") return block.items.join(" ");
      if (block.type === "code") return block.code;
      return "text" in block ? block.text : "";
    })
    .join(" ")
    .split(/\s+/)
    .filter(Boolean).length;
  return Math.max(1, Math.round(words / 200));
}

export const featuredPosts = posts.slice(0, 3);

export const categories = Array.from(new Set(posts.map((p) => p.category)));

export function getPost(slug: string): BlogPost | undefined {
  return posts.find((p) => p.slug === slug);
}

export function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

// Keep a stable reference to the block type for consumers.
export type { BlogBlock };
