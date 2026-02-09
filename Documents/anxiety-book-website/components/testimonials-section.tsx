import { Play, Quote } from "lucide-react";
import { ButtonAnimated } from "./button-animated";

const testimonials = [
  {
    name: "Maria Silva",
    location: "São Paulo, SP",
    quote: "Me ajudou a entender minha ansiedade com fé e clareza.",
    image: "/mulher-sorrindo-blusa-vermelha.jpg",
  },
  {
    name: "João Santos",
    location: "Rio de Janeiro, RJ",
    quote:
      "Finalmente um livro que fala sobre ansiedade de forma bíblica e prática. Recomendo muito!",
    image: "/homem-sorrindo-camisa-cinza.jpg",
  },
  {
    name: "Ana Costa",
    location: "Belo Horizonte, MG",
    quote: "Consegui pedir ajuda sem vergonha. Libertador.",
    image: "/mulher-sorrindo-cabelo-curto.jpg",
  },
];

export function TestimonialsSection() {
  return (
    <section id="testimonials">
      <div className="container">
        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-foreground text-balance">
          Este livro muda a forma de{" "}
          <span className="text-primary">enxergar a ansiedade</span>
        </h2>

        <div className="grid md:grid-cols-3 gap-4 mt-12">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="flex flex-col border border-border bg-card rounded-2xl overflow-hidden"
            >
              <div className="relative mb-6 aspect-[4/4] overflow-hidden bg-muted group cursor-pointer">
                <img
                  src={testimonial.image || "/placeholder.svg"}
                  alt={testimonial.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black/30 flex items-center justify-center group-hover:bg-black/40 transition-colors">
                  <div className="w-16 h-16 rounded-full bg-primary flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                    <Play className="w-8 h-8 text-primary-foreground fill-current ml-1" />
                  </div>
                </div>
              </div>

              <div className="flex-1 p-4">
                <div className="text-4xl text-primary/20 mb-2">
                  <Quote />
                </div>
                <p className="text-foreground/80 italic mb-4 leading-relaxed">
                  {testimonial.quote}
                </p>
                <div>
                  <p className="font-semibold text-foreground">
                    {testimonial.name}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    {testimonial.location}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      <ButtonAnimated className="mt-8" href={"https://sun.eduzz.com/R9JJ4X4Z9X"}>
       Também quero viver isso
      </ButtonAnimated>
    </section>
  );
}
