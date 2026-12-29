import { lazy, Suspense } from "react";
import { ArrowDown } from "lucide-react";
import { Container } from "../components/ui/Container";
import { GithubIcon, LinkedinIcon } from "../components/icons";
import { site } from "../data/site";

const BoardScene = lazy(() => import("../components/BoardScene").then((m) => ({ default: m.BoardScene })));

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden border-b border-border">
      <Container className="relative grid items-center gap-10 pb-16 pt-16 sm:pt-24 lg:grid-cols-[1.05fr_1fr] lg:pb-24">
        <div>
        <p className="text-mono text-xs uppercase tracking-[0.2em] text-accent">
          Electrical Engineering • Hardware • Embedded
        </p>
        <h1 className="mt-6 max-w-4xl text-5xl font-semibold leading-[1.05] tracking-tight text-text sm:text-7xl">
          {site.name.slice(0, -2)}
          <span className="text-accent">Z.</span>
          <span className="animate-blink ml-1 inline-block h-[0.8em] w-[0.08em] translate-y-[0.08em] bg-accent align-baseline" aria-hidden="true" />
        </h1>
        <p className="mt-7 max-w-2xl text-lg leading-relaxed text-text-muted sm:text-xl">
          I design hardware and write the firmware that runs on it: a 16-bit CPU on an FPGA, a
          drone flight controller PCB, and an AVR game console.
        </p>

        <div className="mt-9 flex flex-wrap items-center gap-3">
          <a
            href="#work"
            className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-bg transition-colors hover:bg-accent-strong"
          >
            See my work <ArrowDown size={15} />
          </a>
          <a
            href="#contact"
            className="rounded-full border border-border-strong px-5 py-2.5 text-sm text-text transition-colors hover:border-accent/60 hover:text-accent"
          >
            Get in touch
          </a>
          <a
            href={site.github}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="rounded-full border border-border-strong p-2.5 text-text-muted transition-colors hover:border-accent/60 hover:text-accent"
          >
            <GithubIcon size={18} />
          </a>
          <a
            href={site.linkedin}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            className="rounded-full border border-border-strong p-2.5 text-text-muted transition-colors hover:border-accent/60 hover:text-accent"
          >
            <LinkedinIcon size={18} />
          </a>
        </div>

        <dl className="mt-14 grid max-w-2xl grid-cols-2 gap-6 text-sm sm:grid-cols-3">
          <div>
            <dt className="text-mono text-[11px] uppercase tracking-wider text-text-dim">Studying</dt>
            <dd className="mt-1 text-text">Electrical Engineering (Co-op)</dd>
          </div>
          <div>
            <dt className="text-mono text-[11px] uppercase tracking-wider text-text-dim">School</dt>
            <dd className="mt-1 text-text">{site.university}</dd>
          </div>
          <div>
            <dt className="text-mono text-[11px] uppercase tracking-wider text-text-dim">Grad</dt>
            <dd className="mt-1 text-text">{site.gradYear}</dd>
          </div>
        </dl>
        </div>
        <div className="relative aspect-square w-full overflow-hidden rounded-2xl border border-border bg-bg-raised/60 lg:aspect-[4/5]">
          <div className="pointer-events-none absolute inset-0 bg-grid-fine opacity-40" aria-hidden="true" />
          <Suspense fallback={null}>
            <BoardScene />
          </Suspense>
        </div>
      </Container>
    </section>
  );
}
