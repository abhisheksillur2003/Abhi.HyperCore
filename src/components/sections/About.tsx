import { Layers, Gauge, ShieldCheck, GitBranch } from "lucide-react";
import { site } from "@/content/site";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/motion/Reveal";
import { SpotlightCard } from "@/components/ui/SpotlightCard";

const principles = [
  {
    icon: Layers,
    title: "Fundamentals first",
    body: "Strong data structures and algorithms are the foundation of everything I build.",
  },
  {
    icon: Gauge,
    title: "Clean, readable code",
    body: "Code the next person can understand and build on — clarity over cleverness.",
  },
  {
    icon: ShieldCheck,
    title: "Problem-solving mindset",
    body: "Break hard problems into simple, efficient steps — then implement them well.",
  },
  {
    icon: GitBranch,
    title: "Always learning",
    body: "I build to learn. Every project stretches me toward the next level.",
  },
];

const stats = [
  { value: "150+", label: "Students mentored" },
  { value: "3", label: "Projects shipped" },
  { value: "3", label: "Certifications" },
  { value: "7.4", label: "CGPA / 10" },
];

export function About() {
  return (
    <section id="about" className="relative scroll-mt-24 py-28 sm:py-36">
      <Container>
        <SectionHeading
          index="01"
          eyebrow="About"
          title="I sweat the fundamentals so the software just works."
        />

        <div className="mt-16 grid gap-14 lg:grid-cols-[1.15fr_0.85fr]">
          <div className="space-y-6">
            {site.bio.map((paragraph, i) => (
              <Reveal key={i} delay={i * 0.05}>
                <p className="text-lg leading-relaxed text-cool-gray">{paragraph}</p>
              </Reveal>
            ))}

            <Reveal delay={0.1}>
              <div className="mt-8 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-4">
                {stats.map((stat) => (
                  <div key={stat.label} className="bg-carbon p-5">
                    <div className="text-gradient-accent font-display text-3xl font-semibold">
                      {stat.value}
                    </div>
                    <div className="mt-1 font-mono text-xs tracking-wide text-slate">
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
            {principles.map((p, i) => (
              <Reveal key={p.title} delay={i * 0.06}>
                <SpotlightCard className="h-full p-6">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-line bg-black/50 text-azure">
                    <p.icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 font-display text-lg font-semibold text-white">{p.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-silver">{p.body}</p>
                </SpotlightCard>
              </Reveal>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
