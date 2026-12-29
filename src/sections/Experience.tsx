import { Container } from "../components/ui/Container";
import { useReveal } from "../lib/useReveal";
import { timeline, recognition } from "../data/experience";

export function Experience() {
  const ref = useReveal<HTMLDivElement>();
  return (
    <section id="experience" className="scroll-mt-14 border-b border-border py-20 sm:py-28">
      <Container>
        <h2 className="text-3xl font-semibold tracking-tight text-text sm:text-4xl">Experience</h2>
        <div ref={ref} className="reveal mt-12 grid gap-16 md:grid-cols-12">
          <ol className="md:col-span-7">
            {timeline.map((e) => (
              <li
                key={e.title + e.period}
                className="grid gap-1 border-t border-border py-6 sm:grid-cols-[10rem_1fr] sm:gap-8"
              >
                <span className="text-mono text-xs uppercase tracking-wider text-text-dim sm:pt-1">
                  {e.period}
                </span>
                <div>
                  <h3 className="font-semibold text-text">{e.title}</h3>
                  <p className="text-sm text-accent">{e.place}</p>
                  {e.detail && (
                    <p className="mt-2 text-sm leading-relaxed text-text-muted">{e.detail}</p>
                  )}
                </div>
              </li>
            ))}
          </ol>

          <div className="md:col-span-5">
            <h3 className="text-mono text-xs uppercase tracking-wider text-text-dim">
              Awards and certifications
            </h3>
            <ul className="mt-4">
              {recognition.map((r) => (
                <li key={r.title} className="flex items-baseline justify-between gap-4 border-t border-border py-3">
                  <div>
                    <p className="text-sm text-text">{r.title}</p>
                    <p className="text-xs text-text-dim">{r.place}</p>
                  </div>
                  <span className="text-mono shrink-0 text-xs text-text-dim">{r.period}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Container>
    </section>
  );
}
