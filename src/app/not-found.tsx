import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Container } from "@/components/ui/Container";

export default function NotFound() {
  return (
    <Container className="flex min-h-[80svh] flex-col items-center justify-center text-center">
      <div className="bg-grid pointer-events-none absolute inset-0 -z-10 opacity-40" />
      <div className="font-mono text-sm tracking-widest text-accent">404</div>
      <h1 className="text-gradient mt-4 font-display text-6xl font-semibold">Lost in space</h1>
      <p className="mt-4 max-w-md text-silver">
        This page drifted out of orbit. Let&apos;s get you back to something solid.
      </p>
      <Link
        href="/"
        className="mt-8 inline-flex h-12 items-center gap-2 rounded-full bg-white px-7 text-sm font-medium text-black transition-transform hover:-translate-y-0.5"
      >
        <ArrowLeft className="h-4 w-4" />
        Back home
      </Link>
    </Container>
  );
}
