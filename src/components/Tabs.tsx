import { cn } from "../libs/utils";

export function Tabs({ tabs, value, onChange, className }: any) {
  return (
    <div
      className={cn(
        "inline-flex items-center gap-1 rounded-full bg-surface-muted p-1",
        className,
      )}
    >
      {tabs.map((t: any) => {
        const active = t.value === value;
        return (
          <button
            key={t.value}
            onClick={() => onChange(t.value)}
            className={cn(
              "rounded-full px-4 py-1.5 text-sm font-medium transition-all",
              active
                ? "bg-nb-surface text-nb-line shadow-sm"
                : "text-nb-ink/70 hover:text-nb-line",
            )}
          >
            {t.label}
          </button>
        );
      })}
    </div>
  );
}
