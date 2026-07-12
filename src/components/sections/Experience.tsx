"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus, GraduationCap, BadgeCheck } from "lucide-react";
import { experience, education, certifications } from "@/content/experience";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/motion/Reveal";
import { Tag } from "@/components/ui/Tag";
import { cn } from "@/lib/utils";
import { EASE } from "@/lib/motion";

export function Experience() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="experience" className="relative scroll-mt-24 py-28 sm:py-36">
      <Container>
        <SectionHeading
          index="04"
          eyebrow="Experience"
          title="Where I've worked, studied, and grown."
        />

        <div className="mt-16 grid gap-16 lg:grid-cols-[1.4fr_0.6fr]">
          {/* Timeline */}
          <div className="relative">
            <div
              aria-hidden
              className="absolute top-2 bottom-2 left-[7px] w-px bg-gradient-to-b from-line via-line to-transparent"
            />
            <ul className="space-y-4">
              {experience.map((item, i) => {
                const isOpen = open === i;
                return (
                  <Reveal key={item.company} delay={i * 0.05} as="li">
                    <div className="relative pl-10">
                      <span
                        className={cn(
                          "absolute top-6 left-0 h-3.5 w-3.5 rounded-full border-2 transition-colors duration-300",
                          isOpen
                            ? "border-accent bg-accent shadow-glow"
                            : "border-slate-800 bg-carbon",
                        )}
                      />
                      <button
                        onClick={() => setOpen(isOpen ? null : i)}
                        aria-expanded={isOpen}
                        className="w-full rounded-2xl border border-line bg-carbon/60 p-6 text-left transition-colors duration-300 hover:border-slate-800"
                      >
                        <div className="flex items-start justify-between gap-4">
                          <div>
                            <div className="font-mono text-xs tracking-wide text-slate">
                              {item.period} · {item.location}
                            </div>
                            <h3 className="mt-2 font-display text-xl font-semibold text-white">
                              {item.role}
                            </h3>
                            <div className="text-sm text-azure">{item.company}</div>
                          </div>
                          <span
                            className={cn(
                              "mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-line text-silver transition-transform duration-300",
                              isOpen && "rotate-45",
                            )}
                          >
                            <Plus className="h-4 w-4" />
                          </span>
                        </div>

                        <AnimatePresence initial={false}>
                          {isOpen && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: "auto", opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.4, ease: EASE.outExpo }}
                              className="overflow-hidden"
                            >
                              <p className="pt-5 text-sm leading-relaxed text-cool-gray">
                                {item.summary}
                              </p>
                              <ul className="mt-4 space-y-2">
                                {item.achievements.map((a) => (
                                  <li key={a} className="flex gap-3 text-sm text-silver">
                                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" />
                                    {a}
                                  </li>
                                ))}
                              </ul>
                              <div className="mt-5 flex flex-wrap gap-2">
                                {item.stack.map((t) => (
                                  <Tag key={t}>{t}</Tag>
                                ))}
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </button>
                    </div>
                  </Reveal>
                );
              })}
            </ul>
          </div>

          {/* Education */}
          <div>
            <Reveal>
              <div className="mb-5 flex items-center gap-2 font-mono text-xs tracking-widest text-slate uppercase">
                <GraduationCap className="h-4 w-4 text-azure" />
                Education
              </div>
            </Reveal>
            <div className="space-y-4">
              {education.map((edu, i) => (
                <Reveal key={edu.institution} delay={i * 0.05}>
                  <div className="rounded-2xl border border-line bg-carbon/60 p-6">
                    <div className="font-mono text-xs text-slate">{edu.period}</div>
                    <h3 className="mt-2 font-display text-lg font-semibold text-white">
                      {edu.degree}
                    </h3>
                    <div className="text-sm text-azure">{edu.institution}</div>
                    <p className="mt-3 text-sm leading-relaxed text-silver">{edu.details}</p>
                    <ul className="mt-4 space-y-2">
                      {edu.achievements.map((a) => (
                        <li key={a} className="flex gap-3 text-sm text-cool-gray">
                          <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-violet" />
                          {a}
                        </li>
                      ))}
                    </ul>
                  </div>
                </Reveal>
              ))}
            </div>

            {/* Certifications */}
            <Reveal delay={0.05}>
              <div className="mt-8 mb-5 flex items-center gap-2 font-mono text-xs tracking-widest text-slate uppercase">
                <BadgeCheck className="h-4 w-4 text-azure" />
                Certifications
              </div>
            </Reveal>
            <div className="space-y-3">
              {certifications.map((cert, i) => (
                <Reveal key={cert.title} delay={i * 0.05}>
                  <div className="flex items-center justify-between rounded-xl border border-line bg-carbon/60 px-5 py-4">
                    <div>
                      <div className="text-sm font-medium text-white">{cert.title}</div>
                      <div className="font-mono text-xs text-slate">{cert.issuer}</div>
                    </div>
                    <span className="font-mono text-xs text-azure">{cert.year}</span>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
