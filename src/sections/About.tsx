import { Container } from "../components/ui/Container";
import { useReveal } from "../lib/useReveal";
import { skillCategories } from "../data/skills";

const names = (title: string) =>
  skillCategories
    .find((c) => c.title === title)
    ?.skills.map((s) => s.name)
    .join(" • ") ?? "";

const FACTS = [
  { label: "Into", value: "CPU architecture, digital and ASIC design, PCB design, electronics, sensors and signal acquisition" },
  { label: "Hardware", value: names("Hardware & Lab") },
  { label: "Code", value: names("Embedded / Programming") },
  { label: "Tools", value: names("Engineering Tools") },
];

export function About() {
  const ref = useReveal<HTMLDivElement>();
  return (
    <section id="about" className="scroll-mt-14 border-b border-border py-20 sm:py-28">
      <Container>
        <h2 className="text-3xl font-semibold tracking-tight text-text sm:text-4xl">About</h2>
        <div ref={ref} className="reveal mt-12 grid gap-12 md:grid-cols-12">
          <p className="text-xl leading-relaxed text-text md:col-span-5">
            I like the moment a design leaves the screen and does something real: a signal on a
            scope, a byte on a UART line, a board that powers up.
          </p>
          <dl className="md:col-span-7">
            {FACTS.map((f) => (
              <div key={f.label} className="grid gap-1 border-t border-border py-5 sm:grid-cols-[7rem_1fr] sm:gap-6">
                <dt className="text-mono text-xs uppercase tracking-wider text-text-dim sm:pt-0.5">{f.label}</dt>
                <dd className="text-sm leading-relaxed text-text-muted">{f.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </Container>
    </section>
  );
}
