import { Container } from "./ui/Container";
import { site } from "../data/site";

const LINKS = [
  { href: "#work", label: "Work" },
  { href: "#experience", label: "Experience" },
  { href: "#about", label: "About" },
  { href: "#contact", label: "Contact" },
];

export function Nav() {
  return (
    <header className="sticky top-0 z-40 border-b border-border/70 bg-bg/80 backdrop-blur">
      <Container className="flex h-14 items-center justify-between">
        <a href="#top" className="text-sm font-semibold tracking-tight text-text hover:text-accent">
          {site.name}
        </a>
        <nav className="flex items-center gap-4 sm:gap-7" aria-label="Primary">
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className={
                "text-sm text-text-muted transition-colors hover:text-accent " +
                (l.href === "#about" || l.href === "#experience" ? "hidden sm:inline" : "")
              }
            >
              {l.label}
            </a>
          ))}
        </nav>
      </Container>
    </header>
  );
}
