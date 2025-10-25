import { Button } from "./ui/button";
import { BookOpen, TrendingUp } from "lucide-react";

export function HeroBanner() {
  return (
    <section className="bg-gradient-to-r from-primary/10 to-primary/5 py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl text-primary mb-6">
              Bem-vindo ao EduBrasil
            </h1>
            <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
              Sua plataforma completa de estudos online. Acesse milhares de aulas, 
              simulados e acompanhe seu progresso em tempo real.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="text-lg px-8">
                Começar Agora
              </Button>
              <Button variant="outline" size="lg" className="text-lg px-8">
                Explorar Aulas
              </Button>
            </div>
          </div>
          
          <div className="relative">
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white p-6 rounded-lg shadow-md">
                <BookOpen className="h-8 w-8 text-primary mb-3" />
                <h3 className="text-lg mb-2">5000+ Aulas</h3>
                <p className="text-sm text-muted-foreground">
                  Conteúdo completo para ENEM e vestibulares
                </p>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-md mt-8">
                <TrendingUp className="h-8 w-8 text-primary mb-3" />
                <h3 className="text-lg mb-2">Acompanhe seu Progresso</h3>
                <p className="text-sm text-muted-foreground">
                  Relatórios detalhados do seu desempenho
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}