import { ScreenHeader } from "@/components/ScreenHeader";
import { PlaceholderCard } from "@/components/PlaceholderCard";

export function Dashboard() {
  return (
    <>
      <ScreenHeader
        title="Dashboard"
        description="Resumen del día: lección recomendada, deberes pendientes, progreso por bloques, racha, últimos trabajos, próximos repasos y avisos de pendientes."
      />
      <PlaceholderCard
        willDo="Mostrará la lección de hoy, deberes pendientes, progreso por bloques, racha y avisos si el módulo tiene fuentes sin verificar."
        phase="Fase 7"
      />
    </>
  );
}
