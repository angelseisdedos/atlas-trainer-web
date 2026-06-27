# FASE 1 · SCAFFOLD — CHANGELOG

**Fecha:** 2026-06-26 · **Autor:** Cowork. **Proyecto:** `atlas-trainer/`. **Stack:** Tauri 2 + React 18 + TypeScript + Vite.

## Creado
### Configuración
- `package.json` (scripts: dev, build, typecheck, tauri:dev, tauri:build), `tsconfig.json`, `tsconfig.node.json`, `vite.config.ts` (alias `@`, puerto 1420), `index.html`, `.gitignore`.

### UI (React/TS)
- `src/main.tsx` (entrada, RouterProvider), `src/app/router.tsx` (rutas), `src/app/nav.ts` (9 zonas de navegación).
- **Layout**: `src/components/AppShell.tsx`, `Sidebar.tsx`, `Topbar.tsx`.
- **Componentes base**: `StatusBadge.tsx`, `ScreenHeader.tsx`, `PlaceholderCard.tsx`, `Button.tsx`, `Card.tsx`.
- **10 pantallas placeholder**: `Login`, `Dashboard`, `Lecciones`, `Trabajos`, `Deberes`, `Practica`, `Biblioteca`, `Progreso`, `Evaluacion`, `Ajustes`.
- **Estilos**: `src/styles/tokens.css` (modo claro + oscuro preparado), `globals.css`.
- **Contenido**: `src/content/atlasVersion.ts` (versión/estado/badge del Atlas v2.1).

### Capas preparadas (stubs, sin lógica real)
- `src/domain/spacing.ts`, `src/domain/scoring.ts`, `src/domain/stateMachines.ts`.
- `src/data/db.ts` (lanza error si se usa: SQLite en Fase 3), `src/data/repositories.ts`.

### Tauri (Rust)
- `src-tauri/tauri.conf.json` (ventana 1200×800, devUrl 1420, beforeDevCommand), `Cargo.toml` (tauri 2, sin plugins), `build.rs`, `src/main.rs` (solo crea ventana), `icons/README.md` (cómo generar iconos).

### Contenido / docs
- `seed/README.md` (vacío a propósito en Fase 1).
- `docs/` con los 10 documentos de Fase 0 + este changelog + el resumen manager.
- `README.md` raíz.

## Decisiones respetadas
- Tauri + React + TS (sin cambiar la decisión técnica). SQLite **preparado pero no implementado**. Sin backend, cloud, pagos, IA, multiusuario real, ni contenido completo del Atlas. No es SaaS.
- Comunicadores se muestra solo como "Congelado". Badge global de estado del Atlas en topbar y login.

## Verificación realizada (en este entorno)
- ✅ Estructura de carpetas coincide con la arquitectura (`02_Arquitectura_Tecnica.md`).
- ✅ 10 screens, 8 components, 3 domain, 2 data, content y app presentes.
- ✅ Todos los imports `@/...` resuelven a archivos existentes (chequeo estático).
- ✅ No hay backend/cloud/IA; login no funcional; sin DB real; sin seed cargado.
- ✅ README y docs de Fase 0 accesibles en `docs/`.

## No verificado aquí (requiere el equipo del manager)
- ⏳ `npm install`, `npm run tauri:dev` y la **apertura real de la ventana de escritorio**: **no se han ejecutado en este entorno** (no hay toolchain Rust/Tauri ni GUI disponible aquí). El código está listo para ello; debe ejecutarse localmente. `npm run typecheck` y `npm run dev` (UI web) también deben correrse en local para confirmar 0 errores de TypeScript.

## Notas
- `tauri:build` requiere generar iconos antes (`npm run tauri icon ...`), ver `src-tauri/icons/README.md`.
- La primera compilación de Rust puede tardar varios minutos.
