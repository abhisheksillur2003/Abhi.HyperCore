import { services } from "@/content/services";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/motion/Reveal";
import { SpotlightCard } from "@/components/ui/SpotlightCard";

export function Services() {
  return (
    <section id="services" className="relative scroll-mt-24 py-28 sm:py-36">
      <Container>
        <SectionHeading
          index="05"
          eyebrow="What I Do"
          title="How I can add value."
          description="The things I can build and help with today — grounded in real projects and fundamentals."
        />

        <div className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service, i) => (
            <Reveal key={service.title} delay={(i % 4) * 0.05}>
              <SpotlightCard className="flex h-full flex-col p-6">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-line bg-black/50 text-azure">
                  <service.icon className="h-5 w-5" />
                </div>
                <h3 className="mt-5 font-display text-lg font-semibold text-white">
                  {service.title}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-silver">
                  {service.description}
                </p>
                <ul className="mt-5 space-y-2 border-t border-line pt-5">
                  {service.deliverables.map((d) => (
                    <li key={d} className="flex items-center gap-2 font-mono text-xs text-slate">
                      <span className="h-1 w-1 rounded-full bg-azure" />
                      {d}
                    </li>
                  ))}
                </ul>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
