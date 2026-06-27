# 13 · RIESGOS Y LÍMITES — Atlas Trainer

**Fecha:** 2026-06-26.

## 1. Riesgos de contenido
| Riesgo | Mitigación |
|---|---|
| Que la app "valide" implícitamente módulos no validados | Badges de estado en toda la app; ningún flujo marca "validado internamente"; aviso global del Atlas v2.1. |
| Inventar doctrina al destilar lecciones | Regla ADR-9: contenido derivado del Atlas v2.1; nada que no esté en la fuente. Revisión del manager del seed. |
| Usar datos jurídicos/fiscales sin verificar | `[PENDIENTE DE INVESTIGACIÓN]` visible; trabajos con esos datos avisan; reservado a Ángel/editor. |
| Tratar Comunicadores como material cerrado | Solo aparece como "Congelado — pendiente de verificación"; sin contenido entrenable. |
| Convertir mitos en consejos | Lecciones incluyen "qué NO afirmar" (8 s, 93% no verbal, estilos de aprendizaje, color, etc.). |
| Desincronización Atlas↔app al avanzar a v2.2 | `atlas_version` + reimport de seed sin borrar progreso (ADR-10). |

## 2. Riesgos técnicos
| Riesgo | Mitigación |
|---|---|
| Fricción nativa de Tauri/SQLite en el equipo objetivo | Validar en Fase 1 (spike) antes de avanzar; Electron documentado como plan B. |
| Pérdida de datos (DB local) | Export/import de backup (Fase 8); recomendación de copia periódica. |
| Acoplar lógica a la UI (deuda) | Dominio puro y repos separados (ADR-8). |
| Migraciones de esquema rompiendo datos | Migraciones versionadas + `schema_version`; pruebas antes de release local. |
| Alcance que crece (scope creep) hacia SaaS | Backlog cerrado del MVP; "fuera de alcance" explícito. |

## 3. Riesgos de seguridad/privacidad (uso personal)
| Riesgo | Mitigación / límite |
|---|---|
| DB sin cifrar legible si alguien accede al equipo | **Límite declarado:** seguridad local básica; futuro SQLCipher. Aviso en login y Ajustes. |
| PIN débil | Hash local; recomendación de PIN no trivial; sin recuperación por email (es local). |
| "Recordar sesión" en equipo compartido | Aviso; opción desactivable. |

## 4. Límites explícitos del MVP (no hace)
- No vende, no se distribuye públicamente, no firma binarios.
- No backend, no cloud, no pagos, no IA, no multiusuario real.
- No incluye los 53 módulos (solo curriculum de 4 semanas).
- No descongela Comunicadores; no sube módulos a "validado internamente".
- No convierte el Atlas en material publicable.

## 5. Supuestos
- Un solo usuario, un solo equipo.
- El manager revisa el seed antes de usarlo como entrenamiento "serio".
- La verificación primaria de fuentes y la revisión jurídica ocurren **fuera** de la app (en el flujo editorial del Atlas) y se reflejan al reimportar contenido.

## 6. Dependencias externas mínimas
Toolchain de Tauri (Rust + Node), webview del SO. Sin servicios online en runtime.
