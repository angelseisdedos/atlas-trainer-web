import { createClient } from "@supabase/supabase-js";

// Cliente Supabase (privacidad por RLS; la publishable/anon key es pública por diseño).
// Configura estas variables en .env (local) y en las env vars del host (Vercel):
//   VITE_SUPABASE_URL, VITE_SUPABASE_ANON_KEY
const url = import.meta.env.VITE_SUPABASE_URL as string;
const anon = import.meta.env.VITE_SUPABASE_ANON_KEY as string;

if (!url || !anon) {
  // No rompemos el render; el AuthProvider mostrará el aviso de configuración.
  console.warn("[Atlas Trainer] Faltan VITE_SUPABASE_URL / VITE_SUPABASE_ANON_KEY.");
}

export const supabase = createClient(url ?? "", anon ?? "", {
  auth: { persistSession: true, autoRefreshToken: true },
});

export const supabaseConfigured = Boolean(url && anon);
