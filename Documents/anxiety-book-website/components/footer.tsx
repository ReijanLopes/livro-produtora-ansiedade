import { Button } from "@/components/ui/button"
import { BookOpen, Mail, Instagram, Facebook } from "lucide-react"
import Section from "./section"
import Link from "next/link"
import Image from "next/image"

export function Footer() {
  return (
    <Section classNameBg="border-t border-border bg-gradient-to-b from-muted/50 to-primary/5">
    <footer className="">
      <div className="container px-4 md:px-8 py-16">
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              {/* Resolver isso */}
              {/* <Image alt="logo editora balsamo de gileade" /> */}
              <span className="text-lg font-semibold">O Problema da Ansiedade</span>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Transforme o peso da ansiedade em paz através da sabedoria bíblica e cuidado emocional.
            </p>
          </div>

          <div className="space-y-4">
            <h3 className="font-semibold">Links Rápidos</h3>
            <ul className="space-y-2">
              <li>
                <a href="#synopsis" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                  Sobre o Livro
                </a>
              </li>
              <li>
                <a href="#testimonials" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                  Testemunhos
                </a>
              </li>
              <li>
                <a href="#author" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                  Sobre o Autor
                </a>
              </li>
            </ul>
          </div>

          <div className="space-y-4">
            <h3 className="font-semibold">Conecte-se</h3>
            <div className="flex gap-3">
              <Link href={"https://www.instagram.com/editorabalsamodegileade/"} target="_blank">
              <Button size="icon" variant="outline" className="rounded-full bg-card">
                <Instagram className="h-4 w-4" />
              </Button></Link>
              
              <Link href="mailto:contato@editorabalsamodegileade.com.br" target="_blank"> <Button size="icon" variant="outline" className="rounded-full bg-card">
                <Mail className="h-4 w-4" />
              </Button></Link>
             
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-border text-center text-sm text-muted-foreground">
          <p>&copy; 2025 O Problema da Ansiedade. Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
    </Section>
  )
}
