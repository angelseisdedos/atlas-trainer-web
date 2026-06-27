import { useLocation, useNavigate } from "react-router-dom";
import { NAV_ITEMS } from "@/app/nav";
import { StatusBadge } from "./StatusBadge";
import { Button } from "./Button";
import { supabase } from "@/lib/supabase";

export function Topbar() {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const current = NAV_ITEMS.find((n) => pathname.startsWith(n.path));

  async function logout() {
    await supabase.auth.signOut();
    navigate("/login", { replace: true });
  }

  return (
    <div className="topbar">
      <div className="topbar__title">{current?.label ?? "Atlas Trainer"}</div>
      <div className="topbar__right">
        <span className="badge badge--neutral" title="Racha de entrenamiento (placeholder)">🔥 0 días</span>
        <StatusBadge variant="atlas" />
        <Button variant="ghost" onClick={logout}>Salir</Button>
      </div>
    </div>
  );
}
