export function SynopsisSection() {
  return (
    <section id="synopsis">
      <div className="container">
        <h2 className="text-3xl md:text-4xl font-bold mb-12 text-foreground">
          Sinopse do Livro
        </h2>

        <div className="bg-card rounded-2xl p-8 border border-primary/20">
          <blockquote className="border-l-4 border-primary pl-6 mb-8">
            <p className="text-lg md:text-xl italic text-primary mb-2">
              "Não andem ansiosos por coisa alguma, mas em tudo, pela oração e
              súplicas, e com ação de graças, apresentem seus pedidos a Deus."
            </p>
            <footer className="text-sm text-muted-foreground">
              — Filipenses 4:6 NVI
            </footer>
          </blockquote>

          <div className="space-y-4 text-foreground/80 leading-relaxed">
            <p>
              A sensação de ansiedade é, sem dúvida, a base de sustentação de um
              percentual enorme dos problemas trazidos aos terapeutas,
              psicólogos, psiquiatras, pastores e conselheiros espirituais.
            </p>

            <p>
              Muitos desses problemas seriam considerados inexistentes por uma
              mente sóbria, mas a ansiedade tem o dom de trazer problemas à
              existência. Muitas vezes, a mente embriagada de ansiedade cria
              sofrimentos no corpo e na vida em geral, trazendo à existência
              realidades que não seriam reais se não fosse pela ansiedade.
            </p>

            <p>
              <span className="text-primary font-medium">
                O Problema da Ansiedade não é real apenas em nosso século;
              </span>{" "}
              é um problema humano de todos os tempos. Contudo, em nosso tempo,
              encontrou terreno fértil, pois fomos contagiados pelo excesso de
              informação e necessidade de controle.
            </p>

            <p>
              Sabemos mais do que conseguimos administrar — um saber sem
              organização, que nos leva inclusive a ficar ansiosos por causa da
              ansiedade.
            </p>

            <p className="font-medium text-foreground">
              Mas Deus, desde os primórdios, apontou caminhos seguros para lidar
              com o problema. Podemos encontrar soluções viáveis em Deus e em
              Seu relacionamento conosco, e isso é evidente na grande quantidade
              de textos sobre ansiedade no Novo Testamento.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
