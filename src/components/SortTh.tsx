import { ChevronDown, ChevronUp } from "lucide-react";
import { cn } from "../libs/utils";

interface SortThPropInterface {
  label: string;
  k: string;
  sort?: any;
  onSort: (arg: any) => void;
  align?: string;
}

function SortTh({
  label,
  k,
  sort,
  onSort,
  align = "left",
}: SortThPropInterface) {
  const active = sort.key === k;
  return (
    <th
      className={cn(
        "px-6 py-3.5 font-medium",
        align === "right" && "text-right",
      )}
    >
      <button
        onClick={() => onSort(k)}
        className={cn(
          "uppercase inline-flex items-center gap-1 transition text-nb-ink hover:text-nb-muted",
          active && "text-nb-accent",
        )}
      >
        <span> {label}</span>
        <span>
          {active ? (
            sort.dir === "asc" ? (
              <ChevronUp className="h-3.5 w-3.5" />
            ) : (
              <ChevronDown className="h-3.5 w-3.5" />
            )
          ) : (
            <ChevronDown className="h-3.5 w-3.5 opacity-30" />
          )}
        </span>
      </button>
    </th>
  );
}

export default SortTh;
