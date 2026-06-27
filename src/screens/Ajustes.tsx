import { ScreenHeader } from "@/components/ScreenHeader";
import { PlaceholderCard } from "@/components/PlaceholderCard";
import { Card } from "@/components/Card";
import { ATLAS_VERSION, ATLAS_STATE } from "@/content/atlasVersion";

export function Ajustes() {
  return (
    <>
      <ScreenHeader
        title="Ajustes"
        description="Exportar datos, importar backup, resetear progreso, ruta del archivo SQLite, tema claro/oscuro (futuro) y versión del Atlas."
      />
      <PlaceholderCard willDo="Export/import de backup, reset de progreso y ruta de la base SQLite." phase="Fase 8" />
      <Card>
        <h3>Versión del Atlas</h3>
        <p className="muted">
          {ATLAS_VERSION} — {ATLAS_STATE}
        </p>
      </Card>
    </>
  );
}
