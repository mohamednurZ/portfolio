import { ArrowDown } from "lucide-react";
import { Container } from "../components/ui/Container";
import { GithubIcon, LinkedinIcon } from "../components/icons";
import { site } from "../data/site";

function Wave() {
  // Two periods of a sine drawn as a scope trace; the track scrolls by one period.
  const d = "M0 60 C 75 0, 125 0, 200 60 S 325 120, 400 60 S 525 0, 600 60 S 725 120, 800 60";
  return (
    <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 overflow-hidden opacity-60 mask-fade-x" aria-hidden="true">
      <svg className="animate-wave h-full w-[200%]" viewBox="0 0 1600 120" preserveAspectRatio="none">
        <g fill="none" stroke="var(--color-accent)" strokeWidth="1.5">
          <path d={d} />
          <path d={d} transform="translate(800 0)" />
        </g>
        <g stroke="var(--color-border-strong)" strokeWidth="1">
          <line x1="0" y1="60" x2="1600" y2="60" strokeDasharray="2 8" />
        </g>
      </svg>
    </div>
  );
}

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden border-b border-border">
      <Container className="relative pb-44 pt-20 sm:pt-32">
        <p className="text-mono text-xs uppercase tracking-[0.2em] text-accent">
          Electrical Engineering • Hardware • Embedded
        </p>
        <h1 className="mt-6 max-w-4xl text-5xl font-semibold leading-[1.05] tracking-tight text-text sm:text-7xl">
          {site.name}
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
      </Container>
      <Wave />
    </section>
  );
}
