import { useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import { Card } from "@/components/Card";
import { Button } from "@/components/Button";
import { StatusBadge } from "@/components/StatusBadge";
import { supabase, supabaseConfigured } from "@/lib/supabase";

/**
 * Login real con Supabase (email + contraseña). App privada.
 * Para crear el primer usuario, usa el panel de Supabase (Authentication > Users)
 * o habilita signups temporalmente (ver README_WEB.md). Aquí solo se inicia sesión.
 */
export function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);
    setBusy(true);
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    setBusy(false);
    if (error) setError(error.message);
    else navigate("/dashboard", { replace: true });
  }

  return (
    <div className="login">
      <Card className="login__box">
        <h1>Atlas Trainer</h1>
        <p className="muted">Atlas Studio — entrenamiento privado.</p>
        <div style={{ margin: "12px 0" }}>
          <StatusBadge variant="atlas" />
        </div>

        {!supabaseConfigured && (
          <p className="badge" style={{ display: "block", marginBottom: 12 }}>
            Falta configurar Supabase (VITE_SUPABASE_URL / VITE_SUPABASE_ANON_KEY).
          </p>
        )}

        <form onSubmit={onSubmit}>
          <label className="muted" style={{ fontSize: 12 }}>Email</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            style={{ width: "100%", padding: 8, margin: "4px 0 12px", borderRadius: 8, border: "1px solid var(--border)" }}
          />
          <label className="muted" style={{ fontSize: 12 }}>Contraseña</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            style={{ width: "100%", padding: 8, margin: "4px 0 12px", borderRadius: 8, border: "1px solid var(--border)" }}
          />
          {error && <p style={{ color: "#9b3a32", fontSize: 13 }}>{error}</p>}
          <Button type="submit" disabled={busy || !supabaseConfigured}>
            {busy ? "Entrando…" : "Entrar"}
          </Button>
        </form>

        <p className="muted" style={{ fontSize: 12, marginTop: 12 }}>
          App privada, no publicable. Seguridad gestionada por Supabase Auth + RLS.
        </p>
      </Card>
    </div>
  );
}
