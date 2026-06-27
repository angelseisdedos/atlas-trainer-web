# 12 · DECISIONES TÉCNICAS (ADR) — Atlas Trainer

**Fecha:** 2026-06-26. Registro de decisiones. Formato: decisión · motivo · alternativas · estado.

## ADR-1 · Framework de escritorio: Tauri (no Electron)
- **Decisión:** Tauri.
- **Motivo:** binarios ligeros, menor RAM, encaje con "premium/privado/local", buena integración con SQLite y sistema de archivos; webview del SO.
- **Alternativa:** Electron (más ecosistema npm, SQLite trivial con better-sqlite3, pero pesado y con más recursos). **Documentada, no elegida.**
- **Estado:** aceptada. *Cambio solo si aparece una razón técnica fuerte (p. ej. incompatibilidad de webview en el equipo objetivo); en tal caso, documentar y consultar antes.*

## ADR-2 · UI: React + TypeScript
- **Decisión:** React + TS.
- **Motivo:** madurez, tipado, componibilidad; encaja con Tauri.
- **Alternativa:** Svelte (más ligero) — válida, pero React maximiza familiaridad y reutilización futura.
- **Estado:** aceptada.

## ADR-3 · Persistencia: SQLite local
- **Decisión:** SQLite en disco local (`atlas_trainer.db`).
- **Motivo:** local, sin servidor, relacional, portable; ideal para datos de progreso + seed.
- **Acceso:** `tauri-plugin-sql` (preferido) o capa Rust con `rusqlite`.
- **Estado:** aceptada.

## ADR-4 · Separación contenido Atlas vs progreso usuario
- **Decisión:** tablas de contenido (seed, solo lectura para el usuario) separadas de tablas de progreso (mutables).
- **Motivo:** trazabilidad, integridad del Atlas, recompilación/actualización de contenido sin tocar el progreso.
- **Estado:** aceptada (ver `03`).

## ADR-5 · Seguridad local básica (declarada)
- **Decisión:** PIN/contraseña hasheada local; sin cifrado de DB en MVP.
- **Motivo:** uso personal; simplicidad. **Aviso explícito** de que es seguridad local, no empresarial.
- **Alternativa futura:** SQLCipher para cifrar la DB.
- **Estado:** aceptada con límite documentado (ver `13`).

## ADR-6 · Sin IA en v1
- **Decisión:** evaluación humana con rúbricas; sin IA integrada.
- **Motivo:** orden del manager; evita dependencia externa/cloud; mantiene privacidad.
- **Estado:** aceptada. (Futuro: evaluación IA con calibración humana.)

## ADR-7 · Sin servidor / cloud / pagos / multiusuario real
- **Decisión:** todo local, monousuario (con `users`/`sessions` preparados para el futuro).
- **Motivo:** alcance MVP; privacidad; coste cero.
- **Estado:** aceptada.

## ADR-8 · Estado de la app desacoplado (dominio puro)
- **Decisión:** lógica de negocio (spacing, scoring, máquinas de estado) en servicios puros TS, testeables, sin tocar UI ni SQL.
- **Motivo:** mantenibilidad y posible reutilización en un futuro backend.
- **Estado:** aceptada.

## ADR-9 · Contenido derivado, no copia íntegra del Atlas
- **Decisión:** el seed destila lo entrenable (lecciones/deberes/trabajos) y enlaza al módulo origen; no vuelca los módulos completos.
- **Motivo:** la fuente viva sigue siendo el Atlas modular (Regla de Integración); evita duplicar y desincronizar doctrina.
- **Estado:** aceptada.

## ADR-10 · Versionado de contenido
- **Decisión:** `app_settings.atlas_version = "v2.1 — ..."`; el seed se reimporta cuando el Atlas avance (v2.2…), sin borrar progreso del usuario.
- **Motivo:** trazabilidad y actualización limpia.
- **Estado:** aceptada.

## Asuntos abiertos (decidir en implementación)
- Librería de hashing (Argon2 vía Rust vs WebCrypto).
- Store de estado (Zustand vs Context+reducers).
- Algoritmo exacto de spacing (SM-2 simplificado u otro) y fórmula de `mastery_estimate`.
- Formato de backup (copia binaria de DB + JSON, o solo JSON portable).
