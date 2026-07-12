"use client";

import { motion } from "framer-motion";
import { skillCategories } from "@/content/skills";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { EASE } from "@/lib/motion";

export function Skills() {
  return (
    <section id="skills" className="relative scroll-mt-24 py-28 sm:py-36">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-line to-transparent"
      />
      <Container>
        <SectionHeading
          index="02"
          eyebrow="Capabilities"
          title="A fundamentals-first toolkit."
          description="What I work with day to day — from core languages and algorithms to web development and data."
        />

        <div className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {skillCategories.map((category, i) => (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, ease: EASE.outExpo, delay: (i % 3) * 0.06 }}
            >
              <SpotlightCard className="h-full p-6">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-line bg-black/50 text-azure">
                    <category.icon className="h-5 w-5" />
                  </div>
                  <h3 className="font-display text-base font-semibold text-white">
                    {category.title}
                  </h3>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-slate">{category.description}</p>

                <ul className="mt-5 space-y-3">
                  {category.skills.map((skill) => (
                    <li key={skill.name}>
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-cool-gray">{skill.name}</span>
                        {typeof skill.level === "number" && (
                          <span className="font-mono text-xs text-muted">{skill.level}</span>
                        )}
                      </div>
                      {typeof skill.level === "number" && (
                        <div className="mt-1.5 h-1 overflow-hidden rounded-full bg-black/60">
                          <motion.div
                            className="h-full rounded-full bg-gradient-to-r from-azure to-violet"
                            initial={{ width: 0 }}
                            whileInView={{ width: `${skill.level}%` }}
                            viewport={{ once: true }}
                            transition={{ duration: 1, ease: EASE.outExpo, delay: 0.1 }}
                          />
                        </div>
                      )}
                    </li>
                  ))}
                </ul>
              </SpotlightCard>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}
