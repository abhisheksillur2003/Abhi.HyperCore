import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Github } from "lucide-react";
import { featuredProjects } from "@/content/projects";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/motion/Reveal";
import { Tag } from "@/components/ui/Tag";

export function Projects() {
  return (
    <section id="work" className="relative scroll-mt-24 py-28 sm:py-36">
      <Container>
        <SectionHeading
          index="03"
          eyebrow="Selected Work"
          title="Things I've built, end to end."
          description="Projects where I went from an idea to working software — and learned a lot on the way."
        />

        <div className="mt-16 space-y-6">
          {featuredProjects.map((project, i) => (
            <Reveal key={project.slug} delay={0.04}>
              <Link
                href={`/projects/${project.slug}`}
                className="group relative block overflow-hidden rounded-3xl border border-line bg-carbon transition-colors duration-500 hover:border-slate-800"
              >
                <div className="grid grid-cols-1 items-stretch gap-0 lg:grid-cols-2">
                  {/* Media */}
                  <div
                    className={`relative aspect-[16/10] overflow-hidden lg:aspect-auto ${
                      i % 2 === 1 ? "lg:order-2" : ""
                    }`}
                  >
                    <Image
                      src={project.cover}
                      alt={`${project.title} — ${project.tagline}`}
                      fill
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-carbon via-carbon/20 to-transparent lg:bg-gradient-to-r" />
                    <div
                      className="absolute inset-0 opacity-40 mix-blend-soft-light"
                      style={{
                        background: `radial-gradient(circle at 30% 30%, ${project.accent}, transparent 60%)`,
                      }}
                    />
                  </div>

                  {/* Content */}
                  <div className="flex flex-col justify-between gap-8 p-8 sm:p-10">
                    <div>
                      <div className="flex items-center gap-3 font-mono text-xs tracking-widest text-slate uppercase">
                        <span style={{ color: project.accent }}>{project.category}</span>
                        <span className="h-px w-6 bg-line" />
                        <span>{project.year}</span>
                      </div>
                      <h3 className="mt-5 font-display text-3xl font-semibold text-white sm:text-4xl">
                        {project.title}
                      </h3>
                      <p className="mt-4 max-w-md text-base leading-relaxed text-silver">
                        {project.tagline}
                      </p>

                      <div className="mt-6 flex flex-wrap gap-2">
                        {project.stack.slice(0, 5).map((tech) => (
                          <Tag key={tech}>{tech}</Tag>
                        ))}
                        {project.stack.length > 5 && (
                          <Tag>+{project.stack.length - 5}</Tag>
                        )}
                      </div>
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="flex gap-6">
                        {project.metrics.slice(0, 3).map((m) => (
                          <div key={m.label}>
                            <div className="font-display text-xl font-semibold text-white">
                              {m.value}
                            </div>
                            <div className="font-mono text-[0.7rem] tracking-wide text-slate">
                              {m.label}
                            </div>
                          </div>
                        ))}
                      </div>

                      <span className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-line text-white transition-all duration-300 group-hover:bg-white group-hover:text-black">
                        <ArrowUpRight className="h-5 w-5" />
                      </span>
                    </div>
                  </div>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-12 flex justify-center">
          <a
            href="https://github.com/abhisheksillur2003"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-line px-6 py-3 text-sm text-cool-gray transition-colors hover:border-slate-800 hover:text-white"
          >
            <Github className="h-4 w-4" />
            More on GitHub
          </a>
        </Reveal>
      </Container>
    </section>
  );
}
