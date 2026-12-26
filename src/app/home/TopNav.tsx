import { LogOut, Menu, Settings, Sparkles, UserRound } from "lucide-react";
import { NavLink } from "react-router";
import { cn } from "../../libs/utils";
import ThemeToggle from "../../components/ToggleTheme";
import {
  Dropdown,
  DropdownItem,
  DropdownLabel,
  DropdownSeparator,
} from "./Dropdown";
import { useAuthStore } from "../../zustand";

const LINKS = [
  { to: "/", label: "Dashboard", end: true },
  { to: "/leads", label: "Leads" },
  { to: "/pipeline", label: "Pipeline" },
  { to: "/contacts", label: "Contacts" },
  { to: "/tasks", label: "Follow-ups" },
];

const TopNav = ({ onMenuClick }: any) => {
  const { logout } = useAuthStore((state) => state);

  return (
    <header className="flex items-center gap-3">
      {/* Branding logo */}
      <div className="flex items-center gap-2.5 pr-2">
        <div className="flex h-9 w-9 items-center justify-center rounded-xl text-nb-ink">
          <Sparkles className="w-5 h-5" />
        </div>
        <h2 className="hidden nb-h2 md:block">CRM by sujit</h2>
      </div>

      {/* Menu icon for mobile */}
      <button
        onClick={onMenuClick}
        className="rounded-xl p-2 lg:hidden hover:bg-nb-surface"
      >
        <Menu />
      </button>

      {/* Centered Nav Pill */}
      <nav className="mx-auto hidden lg:flex items-center gap-2 rounded-full bg-nb-select p-3 nb-card-flat">
        {LINKS.map(({ to, label, end }) => (
          <NavLink
            className={({ isActive }) =>
              cn(
                "rounded-full px-4 py-2 text-sm font-medium transition",
                isActive
                  ? "bg-nb-active text-nb-accent border-2 shadow-lg hover:bg-nb-surface"
                  : "bg-nb-surface hover:shadow-lg",
              )
            }
            to={to}
            key={to}
            end={end}
          >
            {label}
          </NavLink>
        ))}
      </nav>
      {/* right */}
      <div className="ml-auto flex items-center gap-2">
        <div>
          <ThemeToggle />
        </div>
        <div className="rounded-full nb-btn-icon z-50">
          <Dropdown
            trigger={
              <button className="flex h-10 w-10 items-center justify-center rounded-full border border-nb-border bg-nb-surface text-nb-ink transition cursor-pointer">
                <UserRound size={19} />
              </button>
            }
          >
            <DropdownLabel>My Account</DropdownLabel>

            <DropdownItem>
              <UserRound size={16} />
              Profile
            </DropdownItem>

            <DropdownItem>
              <Settings size={16} />
              Settings
            </DropdownItem>

            <DropdownSeparator />

            <DropdownItem danger onClick={logout}>
              <LogOut size={16} />
              Logout
            </DropdownItem>
          </Dropdown>
        </div>
      </div>
    </header>
  );
};

export default TopNav;
