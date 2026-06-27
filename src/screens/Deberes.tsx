import { ScreenHeader } from "@/components/ScreenHeader";
import { PlaceholderCard } from "@/components/PlaceholderCard";

export function Deberes() {
  return (
    <>
      <ScreenHeader
        title="Deberes"
        description="Tareas pequeñas y repetibles con frecuencia, tiempo estimado, módulo, dificultad y estado."
      />
      <PlaceholderCard willDo="Checklist diaria/semanal de deberes, con repetición espaciada y registro de cumplimiento." phase="Fase 5" />
    </>
  );
}
