"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Download, MousePointer2 } from "lucide-react";
import { site } from "@/content/site";
import { Container } from "@/components/ui/Container";
import { Badge } from "@/components/ui/Badge";
import { Magnetic } from "@/components/motion/Magnetic";
import { HeroCanvas } from "@/components/three/HeroCanvas";
import { EASE } from "@/lib/motion";
import { assetPath } from "@/lib/asset";

function RotatingRole() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setIndex((i) => (i + 1) % site.roles.length);
    }, 2600);
    return () => clearInterval(id);
  }, []);

  return (
    <span className="relative inline-flex h-[1.15em] overflow-hidden align-bottom">
      <AnimatePresence mode="wait">
        <motion.span
          key={site.roles[index]}
          initial={{ y: "100%", opacity: 0 }}
          animate={{ y: "0%", opacity: 1 }}
          exit={{ y: "-100%", opacity: 0 }}
          transition={{ duration: 0.5, ease: EASE.outExpo }}
          className="text-gradient-accent whitespace-nowrap"
        >
          {site.roles[index]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.09, delayChildren: 0.2 } },
};
const item = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: EASE.outExpo } },
};

export function Hero() {
  return (
    <section id="top" className="relative min-h-screen min-h-[100svh] overflow-hidden">
      {/* 3D / fallback background */}
      <div className="absolute inset-0">
        <HeroCanvas />
      </div>

      {/* Ambient layers */}
      <div aria-hidden className="bg-grid pointer-events-none absolute inset-0 opacity-60" />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_30%,var(--color-void)_78%)]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 h-64 bg-gradient-to-b from-transparent to-void"
      />

      <Container className="relative flex min-h-screen flex-col justify-center pt-28 pb-24 min-h-[100svh]">
        <motion.div variants={container} initial="hidden" animate="visible" className="max-w-4xl">
          <motion.div variants={item}>
            <Badge dot>{site.availability}</Badge>
          </motion.div>

          <motion.h1
            variants={item}
            className="mt-7 font-display text-[1.9rem] leading-[1.05] font-semibold tracking-tight xs:text-4xl sm:text-5xl lg:text-6xl"
          >
            <span className="mb-3 block text-2xl font-normal text-silver sm:text-3xl">
              Hi, I&apos;m {site.name.split(" ")[0]} —
            </span>
            <span className="block">
              <RotatingRole />
            </span>
          </motion.h1>

          <motion.p
            variants={item}
            className="mt-8 max-w-2xl text-base leading-relaxed text-silver sm:text-lg"
          >
            {site.valueProp}
          </motion.p>

          <motion.div variants={item} className="mt-10 flex flex-wrap items-center gap-3">
            <Magnetic strength={0.3}>
              <a
                href="#work"
                className="group inline-flex h-12 items-center gap-2 rounded-full bg-white px-7 text-sm font-medium text-black transition-transform hover:-translate-y-0.5"
              >
                View selected work
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
            </Magnetic>
            <Magnetic strength={0.3}>
              <a
                href={assetPath(site.resumeUrl)}
                className="inline-flex h-12 items-center gap-2 rounded-full border border-line px-6 text-sm font-medium text-cool-gray transition-colors hover:border-slate-800 hover:text-white"
              >
                <Download className="h-4 w-4" />
                Résumé
              </a>
            </Magnetic>
          </motion.div>

          <motion.div variants={item} className="mt-12 flex items-center gap-5">
            <span className="font-mono text-xs tracking-widest text-slate uppercase">Connect</span>
            <span className="h-px w-8 bg-line" />
            <div className="flex items-center gap-1">
              {site.socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target={social.href.startsWith("http") ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full text-silver transition-all hover:bg-graphite/60 hover:text-white"
                >
                  <social.icon className="h-4.5 w-4.5" />
                </a>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </Container>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 0.8 }}
        className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 sm:flex"
      >
        <div className="flex h-9 w-5 items-start justify-center rounded-full border border-line p-1">
          <span className="h-2 w-0.5 rounded-full bg-silver [animation:scroll-hint_1.8s_ease-in-out_infinite]" />
        </div>
        <MousePointer2 className="h-3 w-3 text-slate" />
      </motion.div>
    </section>
  );
}
