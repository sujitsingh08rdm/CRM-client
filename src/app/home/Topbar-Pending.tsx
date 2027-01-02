import { Search, Bell, Menu, ChevronDown, User, LogOut } from "lucide-react";

import { useNavigate } from "react-router";
import { useAuthStore } from "../../zustand";
import {
  Dropdown,
  DropdownItem,
  DropdownLabel,
  DropdownSeparator,
} from "./Dropdown";
import { Avatar } from "../../components/Avatar";

export function Topbar({ onMenuClick }: any) {
  const { user, logout } = useAuthStore();
  const navigate = useNavigate();

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center gap-3 border-b-2 border-nb-border bg-nb-bg/90 px-4 backdrop-blur md:px-8">
      {/* Mobile Menu */}
      <button
        onClick={onMenuClick}
        className="rounded-xl border-2 border-nb-border bg-nb-surface p-2 text-nb-ink shadow-[3px_3px_0px_var(--nb-shadow)] transition hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-none lg:hidden"
        aria-label="Open menu"
      >
        <Menu className="h-5 w-5" />
      </button>

      {/* Search */}
      <div className="relative flex-1 max-w-md">
        <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-nb-muted" />

        <input
          placeholder="Search leads, contacts..."
          className="h-10 w-full rounded-xl border-2 border-nb-border bg-nb-surface pl-10 pr-4 text-sm font-medium text-nb-ink placeholder:text-nb-muted focus:outline-none focus:ring-2 focus:ring-nb-accent/30"
        />
      </div>

      <div className="ml-auto flex items-center gap-3">
        {/* Notifications */}
        <button
          className="relative rounded-xl border-2 border-nb-border bg-nb-surface p-2.5 text-nb-ink shadow-[3px_3px_0px_var(--nb-shadow)] transition hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-none"
          aria-label="Notifications"
        >
          <Bell className="h-[18px] w-[18px]" />

          <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-red-500 ring-2 ring-nb-surface" />
        </button>

        {/* Profile Dropdown */}
        <Dropdown
          trigger={
            <button className="flex items-center gap-2 rounded-xl border-2 border-nb-border bg-nb-surface py-1 pl-1 pr-2.5 text-nb-ink shadow-[3px_3px_0px_var(--nb-shadow)] transition hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-none">
              <Avatar name={user?.name} src={user?.avatar} size="sm" />

              <span className="hidden text-sm font-bold sm:block">
                {user?.name}
              </span>

              <ChevronDown className="h-4 w-4 text-nb-muted" />
            </button>
          }
        >
          <DropdownLabel>{user?.email}</DropdownLabel>

          <DropdownSeparator />

          <DropdownItem onClick={() => navigate("/settings")}>
            <User className="h-4 w-4" />
            Profile & settings
          </DropdownItem>

          <DropdownSeparator />

          <DropdownItem danger onClick={logout}>
            <LogOut className="h-4 w-4" />
            Log out
          </DropdownItem>
        </Dropdown>
      </div>
    </header>
  );
}
