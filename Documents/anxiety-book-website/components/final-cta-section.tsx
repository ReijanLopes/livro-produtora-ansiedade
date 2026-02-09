import { Button } from "@/components/ui/button"

export function FinalCTASection() {
  return (
    <section className="">
      <div className="container mx-auto max-w-4xl text-center">
        <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-4 text-balance">
          O primeiro passo para vencer a ansiedade é <span className="text-primary">não caminhar sozinho</span>
        </h2>

        <p className="text-lg text-foreground/70 mb-8 max-w-2xl mx-auto">
          Deixe este livro ser seu companheiro nessa jornada de transformação e paz.
        </p>

        <Button size="lg" className="text-lg h-14 px-8 rounded-xl mb-6">
          Quero meu livro físico agora
        </Button>

        <div className="flex flex-wrap items-center justify-center gap-4 text-sm text-muted-foreground">
          <span>✓ Entrega em todo o Brasil</span>
          <span>•</span>
          <span>✓ Pagamento 100% seguro</span>
          <span>•</span>
          <span>✓ Garantia de 30 dias</span>
        </div>
      </div>
    </section>
  )
}
