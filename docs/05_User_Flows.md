# 05 · USER FLOWS — Atlas Trainer

**Fecha:** 2026-06-26. Flujos principales del usuario único (manager). Notación simple paso→paso.

## F0 · Primer arranque (onboarding mínimo)
1. App abre → no hay usuario → pantalla "Crear acceso".
2. Usuario fija nombre + PIN/contraseña (se hashea local).
3. App ejecuta migraciones SQLite + carga **seed MVP** (contenido Atlas v2.1).
4. Aviso de estado: "Atlas v2.1 — provisional, no validado, no publicable". Aceptar.
5. Entra al Dashboard (Semana 1 activa).

## F1 · Login recurrente
1. App abre → si "recordar sesión" activo y token válido → Dashboard directo.
2. Si no → P0 Login → PIN → Dashboard.

## F2 · Sesión de entrenamiento diaria (núcleo)
1. Dashboard → "Hoy: lección recomendada" → Empezar.
2. Lección: leer objetivo → principios → técnicas → errores → hacer ejercicio(s) embebidos.
3. "Marcar completada" → app **programa repaso** (review_queue, intervalo inicial) y actualiza progreso.
4. Dashboard sugiere **deberes pendientes** → completar 1–2 → marcar "Hecho".
5. (Opcional) abrir **Práctica por formato** → ejercicio cronometrado → guarda practice_session.

## F3 · Hacer un deber
1. Deberes → elegir deber (módulo, dificultad, tiempo) → Empezar.
2. Realizar la tarea (fuera o dentro de la app: texto/nota/grabación local).
3. Registrar resultado/nota → estado "Hecho" → si repetible, vuelve a la cola con fecha futura.

## F4 · Entregar un trabajo (entrega grande)
1. Trabajos → seleccionar Trabajo de la Semana → leer instrucciones + entregable esperado + rúbrica.
2. Estado pasa a "en progreso"; el usuario redacta/adjunta (texto o ruta a archivo local).
3. "Entregar" → estado "entregado".
4. Ir a **Evaluación** → aplicar rúbrica (1–5 por dimensión + comentario) → estado "revisado".
5. Si la nota es baja → opción "Repetir" → crea nueva submission ligada (estado "repetido").

## F5 · Autoevaluación con rúbrica
1. Evaluación → elegir entrega (o pieza propia) → seleccionar rúbricas aplicables.
2. Puntuar 1–5 por dimensión + comentario personal.
3. Guardar → actualiza dominio estimado del módulo y puntos débiles.

## F6 · Repaso espaciado
1. Dashboard "Próximos repasos" muestra ítems con `due_at` ≤ hoy.
2. Hacer repaso → autoevaluar rápido (¿lo recuerdo/aplico?) → app ajusta `interval_days`/`ease` y reprograma.

## F7 · Explorar Biblioteca
1. Biblioteca → pestaña (Módulos/Patrones/Leyes/Fichas EV/Pendientes).
2. Abrir ficha → ver estado de evidencia + pendientes + enlaces a lección/trabajo.
3. Comunicadores → se ve la **nota de estado "Congelado"**, sin contenido cerrado.

## F8 · Backup / restauración
1. Ajustes → Exportar → genera copia (DB + JSON progreso) en ruta elegida.
2. Ajustes → Importar → seleccionar backup → validar versión → restaurar.
3. Ajustes → Resetear progreso → confirma → vacía tablas de usuario (conserva seed).

## F9 · Ver progreso
1. Progreso → resumen + gráficos de rúbricas + puntos débiles + repasos.
2. Click en un módulo débil → atajo a su lección/deberes para reforzar.

## Reglas de flujo (estado)
- Estados de **trabajo**: pendiente → en_progreso → entregado → revisado → (repetido).
- Estados de **deber**: pendiente → hecho → (recola si repetible).
- Una lección "completada" siempre crea/actualiza un ítem en `review_queue`.
- Las **advertencias** (pendientes de verificación/jurídicos) se muestran en lección, trabajo y biblioteca; nunca se ocultan.
