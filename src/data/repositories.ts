// data/repositories.ts
// STUB (Fase 1) — repositorios (única capa que conocerá SQL en el futuro).
// Definen la forma de la API de datos; sin implementación real hasta Fase 3+.

import type { Db } from "./db";

export interface LessonRepo {
  // list(): Promise<Lesson[]>;
  // getById(id: string): Promise<Lesson | null>;
}

export interface ProgressRepo {
  // getByModule(userId: string, moduleId: string): Promise<Progress | null>;
}

/** createRepositories — TODO (Fase 3): construir repos sobre la Db. */
export function createRepositories(_db: Db) {
  return {
    // lessons: ...,
    // progress: ...,
  };
}
