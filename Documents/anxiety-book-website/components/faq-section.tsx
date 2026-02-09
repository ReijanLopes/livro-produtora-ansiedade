"use client"

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"

const faqs = [
  {
    question: "Para quem este livro é indicado?",
    answer:
      "Este livro é ideal para qualquer pessoa que enfrenta ansiedade, preocupações excessivas ou deseja encontrar paz através da fé. É especialmente útil para cristãos que buscam entender a ansiedade sob uma perspectiva bíblica.",
  },
  {
    question: "O livro é físico?",
    answer:
      "Sim! Você receberá um exemplar físico de alta qualidade, com capa dura e impressão premium. O livro é enviado com embalagem reforçada para garantir que chegue em perfeito estado.",
  },
  {
    question: "Em quanto tempo recebo?",
    answer:
      "O prazo de entrega varia de acordo com sua região: Sul e Sudeste (5-7 dias úteis), Norte e Nordeste (7-12 dias úteis), Centro-Oeste (6-10 dias úteis). Você receberá um código de rastreamento após o envio.",
  },
  {
    question: "Posso comprar mais de um exemplar?",
    answer:
      "Sim! Você pode adquirir quantos exemplares desejar. Muitos leitores compram cópias extras para presentear familiares e amigos que também enfrentam ansiedade.",
  },
  {
    question: "Posso pagar com cartão ou Pix?",
    answer:
      "Aceitamos pagamento via cartão de crédito (parcelado em até 3x sem juros) e Pix com 5% de desconto adicional. Nosso sistema de pagamento é 100% seguro e criptografado.",
  },
  {
    question: "Há garantia de devolução?",
    answer:
      "Sim! Oferecemos garantia incondicional de 30 dias. Se por qualquer motivo você não ficar satisfeito com o livro, devolvemos seu dinheiro sem perguntas.",
  },
]

export function FAQSection() {
  return (
    <section className="py-20 px-4 bg-background">
      <div className="container">
        <div className="mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-3">Perguntas Frequentes</h2>
          <p className="text-muted-foreground">Tire suas dúvidas sobre o livro</p>
        </div>

        <Accordion type="single" collapsible className="space-y-4">
          {faqs.map((faq, index) => (
            <AccordionItem key={index} value={`item-${index}`} className="border border-border rounded-xl px-6 bg-card">
              <AccordionTrigger className="text-left font-semibold text-foreground hover:text-primary hover:no-underline py-6">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="text-foreground/70 leading-relaxed pb-6">{faq.answer}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  )
}
