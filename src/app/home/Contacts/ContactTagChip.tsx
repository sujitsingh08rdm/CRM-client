import { cn } from "../../../libs/utils";

const ContactTagChip = ({ active, onClick, label, count }: any) => {
  return (
    <button
      onClick={onClick}
      className={cn(
        "inline-flex items-center gap-2 rounded-full border-2 px-3.5 py-1.5 text-sm font-medium transition hover:cursor-pointer",
        active
          ? "bg-nb-select border-nb-muted text-nb-ink"
          : "bg-nb-muted border-nb-select hover:text-nb-select/80",
      )}
    >
      {label}
      <span
        className={cn(
          "rounded-full text-xs font-semibold",
          active ? "bg-nb-surface/20 text-nb-ink" : "",
        )}
      >
        {count}
      </span>
    </button>
  );
};

export default ContactTagChip;
