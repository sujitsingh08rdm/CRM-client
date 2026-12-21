import {
  CalendarCheck,
  Contact2,
  KanbanSquare,
  LayoutGrid,
  LogOut,
  Settings,
  Sparkles,
  StickyNote,
  Users,
} from "lucide-react";
import { NavLink } from "react-router";
import { cn } from "../../libs/utils";
import { useAuthStore } from "../../zustand";

const NAV = [
  { to: "/", label: "Dashboard", icon: LayoutGrid, end: true },
  { to: "/leads", label: "Leads", icon: Users },
  { to: "/contacts", label: "Contacts", icon: Contact2 },
  { to: "/pipeline", label: "Pipeline", icon: KanbanSquare },
  { to: "/notes", label: "Notes", icon: StickyNote },
  { to: "/tasks", label: "Follow-ups", icon: CalendarCheck },
];

const Sidebar = ({ onNavigate }: any) => {
  const { logout } = useAuthStore((state) => state);

  return (
    <aside className="h-full w-58 flex flex-col bg-nb-surface border-r border-nb-line">
      {/* Branding */}
      <div className="flex items-center gap-2.5 px-6 py-6">
        <div className="flex h-9 w-9 items-center justify-center rounded-xl text-nb-ink">
          <Sparkles className="w-5 h-5" />
        </div>
        <h2 className="nb-h2">CRM by sujit</h2>
      </div>
      {/* Nav Links */}
      <nav className="flex-1 space-y-1 px-3">
        {NAV.map(({ to, label, icon: Icon, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            onClick={onNavigate}
            className={({ isActive }) =>
              cn(
                "flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition",
                isActive
                  ? "text-nb-accent shadow-lg"
                  : "text-nb-ink hover:bg-nb-surface",
              )
            }
          >
            <Icon className="h-4.5 w-4.5" />
            {label}
          </NavLink>
        ))}
      </nav>
      <div>
        <NavLink
          to="/settings"
          onClick={onNavigate}
          className={({ isActive }) =>
            cn(
              "flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition",
              isActive
                ? "text-nb-accent shadow-lg"
                : "text-nb-ink hover:bg-nb-surface",
            )
          }
        >
          <Settings className="h-4.5 w-4.5" />
          Settings
        </NavLink>
        <button
          onClick={logout}
          className="flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition text-nb-ink hover:bg-nb-surface"
          title="Log out"
        >
          <LogOut className="h-4.5 w-4.5" />
          Logout
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
