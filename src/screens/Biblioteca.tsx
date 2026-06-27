import { ScreenHeader } from "@/components/ScreenHeader";
import { PlaceholderCard } from "@/components/PlaceholderCard";
import { Card } from "@/components/Card";
import { StatusBadge } from "@/components/StatusBadge";

export function Biblioteca() {
  return (
    <>
      <ScreenHeader
        title="Biblioteca"
        description="Navegar módulos, bloques, patrones, leyes, fichas EV, pendientes y glosario (futuro)."
      />
      <PlaceholderCard willDo="Explorador del Atlas con estados de evidencia y pendientes; enlaces a lecciones y trabajos." phase="Fase 4" />
      <Card>
        <h3>Comunicadores</h3>
        <p className="muted">
          La biblioteca de comunicadores y escenas no se muestra como contenido cerrado.
        </p>
        <StatusBadge variant="frozen" label="Congelado — pendiente de verificación de clips/escenas" />
      </Card>
    </>
  );
}
