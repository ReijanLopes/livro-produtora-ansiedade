import { Button } from "@/components/ui/button";
import { Check } from "lucide-react";
import Link from "next/link";

import book from "@/public/images/MCHP-ANSIEDADE.png"
import Image from "next/image";

export function HeroSection() {
  return (
    <section className="container flex flex-col justify-center min-h-screen">
      <div className="grid md:grid-cols-2 flex-rev gap-8 lg:gap-12 items-center mt-20 lg:mt-0">
        <div className="space-y-8 order-2 md:order-1">
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground leading-tight text-balance">
            O Problema da Ansiedade –{" "}
            <span className="text-primary">
              Transforme o Peso em Paz
            </span>
          </h1>

          <p className="text-lg text-muted-foreground leading-relaxed">
            Um guia prático e emocional para vencer a ansiedade sem culpa, medo
            ou vergonha.
          </p>

          <ul className="space-y-3 hidden lg:block">
            {[
              "Você não está sozinho",
              "A ansiedade não é um monstro",
              "Buscar ajuda é um ato de coragem e fé",
              "Entrega em todo o Brasil",
            ].map((item) => (
              <li key={item} className="flex items-center gap-3">
                <div className="flex-shrink-0 w-5 h-5 rounded-full bg-primary/20 flex items-center justify-center">
                  <Check className="h-3 w-3 text-primary" />
                </div>
                <span className="text-foreground">{item}</span>
              </li>
            ))}
          </ul>

          <div className="flex flex-wrap gap-4">
            <Link href={"https://sun.eduzz.com/R9JJ4X4Z9X"}>
              <Button
                size="lg"
                className="bg-primary text-primary-foreground hover:bg-primary/90 rounded-full px-8"
              >
                Quero meu livro
              </Button>
            </Link>
            <Link href={"/#synopsis"}>
            <Button
              size="lg"
              variant="outline"
              className="rounded-full px-8 border-primary text-primary hover:bg-primary/5 bg-transparent"
            >
              Ler sinopse
            </Button>
            </Link>
          </div>
        </div>

        <div className="relative md:order-2 order-1">
          <div className="relative w-full aspect-square max-w-md mx-auto">
            <div className="absolute inset-0 rounded-3xl transform rotate-3"></div>
            <div className="relative flex items-center justify-center w-full h-full">
              <Image
                src={book}
                alt="O Problema da Ansiedade - Livro"
                className="w-full h-auto object-contain"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
