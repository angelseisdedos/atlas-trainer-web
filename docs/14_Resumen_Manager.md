# 14 · RESUMEN PARA EL MANAGER — Atlas Trainer (Fase 0)

**Fecha:** 2026-06-26 · **Autor:** Cowork. **Estado:** especificación de producto + plan técnico. **No se ha programado nada.**

## Qué se ha hecho
Carpeta `atlas_trainer_app/` con los **15 documentos** de Fase 0 que permiten decidir y, después, construir el MVP:
00 Brief · 01 PRD · 02 Arquitectura técnica · 03 Modelo de datos SQLite (18 tablas) · 04 Mapa de pantallas/UX · 05 User flows · 06 Sistema de lecciones · 07 Trabajos y deberes · 08 Evaluación y rúbricas · 09 Curriculum MVP (4 semanas) · 10 Seed data (JSON) · 11 Backlog de desarrollo (Fases 0–10) · 12 Decisiones técnicas (ADR) · 13 Riesgos y límites · 14 este resumen.

## Decisiones clave que puedes aprobar
1. **Qué app:** escritorio privada, local, premium, monousuario, "Atlas Trainer / Atlas Studio".
2. **Tecnología:** **Tauri + React + TypeScript + SQLite local**; sin servidor/cloud/pagos/IA. (Electron documentado como plan B.)
3. **Pantallas:** Login local · Dashboard · Lecciones · Trabajos · Deberes · Práctica por formato · Biblioteca · Progreso · Evaluación · Ajustes.
4. **Datos:** 18 tablas con **separación estricta** entre contenido del Atlas (seed) y progreso del usuario; todo entrenable enlaza a su **módulo origen**.
5. **Lecciones iniciales:** 12 (curriculum de 4 semanas).
6. **Deberes y trabajos:** 12 deberes + 4 trabajos grandes + 6 rúbricas, sembrados.
7. **Qué se programa primero:** Fases 1→3 (scaffold, login, SQLite+seed) → 4→7 (núcleo: lecciones, deberes/trabajos, rúbricas, dashboard) → 8 (backup) → 9–10 (empaquetado y pulido).
8. **Qué queda fuera del MVP:** SaaS, IA, cloud, pagos, multiusuario real, 53 módulos completos, descongelar Comunicadores, versión publicable.

## Conservación del estado del Atlas (vinculante)
La app **no** inventa doctrina, **no** cierra fuentes, **no** valida módulos, **no** usa Comunicadores como contenido cerrado y **no** convierte el Atlas en publicable. Mantiene visibles las advertencias: no definitivo, no validado, no publicable; fuentes primarias pendientes; datos jurídicos/fiscales/deontológicos pendientes; convenciones de plataforma marcadas.

## Curriculum MVP (4 semanas) — resumen
- **S1** Atención, Curiosidad, Claridad, Carga cognitiva.
- **S2** Estructura, Narrativa, Analogías, Memoria.
- **S3** Voz, Dicción, Pausas, Entrega.
- **S4** Persuasión ética, Objeciones, CTA, Formato.
Cada semana: 3 lecciones · 3 deberes · 1 trabajo · 1 autoevaluación.

## Riesgos principales (y mitigación)
Que la app parezca "validar" el Atlas (→ badges de estado y avisos en todo); fricción nativa Tauri/SQLite (→ spike en Fase 1, Electron como plan B); DB local sin cifrar (→ límite declarado, futuro SQLCipher); scope creep a SaaS (→ backlog cerrado).

## Decisión que se te pide
¿Apruebas (a) el **producto y su alcance MVP**, (b) la **tecnología Tauri+React+TS+SQLite**, y (c) el **curriculum/seed de 4 semanas**? Con tu visto bueno, el siguiente paso sería **Fase 1 (scaffold técnico)**.

> No he iniciado programación, ni instalador, ni backend, ni IA, ni cloud. Me detengo aquí a la espera de tu decisión.
