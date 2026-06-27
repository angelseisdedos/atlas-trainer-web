# FASE 1 · SCAFFOLD — RESUMEN PARA EL MANAGER

**Fecha:** 2026-06-26 · **Autor:** Cowork. **Proyecto:** `atlas-trainer/`.

## Qué se ha creado
El **cimiento técnico** de Atlas Trainer (Tauri + React + TypeScript + Vite), listo para abrir una ventana de escritorio con navegación entre pantallas placeholder:
- Configuración completa (TS, Vite, Tauri, router, estilos, scripts).
- **Layout premium**: sidebar + topbar + contenido, con **badge global** "Atlas v2.1 · provisional · no validado · no publicable".
- **10 pantallas placeholder** (Login + 9 zonas), cada una con título, descripción y aviso "en construcción".
- **8 componentes base** y **stubs** de las capas `domain/` y `data/` (sin lógica real).
- **Comunicadores** se muestra como "Congelado — pendiente de verificación".
- Documentación de Fase 0 copiada en `docs/` + README.

## Cómo se ejecuta (en tu equipo)
```
npm install
npm run tauri:dev      # abre la ventana de escritorio (compila Rust la 1ª vez)
# alternativas:
npm run dev            # solo UI web en http://localhost:1420
npm run typecheck      # comprobar tipos
```
Requisitos: Node 18+, Rust (rustup) y dependencias de Tauri del SO.

## Qué pantallas existen
Login · Dashboard · Lecciones · Trabajos · Deberes · Práctica · Biblioteca · Progreso · Evaluación · Ajustes (todas placeholder).

## Qué queda pendiente
- **Fase 2:** login local real + protección de rutas.
- **Fase 3:** SQLite real (migraciones) + carga de **seed** MVP.
- **Fases 4–7:** lecciones, deberes/trabajos, rúbricas, progreso/dashboard reales.
- **Fases 8–10:** export/import, empaquetado, pulido visual + modo oscuro.

## Verificación
- ✅ Estructura coincide con la arquitectura; imports íntegros; sin backend/cloud/IA; login no funcional; sin DB ni seed; README y docs presentes.
- ⏳ **Pendiente de hacer en tu equipo:** `npm install` + `npm run tauri:dev` para confirmar que **abre la ventana** y que `typecheck` da 0 errores. No pude ejecutarlo en mi entorno (sin toolchain Rust/Tauri ni GUI). El código está preparado para ello.

## ¿Fase 1 lista para pasar a Fase 2?
**Sí, a falta de la comprobación local de arranque.** Recomiendo que ejecutes `npm install && npm run tauri:dev` una vez; si la ventana abre y se navega entre pantallas, damos la Fase 1 por cerrada y, con tu orden, paso a **Fase 2 (login local + layout)** o **Fase 3 (SQLite + seed)**.

> No he iniciado Fase 2. Me detengo aquí a la espera de tu decisión.
