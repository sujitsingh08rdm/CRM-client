import {
  CalendarCheck,
  Contact2,
  KanbanSquare,
  LayoutGrid,
  LogOut,
  Settings,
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

const RailLink = ({ to, label, icon: Icon, end }: any) => {
  return (
    <NavLink
      to={to}
      end={end}
      title={label}
      className={({ isActive }) =>
        cn(
          "group flex relative h-11 w-11 items-center justify-center rounded-2xl transition",
          isActive
            ? "text-nb-accent shadow-lg"
            : "text-nb-ink hover:bg-nb-surface",
        )
      }
    >
      <Icon className="h-5 w-5" />
      <span className="pointer-events-none absolute left-full ml-3 whitespace-nowrap rounded-lg px-2.5 py-1 text-xs font-medium text-nb-ink opacity-0 transition group-hover:opacity-100 lg:block">
        {label}
      </span>
    </NavLink>
  );
};

const IconRail = () => {
  const { logout } = useAuthStore((state) => state);

  return (
    <aside className="flex h-full flex-col items-center justify-center gap-2 py-4">
      <nav className="flex flex-col items-center gap-2">
        {NAV.map((item) => (
          <RailLink key={item.to} {...item} />
        ))}
      </nav>
      <div className="my-1 h-px w-6 bg-nb-line" />
      <RailLink to="/settings" label="Settings" icon={Settings} />
      <button
        onClick={logout}
        className="text-nb-ink hover:bg-nb-surface flex h-11 w-11 items-center justify-center rounded-2xl cursor-pointer"
        title="Log out"
      >
        <LogOut />
      </button>
    </aside>
  );
};

export default IconRail;
