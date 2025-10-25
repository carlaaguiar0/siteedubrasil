import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Calculator, BookOpen, Atom, Globe, Users, Languages, Palette, Music } from "lucide-react";

const subjects = [
  {
    id: 1,
    name: "Matemática",
    icon: Calculator,
    totalClasses: 245,
    color: "bg-blue-100 text-blue-600",
    bgColor: "hover:bg-blue-50",
  },
  {
    id: 2,
    name: "Português",
    icon: BookOpen,
    totalClasses: 198,
    color: "bg-green-100 text-green-600",
    bgColor: "hover:bg-green-50",
  },
  {
    id: 3,
    name: "Física",
    icon: Atom,
    totalClasses: 167,
    color: "bg-purple-100 text-purple-600",
    bgColor: "hover:bg-purple-50",
  },
  {
    id: 4,
    name: "História",
    icon: Globe,
    totalClasses: 134,
    color: "bg-orange-100 text-orange-600",
    bgColor: "hover:bg-orange-50",
  },
  {
    id: 5,
    name: "Geografia",
    icon: Globe,
    totalClasses: 122,
    color: "bg-teal-100 text-teal-600",
    bgColor: "hover:bg-teal-50",
  },
  {
    id: 6,
    name: "Sociologia",
    icon: Users,
    totalClasses: 89,
    color: "bg-red-100 text-red-600",
    bgColor: "hover:bg-red-50",
  },
  {
    id: 7,
    name: "Inglês",
    icon: Languages,
    totalClasses: 76,
    color: "bg-indigo-100 text-indigo-600",
    bgColor: "hover:bg-indigo-50",
  },
  {
    id: 8,
    name: "Artes",
    icon: Palette,
    totalClasses: 54,
    color: "bg-pink-100 text-pink-600",
    bgColor: "hover:bg-pink-50",
  },
];

export function SubjectAreas() {
  return (
    <section className="py-16 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl text-primary mb-4">Explore por Disciplina</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Encontre conteúdo organizado por área de conhecimento
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {subjects.map((subject) => {
            const Icon = subject.icon;
            return (
              <Card 
                key={subject.id} 
                className={`cursor-pointer transition-all duration-300 ${subject.bgColor} hover:shadow-lg hover:scale-105`}
              >
                <CardHeader className="text-center pb-2">
                  <div className={`w-16 h-16 rounded-full ${subject.color} flex items-center justify-center mx-auto mb-4`}>
                    <Icon className="h-8 w-8" />
                  </div>
                  <CardTitle className="text-xl">{subject.name}</CardTitle>
                </CardHeader>
                <CardContent className="text-center">
                  <Badge variant="secondary" className="px-3 py-1">
                    {subject.totalClasses} aulas
                  </Badge>
                  <p className="text-sm text-muted-foreground mt-2">
                    Conteúdo completo e atualizado
                  </p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}