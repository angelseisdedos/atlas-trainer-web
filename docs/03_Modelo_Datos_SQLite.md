# 03 · MODELO DE DATOS — SQLite (Atlas Trainer)

**Fecha:** 2026-06-26. Define tablas, columnas, relaciones y registros de ejemplo. **No se implementa todavía.**
Convención: `id` TEXT (UUID) salvo indicación; timestamps ISO-8601 TEXT; booleanos INTEGER (0/1).

> **Separación clave:** *Contenido del Atlas* (solo lectura para el usuario): `blocks, modules, lessons, lesson_steps, assignments, homework, rubrics, atlas_sources, pending_flags` (sembrado). *Datos de progreso del usuario* (mutables): `users, sessions, submissions, rubric_scores, practice_sessions, progress, review_queue, notes, app_settings`.

## Tablas de contenido del Atlas (seed)

### blocks
| col | tipo | notas |
|---|---|---|
| id | TEXT PK | p. ej. "I" |
| code | TEXT | "BLOQUE I" |
| name | TEXT | "Mente del receptor" |
| order_idx | INTEGER | orden |
| atlas_state | TEXT | "revisado provisional reforzado — v2.1" |

### modules
| col | tipo | notas |
|---|---|---|
| id | TEXT PK | "M01" |
| canonical_id | TEXT | "module_001_atencion" |
| block_id | TEXT FK→blocks.id |  |
| name | TEXT | "Atención" |
| type | TEXT | principal / formato |
| evidence_state | TEXT | resumen ("alta/media…/práctica profesional") |
| module_state | TEXT | "revisado provisional reforzado / borrador reforzado / provisional / congelado" |
| blocked_validation | INTEGER | 1 si bloqueado (M28, M29) |
| source_file | TEXT | "01_Bloque_I_..._v2_1.md" |

### lessons
| col | tipo | notas |
|---|---|---|
| id | TEXT PK |  |
| module_id | TEXT FK→modules.id |  |
| block_id | TEXT FK→blocks.id |  |
| title | TEXT |  |
| objective | TEXT |  |
| est_minutes | INTEGER |  |
| summary | TEXT | contenido resumido |
| order_idx | INTEGER |  |
| week | INTEGER | semana del curriculum MVP (1–4) |
| evidence_state | TEXT | estado de evidencia mostrado |

### lesson_steps
| col | tipo | notas |
|---|---|---|
| id | TEXT PK |  |
| lesson_id | TEXT FK→lessons.id |  |
| step_type | TEXT | principle / technique / error / exercise / note / pending |
| order_idx | INTEGER |  |
| content | TEXT | texto del paso |
| ref_pattern_id | TEXT NULL | patrón relacionado (P01…) |
| ref_pending_id | TEXT NULL | FK→pending_flags.id |

### assignments (trabajos — plantillas)
| col | tipo | notas |
|---|---|---|
| id | TEXT PK |  |
| module_id | TEXT FK |  |
| title | TEXT |  |
| objective | TEXT |  |
| format | TEXT | video_corto / cliente / charla / texto / redes / podcast / negociacion |
| instructions | TEXT |  |
| expected_deliverable | TEXT |  |
| rubric_id | TEXT FK→rubrics.id |  |
| week | INTEGER |  |

### homework (deberes — plantillas)
| col | tipo | notas |
|---|---|---|
| id | TEXT PK |  |
| module_id | TEXT FK |  |
| title | TEXT |  |
| description | TEXT |  |
| frequency | TEXT | diaria / 3x semana / semanal |
| est_minutes | INTEGER |  |
| difficulty | TEXT | intro / básico / intermedio / avanzado |
| repeatable | INTEGER | 1/0 |
| week | INTEGER |  |

### rubrics
| col | tipo | notas |
|---|---|---|
| id | TEXT PK | "rub_claridad" |
| name | TEXT | "Claridad" |
| dimension | TEXT | atención/claridad/curiosidad/carga/estructura/emoción/persuasión_ética/entrega_oral/audiovisual/formato |
| scale_min | INTEGER | 1 |
| scale_max | INTEGER | 5 |
| descriptors | TEXT (JSON) | {"1":"No aplicado","2":"Aplicado débilmente","3":"Correcto","4":"Bueno","5":"Excelente"} |

### atlas_sources
| col | tipo | notas |
|---|---|---|
| id | TEXT PK |  |
| ev_id | TEXT | "EV-M01-002" (NULL si fuente general) |
| citation | TEXT | "Kahneman (1973), Attention and Effort" |
| source_type | TEXT | paper/revisión/meta/libro/manual/práctica/pendiente |
| evidence_level | TEXT | alta/media/baja/hipótesis/práctica_profesional/pendiente |
| module_id | TEXT FK |  |
| verification_state | TEXT | pendiente / verificada (default pendiente) |

### pending_flags
| col | tipo | notas |
|---|---|---|
| id | TEXT PK |  |
| kind | TEXT | verificacion_primaria / investigacion_juridica / fiscal / registral / deontologia / plataforma |
| label | TEXT | texto exacto del pendiente |
| module_id | TEXT FK NULL |  |
| lesson_id | TEXT FK NULL |  |
| owner | TEXT | manager_editor / angel_juridico |

