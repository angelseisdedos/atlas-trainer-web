// domain/spacing.ts
// STUB (Fase 1) — repetición espaciada. Sin lógica real todavía.
// En Fase 4/6 se implementará un algoritmo tipo SM-2 simplificado (ver docs/12_Decisiones_Tecnicas.md, asuntos abiertos).

export interface ReviewItem {
  refType: "lesson" | "homework" | "module";
  refId: string;
  intervalDays: number;
  ease: number;
  dueAt: string; // ISO-8601
}

/**
 * scheduleNextReview — TODO (Fase 4/6).
 * Calculará el próximo intervalo según el desempeño. Stub: devuelve el ítem sin cambios.
 */
export function scheduleNextReview(item: ReviewItem, _quality?: number): ReviewItem {
  // TODO: implementar SM-2 simplificado.
  return item;
}
