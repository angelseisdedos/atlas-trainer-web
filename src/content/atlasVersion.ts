// content/atlasVersion.ts
// Versión y estado del Atlas de Comunicación que usa esta app.
// Fuente: 12_Atlas_de_Comunicacion_v2_1_INTEGRAL.md (documento maestro de trabajo).
// REGLA: la app NO valida módulos, NO cierra fuentes y NO presenta el Atlas como publicable.

export const ATLAS_VERSION = "v2.1" as const;

export const ATLAS_STATE =
  "Revisado provisional reforzado — no definitivo, no validado, no publicable" as const;

// Etiqueta corta para el badge global de estado.
export const ATLAS_BADGE = "Atlas v2.1 · provisional · no validado · no publicable" as const;

export const ATLAS_NOTICE =
  "Contenido de entrenamiento personal. Fuentes primarias y datos jurídicos/fiscales/deontológicos pendientes de verificación." as const;
