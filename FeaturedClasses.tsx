import { Button } from "./ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Play, Clock, Users } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

const featuredClasses = [
  {
    id: 1,
    title: "Matemática Básica - Funções",
    instructor: "Prof. Ana Silva",
    duration: "45 min",
    students: 1234,
    difficulty: "Intermediário",
    thumbnail: "https://images.unsplash.com/photo-1636466497217-26a8cbeaf0aa?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYXRoZW1hdGljcyUyMGVxdWF0aW9ucyUyMGJsYWNrYm9hcmR8ZW58MXx8fHwxNzU2NjUzNTIwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  },
  {
    id: 2,
    title: "Português - Interpretação de Texto",
    instructor: "Prof. Carlos Santos",
    duration: "38 min",
    students: 987,
    difficulty: "Básico",
    thumbnail: "https://images.unsplash.com/photo-1614548428893-5fa2cb74a442?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwb3J0dWd1ZXNlJTIwbGl0ZXJhdHVyZSUyMGJvb2tzfGVufDF8fHx8MTc1NjY2ODU2N3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  },
  {
    id: 3,
    title: "Física - Mecânica Clássica",
    instructor: "Prof. Maria Oliveira",
    duration: "52 min",
    students: 756,
    difficulty: "Avançado",
    thumbnail: "https://images.unsplash.com/photo-1605781645799-c9c7d820b4ac?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzY2llbmNlJTIwbGFib3JhdG9yeSUyMHN0dWRlbnR8ZW58MXx8fHwxNzU2NjY4NTY3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  },
  {
    id: 4,
    title: "História do Brasil - República",
    instructor: "Prof. João Costa",
    duration: "41 min",
    students: 543,
    difficulty: "Intermediário",
    thumbnail: "https://images.unsplash.com/photo-1522409164712-f66b8c27f68e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoaXN0b3J5JTIwYW5jaWVudCUyMGJvb2tzfGVufDF8fHx8MTc1NjY2ODU2N3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  },
];

export function FeaturedClasses() {
  return (
    <section className="py-16 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl text-primary mb-4">Aulas em Destaque</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Explore nosso conteúdo mais popular e bem avaliado pelos estudantes
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredClasses.map((classItem) => (
            <Card key={classItem.id} className="overflow-hidden hover:shadow-lg transition-shadow">
              <div className="relative">
                <ImageWithFallback
                  src={classItem.thumbnail}
                  alt={classItem.title}
                  className="w-full h-48 object-cover"
                />
                <div className="absolute top-4 left-4">
                  <Badge variant={classItem.difficulty === 'Básico' ? 'default' : classItem.difficulty === 'Intermediário' ? 'secondary' : 'destructive'}>
                    {classItem.difficulty}
                  </Badge>
                </div>
                <div className="absolute inset-0 bg-black/20 opacity-0 hover:opacity-100 transition-opacity flex items-center justify-center">
                  <Play className="h-12 w-12 text-white" />
                </div>
              </div>
              
              <CardHeader className="pb-2">
                <CardTitle className="text-lg line-clamp-2">
                  {classItem.title}
                </CardTitle>
                <p className="text-sm text-muted-foreground">
                  {classItem.instructor}
                </p>
              </CardHeader>

              <CardContent className="pb-2">
                <div className="flex items-center justify-between text-sm text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <Clock className="h-4 w-4" />
                    {classItem.duration}
                  </div>
                  <div className="flex items-center gap-1">
                    <Users className="h-4 w-4" />
                    {classItem.students}
                  </div>
                </div>
              </CardContent>

              <CardFooter>
                <Button className="w-full">
                  Acessar Aula
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>

        <div className="text-center mt-8">
          <Button variant="outline" size="lg">
            Ver Todas as Aulas
          </Button>
        </div>
      </div>
    </section>
  );
}