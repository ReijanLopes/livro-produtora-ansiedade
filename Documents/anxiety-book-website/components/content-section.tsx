import { Card } from "@/components/ui/card";
import { Shield, BookOpen, Sparkles, Heart } from "lucide-react";

import womanAtPeace from "@/public/images/full-shot-mulher-meditando-em-casa.jpg";
import Image from "next/image";

export function ContentSection() {
  return (
    <section className="py-16 md:py-24">
      <div className="container">
        <div className="mb-12">
          <h2 className="text-3xl md:text-4xl w-full font-bold mb-4 text-balance">
            Você vive preso pela ansiedade?{" "}
            <span className="text-primary">
              Quer finalmente respirar em paz.
            </span>
          </h2>
          <p className="text-lg italic text-muted-foreground">
            "A ansiedade não define quem você é."
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center mx-auto mb-16">
          <div className="relative">
            <div className="relative w-full aspect-[4/3] mx-auto rounded-2xl overflow-auto">
              <Image
                src={womanAtPeace}
                alt="O Problema da Ansiedade"
                fill
                className="w-56 h-auto object-cover drop-shadow-2xl"
              />
            </div>
          </div>

          <div className="space-y-8">
            <div className="space-y-4 text-foreground leading-relaxed">
              <p>
                Ela{" "}
                <span className="text-primary font-medium">
                  não é um monstro.
                </span>
              </p>
              <p>
                Ela{" "}
                <span className="text-primary font-medium">
                  não é culpa sua.
                </span>
              </p>
              <p>
                E você{" "}
                <span className="text-primary font-medium">
                  não precisa carregar isso sozinho.
                </span>
              </p>
            </div>
              <Card className="p-8 bg-accent/30 border-accent/50 leading-relaxed text-lg">
                
                  <h2 className="font-semibold text-2xl">
                    Você não está sozinho.
                  </h2>
                
                <p className="">
                  Buscar ajuda é um ato de coragem — e <span className="text-primary font-semibold" >Deus caminha com você
                  nesse processo.</span>
                </p>
              </Card>
            
          </div>
        </div>
      </div>
      <div className="space-y-6">
        <h3 className="text-2xl font-semibold">O que você vai aprender:</h3>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-2">
          {[
            {
              icon: Heart,
              text: "Por que nos sentimos sobrecarregados",
            },
            {
              icon: Shield,
              text: "Como a mente ansiosa cria realidades inexistentes",
            },
            {
              icon: BookOpen,
              text: "A sabedoria bíblica para combater a ansiedade",
            },
            {
              icon: Sparkles,
              text: "Caminhos reais de cura segundo a Palavra",
            },
          ].map(({ icon: Icon, text }) => (
            <Card key={text} className="p-4 border-border/50 bg-white">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-lg bg-primary flex items-center justify-center flex-shrink-0">
                  <Icon className="h-5 w-5 text-white" />
                </div>
                <p className="text-foreground">{text}</p>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
