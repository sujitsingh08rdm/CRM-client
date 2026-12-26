import { cn } from "../../../libs/utils";

function TaskGroupHeader({ label, count, labelClass, countClass }: any) {
  return (
    <div className="flex items-center gap-2 border-b border-line bg-nb-surface/30 px-5 py-2">
      <span
        className={cn(
          "text-xs font-semibold uppercase tracking-wide",
          labelClass,
        )}
      >
        {label}
      </span>
      <span
        className={cn(
          "rounded-full px-2 py-0.5 text-xs font-semibold",
          countClass,
        )}
      >
        {count}
      </span>
    </div>
  );
}

export default TaskGroupHeader;
