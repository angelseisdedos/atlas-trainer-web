# 00 · PRODUCT BRIEF — Atlas Trainer (interno: Atlas Studio)

**Fecha:** 2026-06-26 · **Autor:** Cowork · **Estado:** especificación (Fase 0). **No se programa todavía.**

## 1. Qué es
Aplicación de **escritorio privada** para entrenar comunicación usando el **Atlas de Comunicación v2.1** como base de conocimiento. Uso personal del manager (Ángel). No se vende todavía, pero se diseña como **producto final serio, limpio, premium y escalable**.

- **Nombre provisional:** Atlas Trainer.
- **Nombre comercial interno:** Atlas Studio.

## 2. Para quién y para qué
- **Usuario:** una persona (abogado/divulgador jurídico) que quiere mejorar de forma sistemática: atención, claridad, narrativa, voz, persuasión ética, formatos.
- **Trabajo a resolver (JTBD):** "convertir el Atlas (un documento enorme) en un entrenamiento diario accionable, con lecciones, deberes, trabajos, práctica por formato, evaluación con rúbricas y progreso medible, sin perder rigor ni las advertencias de estado".

## 3. Principios de producto
1. **Entrenar, no leer.** El Atlas se consume como práctica (lecciones → deberes → trabajos → evaluación), apoyado en evidencia de aprendizaje (recuperación, espaciado).
2. **Privado y local.** Sin servidor, sin cloud, sin cuentas externas. Datos en SQLite local.
3. **Trazabilidad al Atlas.** Todo lo entrenable enlaza a su **módulo origen** y conserva su **estado de evidencia** y **pendientes**.
4. **Honestidad de estado.** La app muestra siempre que el Atlas es "revisado provisional reforzado — no definitivo, no validado, no publicable"; nada se presenta como validado.
5. **Premium y sobrio.** UI limpia, rápida, modo claro/oscuro (oscuro como futuro cercano), sin ruido.
6. **Escalable, no sobre-construido.** Arquitectura preparada para un futuro SaaS, **sin** construir SaaS ahora.

## 4. Alcance del MVP
- Login local (PIN/contraseña local; "recordar sesión").
- Dashboard, Lecciones, Trabajos, Deberes, Práctica por formato, Biblioteca, Progreso, Evaluación (rúbricas), Ajustes (export/import/reset).
- **Curriculum de 4 semanas** (no los 53 módulos). Seed inicial: 12 lecciones, 12 deberes, 4 trabajos, 6 rúbricas.
- Contenido sembrado **derivado** del Atlas v2.1 (sin inventar doctrina), con pendientes y advertencias visibles.

## 5. Fuera de alcance (ahora)
App vendible, instalador de distribución pública, backend/servidor, pagos, IA integrada, cloud, multiusuario real, los 53 módulos completos como curso, descongelar Comunicadores, subir módulos a "validado internamente".

## 6. Reglas de contenido heredadas del Atlas (vinculantes)
- No inventar doctrina nueva; no cerrar fuentes; no convertir módulos en "validado internamente".
- **Comunicadores** aparece solo como "Congelado — pendiente de verificación" (no material cerrado).
- Conservar advertencias: no definitivo, no validado, no publicable sin revisión; fuentes primarias pendientes; datos jurídicos/fiscales/deontológicos pendientes.

## 7. Stack propuesto (resumen; detalle en 02 y 12)
**Tauri + React + TypeScript + SQLite local.** Sin servidor, sin pagos, sin cloud, sin IA en v1. Electron documentado como alternativa (no elegida).

## 8. Criterio de éxito de esta fase (Fase 0)
Que el manager pueda decidir: qué app se construye, con qué tecnología, qué pantallas, qué datos, qué lecciones/deberes/trabajos iniciales, qué se programa primero y qué queda fuera del MVP.

## 9. Mapa de entregables de Fase 0
`00` Brief (este) · `01` PRD · `02` Arquitectura técnica · `03` Modelo de datos SQLite · `04` Mapa de pantallas/UX · `05` User flows · `06` Sistema de lecciones · `07` Trabajos y deberes · `08` Evaluación y rúbricas · `09` Curriculum MVP (4 semanas) · `10` Seed data · `11` Backlog de desarrollo · `12` Decisiones técnicas · `13` Riesgos y límites · `14` Resumen para el manager.
