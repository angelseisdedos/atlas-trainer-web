import { NavLink } from "react-router-dom";
import { NAV_ITEMS } from "@/app/nav";

export function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="sidebar__brand">
        Atlas Trainer
        <small>Atlas Studio · privado</small>
      </div>
      <nav>
        {NAV_ITEMS.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) => `navitem ${isActive ? "active" : ""}`.trim()}
          >
            {item.label}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}