## Tablas de progreso del usuario

### users
| col | tipo | notas |
|---|---|---|
| id | TEXT PK |  |
| display_name | TEXT |  |
| pin_hash | TEXT | hash local (Argon2/bcrypt) |
| created_at | TEXT |  |
| remember_session | INTEGER | 1/0 |

### sessions
| col | tipo | notas |
|---|---|---|
| id | TEXT PK |  |
| user_id | TEXT FK→users.id |  |
| started_at | TEXT |  |
| last_seen_at | TEXT |  |
| token | TEXT | token local "recordar sesión" |

### submissions (entregas de trabajos/deberes)
| col | tipo | notas |
|---|---|---|
| id | TEXT PK |  |
| user_id | TEXT FK |  |
| ref_type | TEXT | assignment / homework |
| ref_id | TEXT | assignments.id u homework.id |
| status | TEXT | pendiente / en_progreso / entregado / revisado / repetido |
| content | TEXT | texto entregado / notas / ruta a archivo local |
| created_at | TEXT |  |
| updated_at | TEXT |  |

### rubric_scores
| col | tipo | notas |
|---|---|---|
| id | TEXT PK |  |
| submission_id | TEXT FK→submissions.id |  |
| rubric_id | TEXT FK→rubrics.id |  |
| score | INTEGER | 1–5 |
| comment | TEXT | comentario personal |
| created_at | TEXT |  |

### practice_sessions
| col | tipo | notas |
|---|---|---|
| id | TEXT PK |  |
| user_id | TEXT FK |  |
| format | TEXT | video_corto/cliente/podcast/charla/texto/redes/negociacion |
| module_id | TEXT FK |  |
| duration_sec | INTEGER |  |
| notes | TEXT |  |
| created_at | TEXT |  |

### progress
| col | tipo | notas |
|---|---|---|
| id | TEXT PK |  |
| user_id | TEXT FK |  |
| module_id | TEXT FK |  |
| lessons_done | INTEGER |  |
| homework_done | INTEGER |  |
| works_done | INTEGER |  |
| mastery_estimate | REAL | 0–1 (derivado de rúbricas + repaso) |
| last_trained_at | TEXT |  |

### review_queue (repetición espaciada)
| col | tipo | notas |
|---|---|---|
| id | TEXT PK |  |
| user_id | TEXT FK |  |
| ref_type | TEXT | lesson / homework / module |
| ref_id | TEXT |  |
| due_at | TEXT | próxima fecha de repaso |
| interval_days | INTEGER | intervalo actual (crece) |
| ease | REAL | factor de facilidad |

### notes
| col | tipo | notas |
|---|---|---|
| id | TEXT PK |  |
| user_id | TEXT FK |  |
| ref_type | TEXT | lesson/module/work/general |
| ref_id | TEXT NULL |  |
| body | TEXT |  |
| created_at | TEXT |  |

### app_settings
| col | tipo | notas |
|---|---|---|
| key | TEXT PK | "theme", "schema_version", "atlas_version", "db_path", "remember_session" |
| value | TEXT |  |

## Relaciones (resumen)
- blocks 1—N modules 1—N lessons 1—N lesson_steps.
- modules 1—N assignments / homework / atlas_sources / pending_flags.
- rubrics 1—N rubric_scores; assignments 1—1 rubric (MVP).
- users 1—N sessions / submissions / practice_sessions / progress / review_queue / notes.
- submissions 1—N rubric_scores.

## Registros de ejemplo
```json
// blocks
{"id":"I","code":"BLOQUE I","name":"Mente del receptor","order_idx":1,"atlas_state":"revisado provisional reforzado — v2.1"}
// modules
{"id":"M01","canonical_id":"module_001_atencion","block_id":"I","name":"Atención","type":"principal","evidence_state":"alta (mecanismos) / mito (cifras)","module_state":"revisado provisional reforzado","blocked_validation":0,"source_file":"01_Bloque_I_..._v2_1.md"}
{"id":"M29","canonical_id":"module_029_presencia","block_id":"III","name":"Presencia escénica","type":"principal","evidence_state":"baja / práctica profesional","module_state":"revisado provisional reforzado","blocked_validation":1,"source_file":"03_Bloque_III_..._v2_1.md"}
// lessons
{"id":"les_w1_atencion","module_id":"M01","block_id":"I","title":"Captar y sostener atención","objective":"Diseñar una apertura que oriente y prometa valor","est_minutes":25,"week":1,"evidence_state":"alta para mecanismos; mito la 'regla de los 8s'"}
// rubrics
{"id":"rub_claridad","name":"Claridad","dimension":"claridad","scale_min":1,"scale_max":5,"descriptors":{"1":"No aplicado","2":"Aplicado débilmente","3":"Correcto","4":"Bueno","5":"Excelente"}}
// pending_flags
{"id":"pf_m01_006","kind":"verificacion_primaria","label":"[PENDIENTE DE VERIFICACIÓN PRIMARIA] atención sostenida en oral real","module_id":"M01","owner":"manager_editor"}
// app_settings
{"key":"atlas_version","value":"v2.1 — revisado provisional reforzado (no validado, no publicable)"}
```
