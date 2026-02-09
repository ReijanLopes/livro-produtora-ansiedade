import { Card } from "@/components/ui/card";
import { Brain, Heart } from "lucide-react";
import Image from "next/image";
import symptomEmotionalImage from "@/public/images/salientou-o-macho-massageando-ponte-nariz-sofrendo-de-dor-de-cabeca.jpg";
import symptomPhysicalImage from "@/public/images/mulher-bonita-surpresa-animada-com-longos-cabelos-escuros-e-lisos-colocando-as-maos-no-peito-emocoes-sentimentos-conceito-de-expressao-rosto.jpg";
import { ButtonAnimated } from "./button-animated";

export function SymptomsSection() {
  return (
    <section id="sobre">
      <div className="container">
        <h2 className="text-3xl md:text-4xl font-bold mb-12 text-balance">
          Principais Sintomas da Ansiedade
        </h2>

        <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto mb-12">
          <Card className="border-border/50 bg-background">
            <div className="flex items-center gap-4 relative h-52 overflow-hidden rounded-t-xl">
              <Image alt="Sintoma emocional" src={symptomEmotionalImage} />
            </div>
            <ul className="space-y-3 p-6">
              {[
                "Medo constante sem causa clara",
                "Preocupação excessiva",
                'Culpa por não "dar conta"',
                "Sensação de perda de controle",
              ].map((symptom) => (
                <li
                  key={symptom}
                  className="flex items-start gap-2 text-muted-foreground"
                >
                  <span className="text-primary mt-1">•</span>
                  <span>{symptom}</span>
                </li>
              ))}
            </ul>
          </Card>

          <Card className="border-border/50 bg-background">
            <div className="flex items-center gap-4 relative h-52 overflow-hidden rounded-t-xl">
              <Image alt="Sintoma emocional" src={symptomPhysicalImage} />
            </div>
            <ul className="space-y-3 p-6">
              {[
                "Aperto no peito",
                "Falta de ar",
                "Tremores / tensão muscular",
                "Insônia / mente acelerada",
              ].map((symptom) => (
                <li
                  key={symptom}
                  className="flex items-start gap-2 text-muted-foreground"
                >
                  <span className="text-primary mt-1">•</span>
                  <span>{symptom}</span>
                </li>
              ))}
            </ul>
          </Card>
        </div>

        <div className="w-full">
          <Card className="p-8 bg-accent/30 border-accent/50">
            <p className="text-lg lg:text-center leading-relaxed">
              <span className="text-primary font-medium">
                    Viver com mais calma é possível.
              </span>{" "}
              A ansiedade não precisa controlar seus dias. <br className="hidden lg:block" /> É possível recuperar o equilíbrio e viver com mais leveza.
            </p>
            <ButtonAnimated href={"https://sun.eduzz.com/R9JJ4X4Z9X"}>
              Também quero viver isso
            </ButtonAnimated>
          </Card>
        </div>
      </div>
    </section>
  );
}
