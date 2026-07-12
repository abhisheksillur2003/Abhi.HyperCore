import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowUpRight,
  Github,
  Target,
  Lightbulb,
  Boxes,
  AlertTriangle,
  Gauge,
  ShieldCheck,
  TrendingUp,
  Network,
  GraduationCap,
} from "lucide-react";
import { projects, getProject } from "@/content/projects";
import { site } from "@/content/site";
import { Container } from "@/components/ui/Container";
import { Tag } from "@/components/ui/Tag";
import { Reveal } from "@/components/motion/Reveal";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};

  return {
    title: project.title,
    description: project.tagline,
    openGraph: {
      title: `${project.title} · ${site.brand}`,
      description: project.tagline,
      images: [{ url: project.cover }],
    },
    twitter: {
      card: "summary_large_image",
      title: project.title,
      description: project.tagline,
      images: [project.cover],
    },
  };
}

const listBlocks = [
  { key: "challenges", title: "Engineering challenges", icon: AlertTriangle },
  { key: "performance", title: "Performance", icon: Gauge },
  { key: "security", title: "Security", icon: ShieldCheck },
  { key: "results", title: "Results", icon: TrendingUp },
] as const;

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  return (
    <article className="pb-28">
      {/* Hero */}
      <header className="relative overflow-hidden pt-28 pb-16 sm:pt-36">
        <div aria-hidden className="absolute inset-0 -z-10">
          <Image
            src={project.cover}
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover opacity-25"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-void/60 via-void/85 to-void" />
          <div
            className="absolute inset-0 opacity-30 mix-blend-soft-light"
            style={{
              background: `radial-gradient(ellipse at 50% 0%, ${project.accent}, transparent 60%)`,
            }}
          />
        </div>

        <Container>
          <Link
            href="/#work"
            className="inline-flex items-center gap-2 font-mono text-xs tracking-wide text-silver transition-colors hover:text-white"
          >
            <ArrowLeft className="h-4 w-4" />
            All work
          </Link>

          <div className="mt-8 flex items-center gap-3 font-mono text-xs tracking-widest uppercase">
            <span style={{ color: project.accent }}>{project.category}</span>
            <span className="h-px w-6 bg-line" />
            <span className="text-slate">{project.year}</span>
          </div>

          <h1 className="text-gradient mt-5 max-w-4xl font-display text-5xl leading-[1.02] font-semibold sm:text-6xl">
            {project.title}
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-silver">{project.tagline}</p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            {project.links.demo && (
              <a
                href={project.links.demo}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 items-center gap-2 rounded-full bg-white px-6 text-sm font-medium text-black transition-transform hover:-translate-y-0.5"
              >
                Live demo
                <ArrowUpRight className="h-4 w-4" />
              </a>
            )}
            {project.links.github && (
              <a
                href={project.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 items-center gap-2 rounded-full border border-line px-6 text-sm text-cool-gray transition-colors hover:border-slate-800 hover:text-white"
              >
                <Github className="h-4 w-4" />
                Source
              </a>
            )}
          </div>
        </Container>
      </header>

      <Container>
        {/* Metrics */}
        <div className="grid grid-cols-3 gap-px overflow-hidden rounded-2xl border border-line bg-line">
          {project.metrics.map((m) => (
            <div key={m.label} className="bg-carbon p-6 text-center sm:p-8">
              <div className="text-gradient-accent font-display text-3xl font-semibold sm:text-4xl">
                {m.value}
              </div>
              <div className="mt-1 font-mono text-xs tracking-wide text-slate">{m.label}</div>
            </div>
          ))}
        </div>

        {/* Cover */}
        <Reveal className="mt-12">
          <div className="relative aspect-[16/9] overflow-hidden rounded-3xl border border-line">
            <Image
              src={project.cover}
              alt={`${project.title} interface`}
              fill
              sizes="(max-width: 1024px) 100vw, 1024px"
              className="object-cover"
            />
          </div>
        </Reveal>

        {/* Body */}
        <div className="mt-16 grid gap-12 lg:grid-cols-[0.9fr_1.1fr]">
          <aside className="space-y-8 lg:sticky lg:top-24 lg:self-start">
            <div>
              <h2 className="font-mono text-xs tracking-widest text-slate uppercase">Stack</h2>
              <div className="mt-4 flex flex-wrap gap-2">
                {project.stack.map((t) => (
                  <Tag key={t}>{t}</Tag>
                ))}
              </div>
            </div>
            {project.scalability && (
              <div className="rounded-2xl border border-line bg-carbon/60 p-6">
                <div className="flex items-center gap-2 text-azure">
                  <Network className="h-4 w-4" />
                  <h2 className="font-mono text-xs tracking-widest uppercase">Scalability</h2>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-silver">{project.scalability}</p>
              </div>
            )}
          </aside>

          <div className="space-y-12">
            <Block icon={Target} title="The problem" body={project.problem} />
            <Block icon={Lightbulb} title="The solution" body={project.solution} />
            {project.architecture && (
              <Block icon={Boxes} title="Architecture" body={project.architecture} />
            )}

            {listBlocks.map((block) => {
              const items = project[block.key];
              if (!items || items.length === 0) return null;
              return (
                <ListBlock
                  key={block.key}
                  icon={block.icon}
                  title={block.title}
                  items={items}
                  accent={project.accent}
                />
              );
            })}

            {project.lessons && (
              <Block icon={GraduationCap} title="Lessons learned" body={project.lessons} />
            )}
          </div>
        </div>

        {/* Next / CTA */}
        <div className="mt-24 rounded-3xl border border-line bg-carbon/60 p-10 text-center">
          <h2 className="font-display text-3xl font-semibold text-white">
            Want to see the code or talk through it?
          </h2>
          <p className="mx-auto mt-3 max-w-md text-silver">
            Every project here comes with the full story. Reach out and I&apos;ll walk you through
            the decisions.
          </p>
          <div className="mt-8 flex justify-center gap-3">
            <Link
              href="/#contact"
              className="inline-flex h-12 items-center gap-2 rounded-full bg-white px-7 text-sm font-medium text-black transition-transform hover:-translate-y-0.5"
            >
              Get in touch
              <ArrowUpRight className="h-4 w-4" />
            </Link>
            <Link
              href="/#work"
              className="inline-flex h-12 items-center rounded-full border border-line px-6 text-sm text-cool-gray transition-colors hover:text-white"
            >
              More work
            </Link>
          </div>
        </div>
      </Container>
    </article>
  );
}

