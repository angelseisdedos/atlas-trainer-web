// data/db.ts
// STUB (Fase 1) — capa de acceso a SQLite. NO crea ni abre la base todavía.
// En Fase 3 se conectará con tauri-plugin-sql (o capa Rust) y se aplicarán migraciones
// según docs/03_Modelo_Datos_SQLite.md. Hasta entonces, no hay base real.

export const DB_FILENAME = "atlas_trainer.db";

export interface Db {
  // execute(sql: string, params?: unknown[]): Promise<void>;
  // select<T>(sql: string, params?: unknown[]): Promise<T[]>;
}

/** getDb — TODO (Fase 3). Lanzará si se invoca en Fase 1 (no hay DB todavía). */
export async function getDb(): Promise<Db> {
  throw new Error("[Fase 1] SQLite no implementado todavía. Se conecta en Fase 3.");
}
