import { cn } from "../../../libs/utils";

interface LeadStageChipPropInterface {
  label: string;
  count: number;
  dot?: string;
  onClick: () => void;
  active?: boolean;
}

const LeadStageChip = ({
  label,
  count,
  dot,
  onClick,
  active = false,
}: LeadStageChipPropInterface) => {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn("nb-btn-primary", active ? "bg-nb-select" : "bg-nb-muted")}
    >
      {dot && <span className={cn("h-2.5 w-2.5 rounded-full border", dot)} />}

      <span className="text-nb-ink capitalize">{label}</span>

      <span
        className={cn(
          "rounded-sm border border-black px-1.5 py-0.5 text-xs font-black",
          active ? "bg-nb-muted" : " bg-nb-accent",
        )}
      >
        {count}
      </span>
    </button>
  );
};

export default LeadStageChip;
