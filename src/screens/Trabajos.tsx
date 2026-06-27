import { ScreenHeader } from "@/components/ScreenHeader";
import { PlaceholderCard } from "@/components/PlaceholderCard";

export function Trabajos() {
  return (
    <>
      <ScreenHeader
        title="Trabajos"
        description="Entregas grandes (1 por semana) con objetivo, formato, instrucciones, entregable y rúbrica. Estados: pendiente / en progreso / entregado / revisado / repetido."
      />
      <PlaceholderCard willDo="Listado y detalle de trabajos, editor de entrega y máquina de estados; evaluación con rúbrica asociada." phase="Fase 5" />
    </>
  );
}
