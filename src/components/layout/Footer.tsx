import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { site } from "@/content/site";
import { Container } from "@/components/ui/Container";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative border-t border-line bg-black">
      <Container className="py-16">
        <div className="flex flex-col gap-12 lg:flex-row lg:justify-between">
          <div className="max-w-sm">
            <Link href="#top" className="font-display text-lg font-semibold tracking-tight">
              <span className="text-white">{site.brandParts.mark}</span>
              <span className="text-slate">.</span>
              <span className="text-gradient-accent">{site.brandParts.core}</span>
            </Link>
            <p className="mt-4 text-sm leading-relaxed text-silver">{site.valueProp}</p>
            <p className="mt-6 font-mono text-xs text-slate">{site.location}</p>
          </div>

          <div className="grid grid-cols-2 gap-10 sm:grid-cols-3">
            <div>
              <h3 className="font-mono text-xs tracking-widest text-slate uppercase">Navigate</h3>
              <ul className="mt-4 space-y-3">
                {site.nav.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-sm text-cool-gray transition-colors hover:text-white"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-mono text-xs tracking-widest text-slate uppercase">Connect</h3>
              <ul className="mt-4 space-y-3">
                {site.socials.map((social) => (
                  <li key={social.label}>
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex items-center gap-1.5 text-sm text-cool-gray transition-colors hover:text-white"
                    >
                      {social.label}
                      <ArrowUpRight className="h-3.5 w-3.5 text-slate transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-mono text-xs tracking-widest text-slate uppercase">Get in touch</h3>
              <ul className="mt-4 space-y-3">
                <li>
                  <a
                    href={`mailto:${site.email}`}
                    className="text-sm text-cool-gray transition-colors hover:text-white"
                  >
                    {site.email}
                  </a>
                </li>
                <li>
                  <a
                    href={site.resumeUrl}
                    className="text-sm text-cool-gray transition-colors hover:text-white"
                  >
                    Download résumé
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-line pt-8 sm:flex-row sm:items-center">
          <p className="font-mono text-xs text-slate">
            © {year} {site.name}. Engineered with precision.
          </p>
          <p className="font-mono text-xs text-slate">
            Built with Next.js · React · Three.js · Tailwind
          </p>
        </div>
      </Container>
    </footer>
  );
}
