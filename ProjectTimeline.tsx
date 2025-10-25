export function ProjectTimeline() {
  const steps = [
    { name: "Planejamento", days: "3" },
    { name: "Design", days: "5" },
    { name: "Desenvolvimento", days: "20" },
    { name: "Conteúdo", days: "15" },
    { name: "Lançamento", days: "7" }
  ];

  return (
    <section className="py-8 bg-muted/30">
      <div className="max-w-4xl mx-auto px-4">
        <h2 className="text-center mb-6">Cronograma do Projeto</h2>
        
        <div className="flex items-center justify-between bg-white rounded-lg p-4 border">
          {steps.map((step, index) => (
            <div key={index} className="flex items-center">
              <div className="text-center">
                <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center text-white text-xs mb-2">
                  {step.days}d
                </div>
                <div className="text-sm">{step.name}</div>
              </div>
              {index < steps.length - 1 && (
                <div className="w-8 h-px bg-gray-300 mx-4"></div>
              )}
            </div>
          ))}
        </div>
        
        <div className="text-center mt-4 text-sm text-muted-foreground">
          Total: 50 dias • Início: Fevereiro 2025
        </div>
      </div>
    </section>
  );
}