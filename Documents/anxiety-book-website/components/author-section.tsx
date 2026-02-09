import Image from "next/image";
import prjucimar from "@/public/author/prjucimar.png"

export function AuthorSection() {
  return (
    <section id="author">
      <div className="container">
        <h2 className="text-4xl md:text-5xl font-bold mb-16 text-foreground">
          Sobre o Autor
        </h2>

        <div className="flex flex-col md:flex-row gap-8 md:gap-12 items-center md:items-start">
          <div className="flex-shrink-0">
            <Image
              src={prjucimar}
              alt="Pr. Jucimar Ramos"
              width={350}
              height={400}
              className="rounded-2xl shadow-lg"
            />
          </div>

          <div className="flex-1 space-y-6">
            <div>
              <h3 className="text-3xl font-bold text-foreground mb-2">
                Pr. Jucimar Ramos
              </h3>
              <p className="text-primary font-medium">
                Pastor, Conselheiro e Estudioso da Palavra
              </p>
            </div>

            <p className="text-foreground/80 leading-relaxed">
              É pastor, palestrante e escritor com mais de 60 títulos lançados
              em livros, lives e DVDs. Sendo ministro de Cura Interior desde
              1991, foi Treinado pelo Ministério REVER MAPI/SEPAL com
              certificação em Mestre em Cura interior.
            </p>

            <p className="text-foreground/80 leading-relaxed">
              É pastor Sênior da Igreja
              Monte Sião de Linhares desde o ano 2000. É presidente do
              Ministério Bálsamo de Gileade, um ministério que presta assessoria
              a pastores, igrejas e comunidades, levantando e treinando
              ministérios de apoio emocional e espiritual, em vários estados do
              Brasil. O Pr. Jucimar Ramos é casado com a Pra. Berenice e tem
              dois filhos Marcos e Mhayza. Para saber mais: @prjucimarramos
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
