// domain/scoring.ts
// STUB (Fase 1) — cálculo de dominio estimado a partir de rúbricas. Sin lógica real todavía.
// En Fase 6 se implementará mastery_estimate (ver docs/08_Sistema_Evaluacion_Rubricas.md).

export interface RubricScore {
  rubricId: string;
  score: number; // 1..5
}

/**
 * masteryEstimate — TODO (Fase 6).
 * Combinará media de rúbricas recientes × factor de repaso × volumen mínimo.
 * Stub: media normalizada 0..1 (sin factores).
 */
export function masteryEstimate(scores: RubricScore[]): number {
  if (scores.length === 0) return 0;
  const avg = scores.reduce((s, r) => s + r.score, 0) / scores.length;
  return Math.max(0, Math.min(1, (avg - 1) / 4));
}
