import { ScreenHeader } from "@/components/ScreenHeader";
import { PlaceholderCard } from "@/components/PlaceholderCard";

export function Evaluacion() {
  return (
    <>
      <ScreenHeader
        title="Evaluación"
        description="Rúbricas (1–5) por dimensión: atención, claridad, curiosidad, carga cognitiva, estructura, emoción, persuasión ética, entrega oral, audiovisual y formato. Con comentarios personales."
      />
      <PlaceholderCard willDo="Aplicar rúbricas a entregas (sliders 1–5 + comentario) y guardar el historial; alimenta el dominio estimado." phase="Fase 6" />
    </>
  );
}
