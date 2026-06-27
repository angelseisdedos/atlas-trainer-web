import { Card } from "./Card";
import { ATLAS_NOTICE } from "@/content/atlasVersion";

type Props = {
  /** Qué hará esta pantalla cuando se implemente. */
  willDo?: string;
  /** Fase del backlog en la que se implementa. */
  phase?: string;
};

/**
 * PlaceholderCard — tarjeta "en construcción" para las pantallas de Fase 1.
 * No contiene lógica; solo comunica estado y alcance futuro.
 */
export function PlaceholderCard({ willDo, phase }: Props) {
  return (
    <Card>
      <div className="placeholder">
        <span className="placeholder__tag">En construcción · Fase 1 (scaffold)</span>
        {willDo ? <p>{willDo}</p> : <p>Pantalla pendiente de implementación.</p>}
        {phase ? <p className="muted">Se implementa en: {phase}.</p> : null}
        <p className="muted">{ATLAS_NOTICE}</p>
      </div>
    </Card>
  );
}
