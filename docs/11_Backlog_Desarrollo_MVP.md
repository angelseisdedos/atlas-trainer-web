# 11 · BACKLOG DE DESARROLLO (MVP) — Atlas Trainer

**Fecha:** 2026-06-26. Fases secuenciales. **Programación no iniciada** (a la espera de orden del manager).

## Fase 0 — Especificación ✅ (esta entrega)
Brief, PRD, arquitectura, modelo de datos, UX, flows, sistemas (lecciones/trabajos/deberes/evaluación), curriculum, seed, backlog, decisiones, riesgos, resumen.
**Salida:** los 15 documentos de `atlas_trainer_app/`. **Hito:** el manager aprueba alcance/tecnología.

## Fase 1 — Scaffold técnico
- Inicializar proyecto **Tauri + React + TS**; estructura de carpetas (ver `02`).
- Linter/formatter, theming base (tokens claro), router con rutas vacías por zona.
- Integrar acceso SQLite (plugin sql o capa Rust) sin esquema todavía.
**Aceptación:** la app abre una ventana con navegación entre pantallas placeholder.

## Fase 2 — Login local + layout
- Crear acceso (primer arranque) + login con PIN/contraseña hasheada; "recordar sesión".
- Layout premium: sidebar + topbar + badge de estado del Atlas.
- Aviso "seguridad local básica".
**Aceptación:** login funcional, navegación protegida, estado de sesión persistente.

## Fase 3 — Base SQLite + seed
- Migraciones de las 18 tablas (`03`).
- Loaders de **seed MVP** (`10`) idempotentes; `app_settings` con `atlas_version`.
- Repos de lectura básicos.
**Aceptación:** la DB se crea, se siembra y se consulta; ruta visible en Ajustes.

## Fase 4 — Lecciones
- Lista + detalle (`06`): pasos tipados, badges de evidencia, pendientes visibles.
- "Marcar completada" → crea ítem en `review_queue`.
**Aceptación:** las 12 lecciones se ven, se completan y programan repaso.

## Fase 5 — Deberes y trabajos
- Deberes: checklist, estados, repetibles a la cola.
- Trabajos: detalle, editor de entrega, máquina de estados (`07`).
**Aceptación:** 12 deberes y 4 trabajos completables; entregas guardadas en `submissions`.

## Fase 6 — Rúbricas / evaluación
- Aplicar rúbrica (sliders 1–5 + comentario) a una entrega (`08`).
- Cálculo de `mastery_estimate` (servicio puro).
**Aceptación:** 6 rúbricas operativas; evaluación cambia estado a "revisado" y actualiza dominio.

## Fase 7 — Progreso / dashboard
- Dashboard (lección de hoy, deberes, progreso, racha, últimos trabajos, repasos, avisos).
- Pantalla Progreso (resumen, gráficos de rúbricas, puntos débiles).
**Aceptación:** dashboard y progreso reflejan datos reales.

## Fase 8 — Export / import / backup
- Comandos Tauri: exportar (DB + JSON), importar (validando versiones), reset progreso.
**Aceptación:** backup/restauración y reset funcionan; el seed se conserva tras reset.

## Fase 9 — Empaquetado escritorio
- Build local Tauri para el SO objetivo (sin firma/distribución pública).
**Aceptación:** binario ejecutable local en el equipo del manager.

## Fase 10 — Mejora visual
- Pulido premium (microinteracciones discretas, estados vacíos, accesibilidad AA, modo oscuro).
**Aceptación:** UI final cuidada; modo oscuro disponible.

## Prioridad / camino crítico
Fases 1→3 son cimiento; 4→7 son el núcleo de valor; 8 es seguridad de datos; 9 entrega usable; 10 acabado. **MVP mínimo usable = Fases 1–7 + 8.**

## Estimación cualitativa (orientativa, sin comprometer)
- Cimiento (1–3): la parte con más fricción nativa.
- Núcleo (4–7): la mayor parte del trabajo de producto.
- 8–10: incremental.

## Fuera del backlog MVP (futuro)
Multiusuario real, sincronización/cloud, IA de evaluación, pagos, distribución firmada, curriculum completo de 53 módulos, descongelación de Comunicadores.
