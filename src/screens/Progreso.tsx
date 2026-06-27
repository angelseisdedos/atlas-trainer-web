import { ScreenHeader } from "@/components/ScreenHeader";
import { PlaceholderCard } from "@/components/PlaceholderCard";

export function Progreso() {
  return (
    <>
      <ScreenHeader
        title="Progreso"
        description="Lecciones completadas, trabajos entregados, deberes cumplidos, módulos entrenados, dominio estimado, puntos débiles y próximos repasos."
      />
      <PlaceholderCard willDo="Resumen y gráficos de evolución por rúbrica; puntos débiles con atajos a refuerzo." phase="Fase 7" />
    </>
  );
}
