import { Avatar } from "../../../components/Avatar";
import { Building2, GripVertical } from "lucide-react";
import { cn, currency } from "../../../libs/utils";
import { Badge } from "../../../components/Badge";
import { PRIORITY_STYLES, type LeadPriority } from "../../../libs/constants";

const PipelineLeadCard = ({ lead, dragHandle, overlay }: any) => {
  return (
    <div
      className={cn(
        "rounded-2xl border border-nb-line/60 bg-nb-surface p-3.5",
        overlay ? "rotate-2 shadow-lg shadow-nb-accent" : "hover:shadow-lg",
      )}
    >
      <div className="flex items-start justify-between gap-2">
        <div className="flex items-center gap-2.5">
          <Avatar name={lead.name} size="sm" />
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold text-nb-ink">
              {lead.name}
            </p>
            <p className="flex items-center gap-1 truncate text-xs text-nb-ink/80">
              <Building2 className="h-3 w-3 shrink-0" />
              {lead.company || "—"}
            </p>
          </div>
        </div>
        {dragHandle && (
          <button
            {...dragHandle.attributes}
            {...dragHandle.listeners}
            className="cursor-grab text-ink-soft/50 hover:text-ink-soft active:cursor-grabbing"
            aria-label="Drag"
          >
            <GripVertical className="h-4 w-4" />
          </button>
        )}
      </div>

      <div className="mt-3 flex items-center justify-between">
        <span className="text-sm font-bold text-nb-ink">
          {currency(lead.value)}
        </span>
        <Badge className={PRIORITY_STYLES[lead.priority as LeadPriority]}>
          {lead.priority}
        </Badge>
      </div>
    </div>
  );
};

export default PipelineLeadCard;
