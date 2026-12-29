import { Container } from "./ui/Container";
import { site } from "../data/site";

export function Footer() {
  return (
    <footer className="border-t border-border py-8">
      <Container className="flex items-center justify-between text-xs text-text-dim">
        <p>&copy; {new Date().getFullYear()} {site.name}</p>
        <a href="#top" className="hover:text-accent">Back to top ↑</a>
      </Container>
    </footer>
  );
}
