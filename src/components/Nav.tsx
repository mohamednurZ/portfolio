import { useState } from "react";
import { Moon, Sun } from "lucide-react";
import { Container } from "./ui/Container";
import { site } from "../data/site";

const LINKS = [
  { href: "#work", label: "Projects" },
  { href: "#experience", label: "Experience" },
  { href: "#about", label: "About" },
  { href: "#contact", label: "Contact" },
];

function useTheme() {
  const [theme, setTheme] = useState<"dark" | "light">(() =>
    document.documentElement.dataset.theme === "light" ? "light" : "dark"
  );
  function toggle() {
    const next = theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem("theme", next);
    } catch {
      /* storage unavailable */
    }
    setTheme(next);
  }
  return { theme, toggle };
}

export function Nav() {
  const { theme, toggle } = useTheme();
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
          <button
            type="button"
            onClick={toggle}
            aria-label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
            className="rounded-full border border-border-strong p-2 text-text-muted transition-colors hover:border-accent/60 hover:text-accent"
          >
            {theme === "dark" ? <Sun size={15} /> : <Moon size={15} />}
          </button>
        </nav>
      </Container>
    </header>
  );
}
