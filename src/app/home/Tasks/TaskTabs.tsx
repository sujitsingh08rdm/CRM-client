import { cn } from "../../../libs/utils";

function TaskTabs({ value, onChange, tabs, className }: any) {
  return (
    <div
      className={cn(
        "inline-flex items-center gap-1 rounded-full bg-nb-surface p-1",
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
              "cursor-pointer text-nb-ink/70 rounded-full px-4 py-1.5 text-sm font-medium transition-all",
              active
                ? "bg-nb-select shadow-sm"
                : "bg-nb-muted/70 text-nb-ink hover:text-ink",
            )}
          >
            {t.label}
          </button>
        );
      })}
    </div>
  );
}

export default TaskTabs;
