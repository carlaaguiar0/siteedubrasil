import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { FileText, Calendar, Clock, CheckCircle, AlertCircle, Users } from "lucide-react";

const simulations = [
  {
    id: 1,
    title: "ENEM 2023 - Prova Completa",
    date: "2025-01-15",
    duration: "5h 30min",
    questions: 180,
    participants: 2456,
    status: "completed",
    score: 85,
    type: "ENEM"
  },
  {
    id: 2,
    title: "FUVEST - 1ª Fase",
    date: "2025-01-20",
    duration: "5h 00min",
    questions: 90,
    participants: 1234,
    status: "available",
    score: null,
    type: "Vestibular"
  },
  {
    id: 3,
    title: "Simulado Matemática - Funções",
    date: "2025-01-12",
    duration: "2h 00min",
    questions: 40,
    participants: 892,
    status: "completed",
    score: 78,
    type: "Disciplina"
  },
  {
    id: 4,
    title: "UNESP - Conhecimentos Gerais",
    date: "2025-01-25",
    duration: "4h 30min",
    questions: 84,
    participants: 1678,
    status: "upcoming",
    score: null,
    type: "Vestibular"
  },
];

export function RecentSimulations() {
  const getStatusInfo = (status: string, score?: number | null) => {
    switch (status) {
      case 'completed':
        return {
          icon: CheckCircle,
          color: 'text-green-600',
          bg: 'bg-green-100',
          text: `Concluído - ${score}%`,
          badgeVariant: 'default' as const
        };
      case 'available':
        return {
          icon: AlertCircle,
          color: 'text-blue-600',
          bg: 'bg-blue-100',
          text: 'Disponível',
          badgeVariant: 'secondary' as const
        };
      case 'upcoming':
        return {
          icon: Clock,
          color: 'text-orange-600',
          bg: 'bg-orange-100',
          text: 'Em breve',
          badgeVariant: 'outline' as const
        };
      default:
        return {
          icon: FileText,
          color: 'text-gray-600',
          bg: 'bg-gray-100',
          text: 'Pendente',
          badgeVariant: 'outline' as const
        };
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'ENEM':
        return 'bg-red-100 text-red-600';
      case 'Vestibular':
        return 'bg-purple-100 text-purple-600';
      case 'Disciplina':
        return 'bg-green-100 text-green-600';
      default:
        return 'bg-gray-100 text-gray-600';
    }
  };

  return (
    <section className="py-16 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl text-primary mb-4">Simulados Recentes</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Pratique com simulados reais e acompanhe seus resultados
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {simulations.map((simulation) => {
            const statusInfo = getStatusInfo(simulation.status, simulation.score);
            const StatusIcon = statusInfo.icon;
            
            return (
              <Card key={simulation.id} className="hover:shadow-lg transition-shadow">
                <CardHeader className="pb-3">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <Badge className={getTypeColor(simulation.type)}>
                          {simulation.type}
                        </Badge>
                        <Badge variant={statusInfo.badgeVariant}>
                          {statusInfo.text}
                        </Badge>
                      </div>
                      <CardTitle className="text-lg leading-tight">
                        {simulation.title}
                      </CardTitle>
                    </div>
                    <div className={`w-10 h-10 rounded-full ${statusInfo.bg} flex items-center justify-center`}>
                      <StatusIcon className={`h-5 w-5 ${statusInfo.color}`} />
                    </div>
                  </div>
                </CardHeader>

                <CardContent>
                  <div className="space-y-3 mb-4">
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Calendar className="h-4 w-4" />
                      {new Date(simulation.date).toLocaleDateString('pt-BR')}
                    </div>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Clock className="h-4 w-4" />
                      {simulation.duration} • {simulation.questions} questões
                    </div>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Users className="h-4 w-4" />
                      {simulation.participants.toLocaleString()} participantes
                    </div>
                  </div>

                  <div className="flex gap-2">
                    {simulation.status === 'completed' ? (
                      <Button variant="outline" className="flex-1">
                        Ver Resultado
                      </Button>
                    ) : simulation.status === 'available' ? (
                      <Button className="flex-1">
                        Começar Simulado
                      </Button>
                    ) : (
                      <Button variant="outline" className="flex-1" disabled>
                        Em Breve
                      </Button>
                    )}
                    <Button variant="ghost" size="sm">
                      <FileText className="h-4 w-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        <div className="text-center mt-8">
          <Button size="lg" variant="outline">
            Ver Todos os Simulados
          </Button>
        </div>
      </div>
    </section>
  );
}