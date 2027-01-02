import { Bot, ShieldCheck, Sparkles, TrendingUp } from "lucide-react";
import type { ChildrenInterface } from "../../types/ChildrenInterface";
import ThemeToggle from "../../components/ToggleTheme";
import { useAuthStore } from "../../zustand";
import FullScreenLoader from "../../components/FullScreenLoader";
import { Navigate } from "react-router-dom";

const AuthShell = ({ children }: ChildrenInterface) => {
  const { isAuthenticated, isLoading } = useAuthStore((state) => state);

  if (isLoading) {
    return <FullScreenLoader />;
  }

  if (isAuthenticated) return <Navigate to="/" replace />;

  return (
    <div className="flex min-h-screen bg-nb-bg">
      {/* Brand Panel */}
      <div className="text-nb-ink relative hidden w-1/2 flex-col justify-between overflow-hidden bg-brand-700 p-12 lg:flex">
        <div className="relative flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/15">
            <Sparkles className="h-5 w-5" />
          </div>
          <h1 className="nb-h1 font-display text-lg font-bold">
            CRM App by Sujit
          </h1>
        </div>

        <div className="relative">
          <h2 className="nb-h2 font-display text-4xl font-bold leading-tight">
            Close more deals with an AI co-pilot in your pipeline.
          </h2>
          <p className="nb-p mt-4 max-w-md">
            CRM unifies your leads, contacts and follow-ups — then layers
            Gemini-powered summaries, email drafts and sales insights on top.
          </p>

          <div className="mt-10 space-y-4">
            {[
              {
                icon: TrendingUp,
                text: "Visual pipeline with drag-and-drop stages",
              },
              { icon: Bot, text: "AI lead scoring & instant email drafting" },
              {
                icon: ShieldCheck,
                text: "Secure JWT auth, your data stays yours",
              },
            ].map(({ icon: Icon, text }) => (
              <div key={text} className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/15">
                  <Icon className="h-4.5 w-4.5" />
                </div>
                <span className="text-sm">{text}</span>
              </div>
            ))}
          </div>
        </div>

        <p className="relative text-xs">
          © {new Date().getFullYear()} sujit. All rights reserved.
        </p>
      </div>

      {/* Form panel */}
      <div className="relative flex w-full flex-col items-center justify-center px-6 py-12 lg:w-1/2">
        <div className="w-full max-w-sm animate-fade-up">
          {children}
          <div className="absolute top-10 right-10">
            <ThemeToggle />
          </div>
        </div>
      </div>
    </div>
  );
};

export default AuthShell;
