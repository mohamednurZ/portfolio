import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { Container } from "../components/ui/Container";
import { ProjectModal } from "../components/ProjectModal";
import { useReveal } from "../lib/useReveal";
import { projects, type Project } from "../data/projects";

const shown = projects.filter((p) => p.status !== "coming-soon");

function Row({ project, index, onOpen }: { project: Project; index: number; onOpen: (p: Project) => void }) {
  const ref = useReveal<HTMLElement>();
  const image = project.images?.[0];
  const flip = index % 2 === 1;
  return (
    <article ref={ref} className="reveal grid items-center gap-8 border-t border-border py-12 md:grid-cols-12 md:gap-12 md:py-16">
      <div className={"md:col-span-6 " + (flip ? "md:order-2" : "")}>
        <p className="text-mono text-sm text-accent">{String(index + 1).padStart(2, "0")}</p>
        <h3 className="mt-3 text-2xl font-semibold tracking-tight text-text sm:text-3xl">
          <button type="button" onClick={() => onOpen(project)} className="text-left hover:text-accent">
            {project.name}
          </button>
        </h3>
        <p className="mt-4 max-w-md leading-relaxed text-text-muted">{project.oneLiner}</p>
        <dl className="mt-6 grid max-w-md grid-cols-[auto_1fr] gap-x-6 gap-y-2 text-sm">
          <dt className="text-mono text-[11px] uppercase tracking-wider text-text-dim">Type</dt>
          <dd className="text-text-muted">{project.tagline}</dd>
          <dt className="text-mono text-[11px] uppercase tracking-wider text-text-dim">Built with</dt>
          <dd className="text-text-muted">{project.software.slice(0, 3).join(", ")}</dd>
        </dl>
        <div className="mt-7 flex items-center gap-5 text-sm">
          <button
            type="button"
            onClick={() => onOpen(project)}
            className="font-medium text-text transition-colors hover:text-accent"
          >
            Details →
          </button>
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 text-text-muted transition-colors hover:text-accent"
            >
              Source <ArrowUpRight size={14} />
            </a>
          )}
        </div>
      </div>
      <button
        type="button"
        onClick={() => onOpen(project)}
        aria-label={`Open ${project.name} details`}
        className={"group md:col-span-6 " + (flip ? "md:order-1" : "")}
      >
        {image && (
          <div className="overflow-hidden rounded-xl border border-border bg-bg-panel transition-colors group-hover:border-accent/50">
            <img
              src={image.src}
              alt={image.alt}
              loading="lazy"
              decoding="async"
              className="aspect-[16/10] w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
            />
          </div>
        )}
      </button>
    </article>
  );
}

export function Projects() {
  const [active, setActive] = useState<Project | null>(null);
  return (
    <section id="work" className="scroll-mt-14 border-b border-border py-20 sm:py-28">
      <Container>
        <h2 className="text-3xl font-semibold tracking-tight text-text sm:text-4xl">Selected work</h2>
        <p className="mt-3 max-w-xl text-text-muted">Hardware and firmware, with measured numbers.</p>
        <div className="mt-12">
          {shown.map((p, i) => (
            <Row key={p.slug} project={p} index={i} onOpen={setActive} />
          ))}
        </div>
      </Container>
      {active && <ProjectModal project={active} onClose={() => setActive(null)} />}
    </section>
  );
}
