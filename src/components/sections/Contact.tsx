"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Check, Loader2, Send } from "lucide-react";
import { site } from "@/content/site";
import { contactSchema, type ContactInput } from "@/lib/contact-schema";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/motion/Reveal";
import { cn } from "@/lib/utils";
import { EASE } from "@/lib/motion";

type Status = "idle" | "loading" | "success" | "error";

const fieldClass =
  "w-full rounded-xl border border-line bg-black/40 px-4 py-3 text-sm text-white placeholder:text-muted transition-colors focus:border-accent focus:outline-none focus-visible:outline-none";

export function Contact() {
  const [status, setStatus] = useState<Status>("idle");
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactInput>({ resolver: zodResolver(contactSchema) });

  const onSubmit = async (data: ContactInput) => {
    setStatus("loading");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error("Request failed");
      setStatus("success");
      reset();
    } catch {
      setStatus("error");
    }
  };

  return (
    <section id="contact" className="relative scroll-mt-24 py-28 sm:py-36">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 mx-auto h-[30rem] max-w-4xl bg-[radial-gradient(ellipse_at_top,rgba(79,140,255,0.12),transparent_70%)]"
      />
      <Container>
        <div className="grid gap-14 lg:grid-cols-2">
          <div>
            <SectionHeading
              index="07"
              eyebrow="Contact"
              title="Let's build something exceptional."
              description="Have a project, a role, or a hard problem in mind? I read every message."
            />

            <div className="mt-10 space-y-4">
              <Reveal>
                <a
                  href={`mailto:${site.email}`}
                  className="group flex items-center justify-between rounded-2xl border border-line bg-carbon/60 p-5 transition-colors hover:border-slate-800"
                >
                  <div>
                    <div className="font-mono text-xs tracking-widest text-slate uppercase">
                      Email
                    </div>
                    <div className="mt-1 text-white">{site.email}</div>
                  </div>
                  <ArrowUpRight className="h-5 w-5 text-slate transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </a>
              </Reveal>

              <Reveal delay={0.05}>
                <div className="grid grid-cols-2 gap-4">
                  <div className="rounded-2xl border border-line bg-carbon/60 p-5">
                    <div className="font-mono text-xs tracking-widest text-slate uppercase">
                      Location
                    </div>
                    <div className="mt-1 text-white">{site.location}</div>
                  </div>
                  <div className="rounded-2xl border border-line bg-carbon/60 p-5">
                    <div className="font-mono text-xs tracking-widest text-slate uppercase">
                      Status
                    </div>
                    <div className="mt-1 flex items-center gap-2 text-white">
                      <span className="h-2 w-2 rounded-full bg-emerald-400" />
                      Available
                    </div>
                  </div>
                </div>
              </Reveal>

              <Reveal delay={0.1}>
                <div className="flex gap-2 pt-2">
                  {site.socials.map((social) => (
                    <a
                      key={social.label}
                      href={social.href}
                      target={social.href.startsWith("http") ? "_blank" : undefined}
                      rel="noopener noreferrer"
                      aria-label={social.label}
                      className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-line text-silver transition-all hover:border-slate-800 hover:text-white"
                    >
                      <social.icon className="h-4.5 w-4.5" />
                    </a>
                  ))}
                </div>
              </Reveal>
            </div>
          </div>

          {/* Form */}
          <Reveal delay={0.05}>
            <div className="glass relative rounded-3xl border border-line p-6 sm:p-8">
              <AnimatePresence mode="wait">
                {status === "success" ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.4, ease: EASE.outExpo }}
                    className="flex min-h-[24rem] flex-col items-center justify-center text-center"
                  >
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: "spring", stiffness: 200, damping: 14, delay: 0.1 }}
                      className="flex h-16 w-16 items-center justify-center rounded-full bg-accent/15 text-accent shadow-glow"
                    >
                      <Check className="h-8 w-8" />
                    </motion.div>
                    <h3 className="mt-6 font-display text-2xl font-semibold text-white">
                      Message sent
                    </h3>
                    <p className="mt-2 max-w-xs text-sm text-silver">
                      Thanks for reaching out — I&apos;ll get back to you shortly.
                    </p>
                    <button
                      onClick={() => setStatus("idle")}
                      className="mt-6 rounded-full border border-line px-5 py-2 text-sm text-cool-gray transition-colors hover:text-white"
                    >
                      Send another
                    </button>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={handleSubmit(onSubmit)}
                    noValidate
                    className="space-y-4"
                  >
                    {/* Honeypot */}
                    <input
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      aria-hidden
                      className="hidden"
                      {...register("company")}
                    />

                    <div className="grid gap-4 sm:grid-cols-2">
                      <Field label="Name" error={errors.name?.message}>
                        <input
                          className={fieldClass}
                          placeholder="Ada Lovelace"
                          suppressHydrationWarning
                          {...register("name")}
                        />
                      </Field>
                      <Field label="Email" error={errors.email?.message}>
                        <input
                          type="email"
                          className={fieldClass}
                          placeholder="you@company.com"
                          suppressHydrationWarning
                          {...register("email")}
                        />
                      </Field>
                    </div>

                    <Field label="Subject" error={errors.subject?.message}>
                      <input
                        className={fieldClass}
                        placeholder="A new AI platform"
                        suppressHydrationWarning
                        {...register("subject")}
                      />
                    </Field>

                    <Field label="Message" error={errors.message?.message}>
                      <textarea
                        rows={5}
                        className={cn(fieldClass, "resize-none")}
                        placeholder="Tell me about the problem you're solving…"
                        suppressHydrationWarning
                        {...register("message")}
                      />
                    </Field>

                    {status === "error" && (
                      <p className="text-sm text-red-400">
                        Something went wrong. Please email me directly at {site.email}.
                      </p>
                    )}

                    <button
                      type="submit"
                      disabled={status === "loading"}
                      className="group inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-white text-sm font-medium text-black transition-transform hover:-translate-y-0.5 disabled:opacity-60"
                    >
                      {status === "loading" ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" />
                          Sending…
                        </>
                      ) : (
                        <>
                          Send message
                          <Send className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                        </>
                      )}
                    </button>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}

function Field({
  label,
  error,
  children,
}: {
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="mb-1.5 block font-mono text-xs tracking-wide text-slate">{label}</span>
      {children}
      {error && <span className="mt-1 block text-xs text-red-400">{error}</span>}
    </label>
  );
}
