// domain/stateMachines.ts
// STUB (Fase 1) — máquinas de estado de trabajos y deberes. Sin transiciones forzadas todavía.
// Implementación real en Fase 5 (ver docs/07_Sistema_Trabajos_Deberes.md).

export type WorkStatus = "pendiente" | "en_progreso" | "entregado" | "revisado" | "repetido";
export type HomeworkStatus = "pendiente" | "hecho";

export const WORK_TRANSITIONS: Record<WorkStatus, WorkStatus[]> = {
  pendiente: ["en_progreso"],
  en_progreso: ["entregado"],
  entregado: ["revisado"],
  revisado: ["repetido"],
  repetido: ["en_progreso"],
};

/** canTransition — TODO (Fase 5): validar transición. Stub permisivo basado en el mapa. */
export function canTransition(from: WorkStatus, to: WorkStatus): boolean {
  return WORK_TRANSITIONS[from]?.includes(to) ?? false;
}
