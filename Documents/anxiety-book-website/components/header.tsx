import { Button } from "@/components/ui/button";
import { BookOpen } from "lucide-react";
import Section from "./section";
import Link from "next/link";

export function Header() {
  return (
    <header className="fixed top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <Section className="flex h-16 items-center justify-between">
        <div className="flex items-center gap-2">
          <BookOpen className="h-6 w-6 text-primary" />
          <span className="text-lg font-semibold text-foreground hidden lg:block">
            O Problema da Ansiedade
          </span>
        </div>

        <nav className="hidden md:flex items-center gap-8">
          <a
            href="#sobre"
            className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
          >
            Sobre o Livro
          </a>
          <a
            href="#testemunhos"
            className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
          >
            Testemunhos
          </a>
          <a
            href="#autor"
            className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
          >
            Autor
          </a>
        </nav>

        <Link href={"https://sun.eduzz.com/R9JJ4X4Z9X"}>
        <Button className="bg-primary text-primary-foreground hover:bg-primary/90 rounded-full px-6">
          Comprar Agora
        </Button>
        </Link>
      </Section>
    </header>
  );
}
