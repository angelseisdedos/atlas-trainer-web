# 02 · ARQUITECTURA TÉCNICA — Atlas Trainer

**Fecha:** 2026-06-26 · **Stack elegido:** Tauri + React + TypeScript + SQLite local. Sin servidor, sin cloud, sin pagos, sin IA (v1).

## 1. Visión general
App de escritorio de una sola persona, 100% local. UI web (React/TS) renderizada dentro de una ventana nativa **Tauri** (binario pequeño, usa el webview del SO). La persistencia es **SQLite** en disco local. No hay backend remoto.

```
┌──────────────────────────────────────────────┐
│  Tauri shell (Rust)                            │
│  - ventana nativa, menús, file system          │
│  - comandos (IPC) export/import, ruta DB        │
│  - acceso SQLite (vía plugin sql o capa Rust)   │
│  ┌──────────────────────────────────────────┐  │
│  │  Webview: React + TypeScript (UI)          │  │
│  │  - router, pantallas, componentes          │  │
│  │  - estado (store) + capa de datos (repos)  │  │
│  └──────────────────────────────────────────┘  │
└──────────────────────────────────────────────┘
            │  (lee/escribe)
            ▼
   SQLite file  (atlas_trainer.db)
   + seed de contenido del Atlas (solo lectura lógica)
```

## 2. Capas de software (separación estricta)
1. **UI (React/TS):** componentes y pantallas; no contiene lógica de negocio ni SQL.
2. **Dominio/servicios (TS):** reglas (programación de repasos, cálculo de dominio, estados de trabajos/deberes). Puro, testeable.
3. **Repositorios/datos (TS):** acceso a SQLite (CRUD, queries). Única capa que conoce SQL.
4. **Capa nativa (Rust/Tauri):** comandos para operaciones de sistema (ruta DB, export/import de fichero, backups).
5. **Contenido del Atlas (seed):** datos de solo lectura para el usuario (módulos, lecciones, patrones, leyes, pendientes). **Separado** de los datos mutables de progreso.

> **Regla de oro:** *Contenido del Atlas* (semilla) y *Datos de progreso del usuario* viven en tablas distintas y no se mezclan. El usuario no edita el Atlas desde la app.

## 3. Acceso a SQLite
- Opción A (preferida): **plugin oficial `tauri-plugin-sql`** (SQLite) con migraciones declarativas.
- Opción B: capa Rust propia con `rusqlite` expuesta por comandos. Más control, más trabajo.
- **Migraciones** versionadas (carpeta `migrations/`), aplicadas al arranque. `app_settings.schema_version` controla el estado.
- **Seed**: scripts de inserción del contenido MVP (idempotentes), marcados con `atlas_version = v2.1`.

## 4. Estructura de carpetas propuesta (cuando se programe)
```
atlas-trainer/
  src-tauri/            # Rust: comandos, config, migraciones, bundler
    migrations/
    src/commands/       # export_backup, import_backup, get_db_path...
  src/                  # React + TS
    app/                # router, layout, providers
    screens/            # login, dashboard, lessons, works, homework, practice, library, progress, evaluation, settings
    components/         # UI reutilizable (cards, badges de estado, rúbrica...)
    domain/             # servicios puros (spacing, scoring, state machines)
    data/               # repos + queries SQLite + tipos
    content/            # tipos del contenido Atlas + loaders de seed
    styles/             # theming (claro/oscuro)
  seed/                 # JSON de contenido MVP (módulos, lecciones, deberes, trabajos, rúbricas, pendientes)
  docs/                 # esta especificación
```

## 5. Estado y navegación (UI)
- **Router**: React Router (o equivalente) con rutas por zona (ver `04`).
- **Estado**: store ligero (Zustand o Context+reducers). Estado de sesión (login) + caché de lecturas.
- **Theming**: claro por defecto; oscuro preparado (variables CSS/tokens).

## 6. Seguridad (local, básica — declarada)
- PIN/contraseña **hasheada** localmente (p. ej. Argon2/bcrypt vía Rust, o WebCrypto). No texto plano.
- "Recordar sesión": token local en almacenamiento del SO (no en texto plano).
- **Sin cifrado de DB en MVP** (opcional futuro: SQLCipher). Aviso explícito: seguridad local básica, el fichero DB es legible si alguien accede al equipo.
- Sin red: no se envían datos a ningún sitio.

## 7. Export / Import / Backup
- **Export**: copia del fichero SQLite + un JSON de progreso (portable). Comando nativo Tauri.
- **Import**: restaura desde backup (valida `schema_version` y `atlas_version`).
- **Reset progreso**: vacía tablas de usuario, conserva el seed de contenido.

## 8. Empaquetado
- Tauri genera binarios por SO (Windows `.msi`/`.exe`, macOS `.dmg`, Linux `.AppImage`/`.deb`). En MVP, **build local para uso propio** (no distribución pública, no firma de código todavía).

## 9. Escalabilidad futura (no se construye ahora)
- Dominio y repos desacoplados → permitirían un backend (API) y sincronización si algún día se hace SaaS.
- El modelo de datos ya distingue `users`/`sessions` para soportar multiusuario real más adelante.
- **No** se implementa: red, multiusuario real, pagos, IA, cloud.

## 10. Alternativa Electron (documentada, no elegida)
**Electron** (Node + Chromium) facilitaría ecosistema npm y SQLite (better-sqlite3) con menos fricción nativa, pero: binarios mucho más pesados, más RAM, peor encaje con el objetivo "premium ligero/privado". **Decisión:** Tauri. Si surge una razón técnica fuerte (p. ej. incompatibilidad de webview en el equipo objetivo, o necesidad de librerías solo-Node), se documentaría y se consultaría antes de cambiar. (Ver `12`.)
