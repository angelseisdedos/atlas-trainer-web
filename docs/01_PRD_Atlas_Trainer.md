# 01 · PRD — Atlas Trainer

**Fecha:** 2026-06-26 · **Versión:** 0.1 (especificación). **Estado del contenido base:** Atlas v2.1 "revisado provisional reforzado — no definitivo, no validado, no publicable".

## 1. Objetivo del producto
Convertir el Atlas v2.1 en un sistema de entrenamiento personal diario, medible y trazable, en una app de escritorio local y privada.

## 2. Usuario y contexto
Un único usuario local (manager). Sesiones de 15–45 min. Uso offline. Necesita: saber qué entrenar hoy, practicar con ejercicios concretos por formato, entregar trabajos, autoevaluarse con rúbricas y ver progreso real.

## 3. Requisitos funcionales (por zona)

### RF-1 · Login local
- Pantalla de login; **usuario local** (uno por defecto, soporta varios perfiles locales a futuro).
- **PIN o contraseña local** (hash local); opción **"recordar sesión"**.
- No es auth de servidor. **Aviso visible:** "Seguridad local básica, no seguridad empresarial".
- Sin recuperación por email (es local); recuperación = reset con backup.

### RF-2 · Dashboard
Muestra: **lección recomendada de hoy** · **deberes pendientes** · **progreso por bloques** · **racha de entrenamiento** · **últimos trabajos** · **próximos ejercicios (cola de repaso)** · **advertencias** si el módulo asociado tiene fuentes sin verificar (`[PENDIENTE DE VERIFICACIÓN PRIMARIA]`) o pendientes jurídicos.

### RF-3 · Lecciones
Estudiar el Atlas por unidades. Cada lección: **título · módulo origen · bloque · duración estimada · objetivo · contenido resumido · principios clave · técnicas · errores frecuentes · ejercicios · estado de evidencia · pendientes visibles**. (Detalle en `06`.)

### RF-4 · Trabajos (entregas grandes)
Cada trabajo: **título · objetivo · formato · módulo relacionado · instrucciones · entregable esperado · rúbrica · estado** (pendiente / en progreso / entregado / revisado / repetido). Ejemplos: guion de vídeo corto, explicación a cliente, apertura de charla, rediseño de texto jurídico, análisis de pieza propia, CTA ética, idea→pieza narrativa. (Detalle en `07`.)

### RF-5 · Deberes (tareas pequeñas repetibles)
Cada deber: **frecuencia · tiempo estimado · repetición · módulo · dificultad · fecha · estado**. Ejemplos: 3 aperturas, 5 errores de claridad, transformar frase técnica, 5 preguntas de curiosidad, grabar 60 s, analizar una CTA, reducir carga de un párrafo. (Detalle en `07`.)

### RF-6 · Práctica por formato
Entrenadores para: **vídeo corto · conversación con cliente · podcast · charla · texto escrito · redes sociales · negociación/venta ética**. Cada práctica conecta módulos del Atlas con ejercicios concretos. (Detalle en `06`/`07`.)

### RF-7 · Biblioteca
Navegar: **módulos · bloques · patrones · leyes · fichas EV · pendientes · advertencias · glosario (futuro)**. **Comunicadores** se muestra como **"Congelado — pendiente de verificación"** (no material cerrado).

### RF-8 · Progreso
Mide: lecciones completadas · trabajos entregados · deberes cumplidos · módulos entrenados · repetición · **dominio estimado** (derivado de rúbricas + repaso) · puntos débiles · próximos repasos (cola de repetición espaciada).

### RF-9 · Evaluación (rúbricas)
Rúbricas: **atención, claridad, curiosidad, carga cognitiva, estructura, emoción, persuasión ética, entrega oral, audiovisual, formato**. Escala **1–5** (1 No aplicado · 2 Aplicado débilmente · 3 Correcto · 4 Bueno · 5 Excelente). Permite **comentarios personales**. (Detalle en `08`.)

### RF-10 · Ajustes
**Exportar datos · importar backup · resetear progreso · ruta del archivo SQLite · modo oscuro/claro (futuro) · versión de Atlas usada** (v2.1, con su estado).

## 4. Requisitos no funcionales
- **Local, rápida, privada, sin servidor.** Persistencia **SQLite**.
- **Diseño premium** y limpio; arranque rápido (<2 s objetivo).
- **Escalable a SaaS** en el futuro **sin** construirlo ahora (capa de datos y dominio desacopladas de la UI).
- **Código ordenado.** **Separación estricta** entre *contenido del Atlas* (semilla, solo lectura para el usuario) y *datos de progreso del usuario* (mutables).
- **Trazabilidad:** todo lo entrenable referencia su **módulo origen** y su **estado de evidencia**.

## 5. Reglas de contenido (vinculantes)
No inventar doctrina; no cerrar fuentes; no marcar módulos como "validado internamente"; Comunicadores congelado; conservar advertencias de estado y pendientes (`[PENDIENTE DE VERIFICACIÓN PRIMARIA]`, `[PENDIENTE DE INVESTIGACIÓN]`, `[PENDIENTE: convención de plataforma, revisar 2026-06]`).

## 6. Métricas de producto (uso personal)
Adherencia (racha), deberes/semana, trabajos entregados, evolución de rúbricas por módulo, módulos con repaso al día. (No telemetría externa; todo local.)

## 7. Criterios de aceptación del MVP
- Login local funcional con "recordar sesión".
- Dashboard con lección de hoy + deberes + progreso + advertencias.
- 12 lecciones, 12 deberes, 4 trabajos navegables y completables.
- Evaluación con 6 rúbricas sembradas, puntuación 1–5 + comentarios.
- Progreso que refleja lecciones/deberes/trabajos y cola de repaso.
- Export/import de backup y reset.
- Comunicadores visible solo como "Congelado".
- Advertencias de estado presentes en toda la app.

## 8. Suposiciones y dependencias
- El contenido proviene del Atlas v2.1 (fuente viva modular); la app no edita el Atlas.
- La semilla es un **subconjunto MVP** (4 semanas), no el Atlas completo.
- Sin IA en v1 (la autoevaluación es humana, con rúbricas).
