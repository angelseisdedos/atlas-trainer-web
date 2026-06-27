import { createBrowserRouter, Navigate } from "react-router-dom";
import { AppShell } from "@/components/AppShell";
import { RequireAuth } from "@/app/auth";
import { Login } from "@/screens/Login";
import { Dashboard } from "@/screens/Dashboard";
import { Lecciones } from "@/screens/Lecciones";
import { Trabajos } from "@/screens/Trabajos";
import { Deberes } from "@/screens/Deberes";
import { Practica } from "@/screens/Practica";
import { Biblioteca } from "@/screens/Biblioteca";
import { Progreso } from "@/screens/Progreso";
import { Evaluacion } from "@/screens/Evaluacion";
import { Ajustes } from "@/screens/Ajustes";

// Web privada: /login público; el resto protegido por sesión (RequireAuth).
export const router = createBrowserRouter([
  { path: "/", element: <Navigate to="/dashboard" replace /> },
  { path: "/login", element: <Login /> },
  {
    element: (
      <RequireAuth>
        <AppShell />
      </RequireAuth>
    ),
    children: [
      { path: "/dashboard", element: <Dashboard /> },
      { path: "/lecciones", element: <Lecciones /> },
      { path: "/trabajos", element: <Trabajos /> },
      { path: "/deberes", element: <Deberes /> },
      { path: "/practica", element: <Practica /> },
      { path: "/biblioteca", element: <Biblioteca /> },
      { path: "/progreso", element: <Progreso /> },
      { path: "/evaluacion", element: <Evaluacion /> },
      { path: "/ajustes", element: <Ajustes /> },
    ],
  },
  { path: "*", element: <Navigate to="/dashboard" replace /> },
]);
