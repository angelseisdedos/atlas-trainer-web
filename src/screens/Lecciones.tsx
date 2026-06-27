import { ScreenHeader } from "@/components/ScreenHeader";
import { PlaceholderCard } from "@/components/PlaceholderCard";

export function Lecciones() {
  return (
    <>
      <ScreenHeader
        title="Lecciones"
        description="Estudiar el Atlas por unidades: objetivo, principios, técnicas, errores, ejercicios, estado de evidencia y pendientes visibles."
      />
      <PlaceholderCard willDo="Listado y detalle de lecciones del curriculum de 4 semanas, con badges de evidencia y programación de repaso." phase="Fase 4" />
    </>
  );
}
