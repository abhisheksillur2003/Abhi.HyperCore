"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { site } from "@/content/site";
import { cn } from "@/lib/utils";
import { Magnetic } from "@/components/motion/Magnetic";
import { ThemeToggle } from "@/components/ui/ThemeToggle";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div
        className={cn(
          "mx-auto flex h-16 max-w-[80rem] items-center justify-between px-5 transition-all duration-500 sm:px-8 lg:px-12",
          scrolled && "h-14",
        )}
      >
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className={cn(
            "flex w-full items-center justify-between rounded-full border border-transparent px-4 py-2 transition-all duration-500",
            scrolled && "glass border-line shadow-md",
          )}
        >
          <Magnetic strength={0.25}>
            <Link
              href="#top"
              className="flex items-center gap-2 font-display text-sm font-semibold tracking-tight"
            >
              <span className="text-white">{site.brandParts.mark}</span>
              <span className="text-slate">.</span>
              <span className="text-gradient-accent">{site.brandParts.core}</span>
            </Link>
          </Magnetic>

          <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
            {site.nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-full px-3.5 py-2 text-sm text-silver transition-colors hover:bg-graphite/60 hover:text-white"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <ThemeToggle />

            <Magnetic strength={0.3}>
              <Link
                href="#contact"
                className="hidden items-center gap-1.5 rounded-full bg-white px-4 py-2 text-sm font-medium text-black transition-transform hover:-translate-y-0.5 lg:inline-flex"
              >
                Let&apos;s talk
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </Magnetic>

            <button
              className="inline-flex h-9 w-9 items-center justify-center rounded-full text-white lg:hidden"
              onClick={() => setOpen((v) => !v)}
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </motion.div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            key="mobile-menu"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25 }}
            className="glass mx-4 mt-2 rounded-2xl border border-line p-4 lg:hidden"
            aria-label="Mobile"
          >
            <ul className="flex flex-col">
              {site.nav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="flex items-center justify-between rounded-xl px-4 py-3 text-base text-cool-gray transition-colors hover:bg-graphite/60 hover:text-white"
                  >
                    {item.label}
                    <ArrowUpRight className="h-4 w-4 text-slate" />
                  </Link>
                </li>
              ))}
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
