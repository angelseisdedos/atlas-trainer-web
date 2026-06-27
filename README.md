# Atlas Trainer — Web privada (Vite + React + TS + Supabase)

App **privada** para entrenar con el Atlas de Comunicación v2.1. **No publicable** (login + `noindex`). Despliegue en Vercel; datos en Supabase.

## Estado
Web W1 (scaffold) + W2 parcial (Supabase Auth + esquema). Pantallas placeholder navegables tras login. Aún sin lecciones/datos reales (W3+).

## Stack
Vite + React 18 + TypeScript (SPA) · **Supabase** (Postgres + Auth + RLS) · Vercel (host + dominio de prueba).

## Variables de entorno
`VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY` (publishable). En local: `.env.local` (ya incluido con el proyecto `atlas-trainer`). En Vercel: Project Settings → Environment Variables.

- Proyecto Supabase: **atlas-trainer** (ref `cyrsoelaxfvslucatkfi`, eu-west-1).
- URL: `https://cyrsoelaxfvslucatkfi.supabase.co`

## Desarrollo
```bash
npm install
npm run dev        # http://localhost:1420
npm run typecheck
npm run build      # genera dist/ (lo que despliega Vercel)
```

## Crear el primer usuario (login privado)
La pantalla de login **solo inicia sesión** (no hay registro público). Crea tu usuario una vez:
- **Opción A (recomendada):** Supabase → Authentication → Users → *Add user* (email + contraseña). Marca "Auto-confirm".
- **Opción B:** habilita signups temporalmente y usa un formulario de alta; luego desactívalos.

Al crearse el usuario, un trigger crea su fila en `profiles` automáticamente.

## Desplegar en Vercel (GitHub → Vercel)
1. Sube esta carpeta a un repo **privado** de GitHub (`atlas-trainer-web`).
2. Vercel → *Add New Project* → importa el repo. Framework: **Vite** (autodetectado). Build: `npm run build`, output `dist`.
3. Añade las **env vars** `VITE_SUPABASE_URL` y `VITE_SUPABASE_ANON_KEY`.
4. Deploy → obtienes `https://atlas-trainer-web.vercel.app` (dominio de prueba).
5. (Opcional) Domains → añade tu dominio propio (CNAME).

> `vercel.json` ya incluye el rewrite SPA y la cabecera `X-Robots-Tag: noindex`.

## Privacidad / estado del Atlas
- Todo detrás de login; RLS aísla los datos por usuario; `noindex` en meta y cabecera.
- La publishable/anon key es pública **por diseño**; la seguridad la da RLS. **No** pongas la `service_role` en el frontend.
- El Atlas sigue **provisional, no validado, no publicable**; Comunicadores **congelado**; fuentes y datos jurídicos/fiscales/deontológicos **pendientes**.

## Base de datos
Esquema aplicado (migración `atlas_trainer_schema_v1`): tablas de contenido (blocks, modules, lessons, lesson_steps, assignments, homework, rubrics, atlas_sources, pending_flags, app_settings) + tablas de usuario (profiles, submissions, rubric_scores, practice_sessions, progress, review_queue, notes), con **RLS**. El **seed** del contenido MVP se cargará en W3.

## Reutilización
La UI (componentes, pantallas, estilos), `domain/` y `content/atlasVersion` provienen del scaffold de escritorio (Fase 1). El escritorio Tauri (`../atlas-trainer/`) se conserva como referencia; esta web lo sustituye como producto activo.
