import { useState } from "react";
import { Outlet } from "react-router";
import IconRail from "./IconRail";
import Sidebar from "./Sidebar";
import TopNav from "./TopNav";

const AppLayout = () => {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="flex h-screen overflow-hidden bg-nb-bg">
      {/* Desktop icon rail */}
      <div className="hidden shrink-0 lg:flex px-2 rounded-2xl bg-nb-select  nb-card-flat">
        {/* <IconRail /> */}
        <IconRail />
      </div>
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            className="absolute inset-0 bg-ink/40 backdrop-blur-sm"
            onClick={() => setMobileOpen(false)}
          />
          <div className="absolute left-0 top-0 h-full animate-[slidein_.25s_ease]">
            <Sidebar onNavigate={() => setMobileOpen(false)} />
          </div>
        </div>
      )}
      {/* Main Col */}
      <div className="flex flex-1 flex-col overflow-hidden">
        <div className="px-4 pt-2">
          <TopNav onMenuClick={() => setMobileOpen(true)} />
        </div>
        <main className="flex-1 overflow-y-auto px-4 py-6 md:px-6">
          <div className="mx-auto max-w-8xl">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
};

export default AppLayout;
