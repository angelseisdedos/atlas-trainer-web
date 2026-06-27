// app/nav.ts — definición de la navegación principal (zonas del MVP).
export type NavItem = { path: string; label: string };

export const NAV_ITEMS: NavItem[] = [
  { path: "/dashboard", label: "Dashboard" },
  { path: "/lecciones", label: "Lecciones" },
  { path: "/trabajos", label: "Trabajos" },
  { path: "/deberes", label: "Deberes" },
  { path: "/practica", label: "Práctica" },
  { path: "/biblioteca", label: "Biblioteca" },
  { path: "/progreso", label: "Progreso" },
  { path: "/evaluacion", label: "Evaluación" },
  { path: "/ajustes", label: "Ajustes" },
];