function Block({
  icon: Icon,
  title,
  body,
}: {
  icon: typeof Target;
  title: string;
  body: string;
}) {
  return (
    <Reveal>
      <section>
        <div className="flex items-center gap-3">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-line bg-black/50 text-azure">
            <Icon className="h-4.5 w-4.5" />
          </span>
          <h2 className="font-display text-xl font-semibold text-white">{title}</h2>
        </div>
        <p className="mt-4 text-base leading-relaxed text-cool-gray">{body}</p>
      </section>
    </Reveal>
  );
}

function ListBlock({
  icon: Icon,
  title,
  items,
  accent,
}: {
  icon: typeof Target;
  title: string;
  items: string[];
  accent: string;
}) {
  return (
    <Reveal>
      <section>
        <div className="flex items-center gap-3">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-line bg-black/50 text-azure">
            <Icon className="h-4.5 w-4.5" />
          </span>
          <h2 className="font-display text-xl font-semibold text-white">{title}</h2>
        </div>
        <ul className="mt-4 space-y-3">
          {items.map((item) => (
            <li key={item} className="flex gap-3 text-base leading-relaxed text-cool-gray">
              <span
                className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full"
                style={{ background: accent }}
              />
              {item}
            </li>
          ))}
        </ul>
      </section>
    </Reveal>
  );
}
