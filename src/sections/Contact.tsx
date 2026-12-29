import { Container } from "../components/ui/Container";
import { GithubIcon, LinkedinIcon } from "../components/icons";
import { site } from "../data/site";

export function Contact() {
  return (
    <section id="contact" className="scroll-mt-14 py-24 sm:py-32">
      <Container>
        <h2 className="text-5xl font-semibold tracking-tight text-text sm:text-7xl">Say hello.</h2>
        <p className="mt-6 max-w-xl text-lg text-text-muted">
          Hiring, or want to talk hardware, embedded systems, CPU design, or PCB layout? Send a note.
        </p>
        <a
          href={`mailto:${site.email}`}
          className="mt-8 inline-block break-all text-2xl text-accent underline decoration-accent/30 underline-offset-8 transition-colors hover:decoration-accent sm:text-3xl"
        >
          {site.email}
        </a>
        <div className="mt-10 flex gap-3">
          <a
            href={site.linkedin}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-border-strong px-5 py-2.5 text-sm text-text transition-colors hover:border-accent/60 hover:text-accent"
          >
            <LinkedinIcon size={16} /> LinkedIn
          </a>
          <a
            href={site.github}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-border-strong px-5 py-2.5 text-sm text-text transition-colors hover:border-accent/60 hover:text-accent"
          >
            <GithubIcon size={16} /> GitHub
          </a>
        </div>
      </Container>
    </section>
  );
}
