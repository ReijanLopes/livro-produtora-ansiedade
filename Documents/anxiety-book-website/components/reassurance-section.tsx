export function ReassuranceSection() {
  return (
    <section >
      <div className="container">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="relative">
            <div className="relative w-full aspect-square rounded-2xl overflow-hidden">
              <img
                src="/hands-reaching-up-to-light-warm-sunset-illustratio.jpg"
                alt="Ilustração de esperança"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <div className="space-y-6">
            <h2 className="text-3xl md:text-4xl font-bold text-balance">
              Você Não Está <span className="text-secondary-foreground/60">Sozinho</span>
            </h2>

            <p className="text-lg italic text-muted-foreground">"A ansiedade não define quem você é."</p>

            <div className="space-y-4 text-foreground leading-relaxed">
              <p>
                Ela <span className="text-primary font-medium">não é um monstro.</span>
              </p>
              <p>
                Ela <span className="text-primary font-medium">não é culpa sua.</span>
              </p>
              <p>
                E você <span className="text-primary font-medium">não precisa carregar isso sozinho.</span>
              </p>
              <p className="mt-6">Buscar ajuda é um ato de coragem — e Deus caminha com você nesse processo.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
