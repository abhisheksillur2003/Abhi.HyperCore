import type { Project } from "@/types/content";

/*
  PROJECTS — real projects from Abhishek's résumé.
  NOTE: `cover` images are thematic Unsplash placeholders. For the strongest
  impression, replace each with an actual screenshot of the project (drop the
  image in /public and point `cover` at it, e.g. "/quantlens.png").
  Add real GitHub/demo URLs in `links` where marked TODO.
*/

export const projects: Project[] = [
  {
    slug: "quantlens",
    title: "QuantLens",
    tagline: "A Python toolkit that turns raw stock data into readable technical analysis.",
    year: "2025",
    category: "Data / Python",
    featured: true,
    cover:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1600&q=80",
    accent: "#22d3ee",
    stack: ["Python", "Pandas", "NumPy", "Matplotlib", "mplfinance"],
    problem:
      "Reading raw stock market data by eye is slow and error-prone. Spotting trend direction and momentum across months of prices means manually tracking averages and indicators — exactly the kind of repetitive analysis a program should do.",
    solution:
      "A Python project that downloads historical market data and turns it into clear technical analysis — moving averages, RSI, and annotated multi-panel candlestick charts that combine price, volume, and indicators in a single view.",
    architecture:
      "A straightforward data pipeline: fetch historical OHLCV data, compute indicators with Pandas and NumPy, then render multi-panel candlestick charts with mplfinance and Matplotlib — price action on top, volume and technical indicators below.",
    challenges: [
      "Cleaning and aligning real historical market data for time-series analysis.",
      "Implementing indicator math correctly — moving-average windows and RSI.",
      "Composing a dense multi-panel chart that stays readable, not cluttered.",
    ],
    results: [
      "Computes 50-day and 200-day moving averages and RSI for any ticker.",
      "Produces multi-panel candlestick charts integrating price, volume, and indicators.",
      "Turned a manual, spreadsheet-style task into a repeatable script.",
    ],
    lessons:
      "The hard part wasn't the indicator math — it was making the signal legible at a glance. This project taught me how much clarity matters in data visualization.",
    metrics: [
      { label: "Indicators", value: "3" },
      { label: "Day MAs", value: "50/200" },
      { label: "Built with", value: "Python" },
    ],
    // TODO: point at the exact repo when available
    links: { github: "https://github.com/abhisheksillur2003" },
  },
  {
    slug: "devspace",
    title: "DevSpace",
    tagline: "A responsive personal portfolio, built from scratch with vanilla web fundamentals.",
    year: "2025",
    category: "Web Development",
    featured: true,
    cover:
      "https://images.unsplash.com/photo-1547658719-da2b51169166?auto=format&fit=crop&w=1600&q=80",
    accent: "#8b5cf6",
    stack: ["HTML", "CSS", "JavaScript"],
    problem:
      "I needed a fast, responsive place to showcase my projects, skills, and experience — and I wanted to build it from scratch to prove I understand the fundamentals of the web, not just a framework.",
    solution:
      "A responsive personal portfolio built with plain HTML, CSS, and JavaScript, featuring interactive UI components and smooth navigation that works cleanly across screen sizes.",
    architecture:
      "Semantic HTML for structure, modern CSS (flexbox, grid, and media queries) for responsive layout, and vanilla JavaScript for dynamic content rendering and smooth in-page navigation.",
    challenges: [
      "Making layouts adapt cleanly across mobile, tablet, and desktop.",
      "Adding interactivity and smooth navigation without any framework.",
      "Keeping plain HTML/CSS/JS organized and maintainable.",
    ],
    results: [
      "Fully responsive across mobile, tablet, and desktop.",
      "Interactive components and smooth navigation in vanilla JavaScript.",
      "A clean, framework-free codebase I fully understand end to end.",
    ],
    lessons:
      "Building without a framework forced me to really learn the DOM, layout, and state — which made me a much stronger engineer when I later picked up modern tools.",
    metrics: [
      { label: "Responsive", value: "100%" },
      { label: "Core sections", value: "3" },
      { label: "JavaScript", value: "Vanilla" },
    ],
    // TODO: point at the exact repo when available
    links: { github: "https://github.com/abhisheksillur2003" },
  },
];

export const featuredProjects = projects.filter((p) => p.featured);

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}
