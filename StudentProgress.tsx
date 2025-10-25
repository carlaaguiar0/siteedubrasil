import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Progress } from "./ui/progress";
import { Button } from "./ui/button";
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, PieChart, Pie, Cell } from "recharts";
import { Trophy, Target, TrendingUp, Award } from "lucide-react";

const progressData = [
  { subject: "Mat", score: 85 },
  { subject: "Por", score: 78 },
  { subject: "Fís", score: 72 },
  { subject: "His", score: 89 },
  { subject: "Geo", score: 76 },
  { subject: "Qui", score: 68 },
];

const pieData = [
  { name: "Concluído", value: 65, color: "#22c55e" },
  { name: "Em Progresso", value: 25, color: "#f59e0b" },
  { name: "Pendente", value: 10, color: "#ef4444" },
];

const achievements = [
  { name: "Primeira Semana", icon: Award, completed: true },
  { name: "100 Aulas", icon: Trophy, completed: true },
  { name: "Nota 10", icon: Target, completed: false },
  { name: "Streak 30 dias", icon: TrendingUp, completed: false },
];

export function StudentProgress() {
  return (
    <section className="py-16 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl text-primary mb-4">Seu Progresso</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Acompanhe seu desempenho e conquiste suas metas de estudo
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Performance por Disciplina */}
          <Card className="lg:col-span-2">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BarChart className="h-5 w-5" />
                Performance por Disciplina
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={progressData}>
                  <XAxis dataKey="subject" />
                  <YAxis />
                  <Bar dataKey="score" fill="hsl(var(--primary))" radius={4} />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Estatísticas Gerais */}
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Estatísticas Gerais</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <div className="flex justify-between mb-2">
                    <span className="text-sm">Progresso Geral</span>
                    <span className="text-sm">65%</span>
                  </div>
                  <Progress value={65} className="h-2" />
                </div>
                
                <div className="grid grid-cols-2 gap-4 text-center">
                  <div>
                    <div className="text-2xl font-semibold text-primary">127</div>
                    <div className="text-xs text-muted-foreground">Aulas Assistidas</div>
                  </div>
                  <div>
                    <div className="text-2xl font-semibold text-primary">8.2</div>
                    <div className="text-xs text-muted-foreground">Nota Média</div>
                  </div>
                </div>

                <ResponsiveContainer width="100%" height={120}>
                  <PieChart>
                    <Pie
                      data={pieData}
                      cx="50%"
                      cy="50%"
                      innerRadius={25}
                      outerRadius={50}
                      dataKey="value"
                    >
                      {pieData.map((entry, index) => (
                        <Cell key={index} fill={entry.color} />
                      ))}
                    </Pie>
                  </PieChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Conquistas</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {achievements.map((achievement, index) => {
                    const Icon = achievement.icon;
                    return (
                      <div key={index} className="flex items-center gap-3">
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                          achievement.completed 
                            ? 'bg-green-100 text-green-600' 
                            : 'bg-gray-100 text-gray-400'
                        }`}>
                          <Icon className="h-4 w-4" />
                        </div>
                        <span className={`text-sm ${
                          achievement.completed ? 'text-foreground' : 'text-muted-foreground'
                        }`}>
                          {achievement.name}
                        </span>
                        {achievement.completed && (
                          <Badge variant="default" className="ml-auto text-xs">
                            ✓
                          </Badge>
                        )}
                      </div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        <div className="text-center mt-8">
          <Button size="lg">
            Ver Relatório Completo
          </Button>
        </div>
      </div>
    </section>
  );
}