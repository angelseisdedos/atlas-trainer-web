# 04 · MAPA DE PANTALLAS / UX — Atlas Trainer

**Fecha:** 2026-06-26. Estilo: premium, sobrio, mucho espacio en blanco, jerarquía clara, badges de estado siempre visibles. Modo claro (oscuro preparado).

## 1. Navegación global
- **Sidebar izquierda** (persistente tras login): Dashboard · Lecciones · Trabajos · Deberes · Práctica · Biblioteca · Progreso · Evaluación · Ajustes.
- **Topbar**: nombre de zona · racha (🔥 n días) · badge global de estado del Atlas ("v2.1 · provisional, no validado").
- **Badges de estado** reutilizables: `Evidencia: alta/media/baja/práctica/hipótesis/pendiente`, `Congelado`, `Bloqueado validación`, `Pendiente verificación`.

## 2. Pantallas

### P0 · Login
- Logo "Atlas Trainer / Atlas Studio".
- Campo PIN/contraseña · checkbox "Recordar sesión".
- Texto pequeño: "Seguridad local básica, no empresarial. Datos solo en este equipo."
- Acción: Entrar. (Primer arranque: crear PIN.)

### P1 · Dashboard
Tarjetas (grid):
1. **Hoy**: lección recomendada (título, módulo, duración) + botón Empezar.
2. **Deberes pendientes**: lista corta con tiempo estimado.
3. **Progreso por bloques**: barras I–VI + transversales.
4. **Racha**: días consecutivos + mini-calendario.
5. **Últimos trabajos**: estado (pendiente/en progreso/...).
6. **Próximos repasos**: cola de repetición espaciada.
7. **Avisos**: si la lección/módulo de hoy tiene `[PENDIENTE DE VERIFICACIÓN PRIMARIA]` o pendientes jurídicos → banner ámbar.

### P2 · Lecciones (lista + detalle)
- **Lista**: filtro por bloque/semana; cada card con título, módulo, duración, badge de evidencia, % completado.
- **Detalle** (ver `06`): objetivo · contenido resumido · principios · técnicas · errores · ejercicios · estado de evidencia · **pendientes visibles** · botón "Marcar completada" + "Programar repaso".

### P3 · Trabajos (lista + detalle)
- Lista por estado (pendiente/en progreso/entregado/revisado/repetido) y por semana.
- Detalle: objetivo · formato · módulo · instrucciones · entregable esperado · editor de entrega (texto/ruta a archivo) · **rúbrica** asociada · botón "Entregar" → pasa a "entregado".

### P4 · Deberes
- Vista tipo checklist diaria/semanal; cada deber: módulo, dificultad, tiempo, frecuencia, estado, botón "Hecho" + "Repetir".
- Filtro: hoy / esta semana / por módulo.

### P5 · Práctica por formato
- 7 "entrenadores": vídeo corto · conversación con cliente · podcast · charla · texto escrito · redes · negociación/venta ética.
- Cada entrenador: módulos que prioriza + lista de ejercicios concretos + temporizador (para grabaciones) + registro en `practice_sessions`.

### P6 · Biblioteca
- Pestañas: **Módulos · Bloques · Patrones · Leyes · Fichas EV · Pendientes · Glosario(futuro)**.
- **Comunicadores**: pestaña visible pero con estado **"Congelado — pendiente de verificación"** y contenido bloqueado (solo la nota de estado).
- Buscador. Cada ficha muestra su estado de evidencia y enlaza a la lección/trabajo relacionado.

### P7 · Progreso
- Resumen: lecciones/deberes/trabajos completados; módulos entrenados; **dominio estimado** por módulo; **puntos débiles** (rúbricas bajas); **próximos repasos**.
- Gráfico de evolución de rúbricas por dimensión.

### P8 · Evaluación
- Acceso a rúbricas; aplicar rúbrica a una entrega: sliders 1–5 por dimensión + comentario; guarda en `rubric_scores`.
- Historial de evaluaciones.

### P9 · Ajustes
- Exportar datos · Importar backup · Resetear progreso · Ver ruta del archivo SQLite · Tema claro/oscuro (futuro) · Versión de Atlas usada (v2.1 + estado).

## 3. Componentes transversales
- **StatusBadge**, **PendingBanner**, **EvidencePill**, **RubricSlider**, **StreakChip**, **ProgressBar**, **LessonCard**, **WorkCard**, **HomeworkRow**.

## 4. Tono visual
Tipografía legible (sistema/Inter), paleta sobria (neutros + 1 acento), tarjetas con sombras suaves, iconografía discreta. Sin gamificación ruidosa (la racha es discreta). Accesibilidad: contraste AA, navegación por teclado.

## 5. Estados vacíos
Cada zona define su empty state (p. ej. "Aún no hay trabajos entregados — empieza por el Trabajo de la Semana 1").
