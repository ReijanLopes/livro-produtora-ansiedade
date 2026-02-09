import { Check, Shield, CreditCard, Truck } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export function PricingSection() {
  return (
    <section>
      <div className="container">
        <div className="mb-4">
          <p className="text-primary font-semibold text-sm uppercase tracking-wide mb-2">
            Compre hoje por 40 reais
          </p> 
          <h2 className="text-4xl md:text-5xl font-bold text-foreground">
            Garanta seu exemplar agora
          </h2>
        </div>

        <div className="bg-card rounded-3xl p-6 md:p-12 shadow-lg border border-primary/10 mt-12">
          <div className="text-center mb-8">
            <p className="text-muted-foreground mb-2">
              De <span className="line-through">R$ 55,00</span> por
            </p>
            <div className="flex items-baseline justify-center gap-2">
              <span className="text-6xl md:text-7xl font-bold text-primary">
                R$ 40
              </span>
              <span className="text-3xl text-muted-foreground">,00</span>
            </div>
            <p className="text-primary font-medium mt-2">Economize R$ 15,00</p>
          </div>

          <div className="grid md:grid-cols-2 gap-4 mb-8">
            <div className="flex items-center gap-3 text-foreground/80">
              <Check className="w-5 h-5 text-primary flex-shrink-0" />
              <span>Entrega em todo o Brasil</span>
            </div>
            <div className="flex items-center gap-3 text-foreground/80">
              <Check className="w-5 h-5 text-primary flex-shrink-0" />
              <span>Pagamento seguro</span>
            </div>
            <div className="flex items-center gap-3 text-foreground/80">
              <Check className="w-5 h-5 text-primary flex-shrink-0" />
              <span>Livro físico de alta qualidade</span>
            </div>
            <div className="flex items-center gap-3 text-foreground/80">
              <Check className="w-5 h-5 text-primary flex-shrink-0" />
              <span>Embalagem reforçada</span>
            </div>
          </div>

          <Link href={"https://sun.eduzz.com/R9JJ4X4Z9X"}>
            <Button size="lg" className="w-full text-lg h-14 rounded-xl mb-6">
              Quero garantir meu exemplar
            </Button>
          </Link>

          <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <Shield className="w-4 h-4 text-primary" />
              <span>Compra Segura</span>
            </div>
            <div className="flex items-center gap-2">
              <CreditCard className="w-4 h-4 text-primary" />
              <span>Cartão ou Pix</span>
            </div>
            <div className="flex items-center gap-2">
              <Truck className="w-4 h-4 text-primary" />
              <span>Frete Grátis*</span>
            </div>
          </div>
        </div>

        <div className="mt-16">
          <h3 className="text-2xl font-bold text-center mb-8 text-foreground">
            Entrega em todo o Brasil
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="bg-card rounded-xl p-6 text-center border border-border">
              <p className="font-semibold text-foreground">Correios</p>
            </div>
            <div className="bg-card rounded-xl p-6 text-center border border-border">
              <p className="font-semibold text-foreground">Rastreamento</p>
            </div>
            <div className="bg-card rounded-xl p-6 text-center border border-border">
              <p className="font-semibold text-foreground">
                Embalagem reforçada
              </p>
            </div>
            <div className="bg-card rounded-xl p-6 text-center border border-border">
              <p className="font-semibold text-foreground">Entrega rápida</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
