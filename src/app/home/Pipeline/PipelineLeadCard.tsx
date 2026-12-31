import { Avatar } from "../../../components/Avatar";
import { Building2, GripVertical, Sparkles } from "lucide-react";
import { cn, currency } from "../../../libs/utils";
import { Badge } from "../../../components/Badge";
import { PRIORITY_STYLES, type LeadPriority } from "../../../libs/constants";
import { toast } from "sonner";
import { useState } from "react";
import httpRequest from "../../../libs/http-request";

const PipelineLeadCard = ({ lead, dragHandle, overlay }: any) => {
  const [suggesting, setSuggesting] = useState(false);

  // AI: suggest the next best action / priority for this lead.
  const suggest = async (e: any) => {
    e.stopPropagation();
    setSuggesting(true);
    try {
      const { data } = await httpRequest.post("/api/ai/lead-summary", {
        leadId: lead._id,
      });

      if (data.success) {
        toast(`AI suggestion for ${lead.name}`, {
          description: `${data.nextBestAction} (suggested priority: ${data.suggestedPriority})`,
          duration: 7000,
        });
      } else {
        toast.error(data.message || "Could not generate suggestion");
      }
    } catch (err: any) {
      toast.error(err.message || "AI unavailable");
    } finally {
      setSuggesting(false);
    }
  };

  return (
    <div
      className={cn(
        "group rounded-2xl border border-nb-line/60 bg-nb-surface p-3.5",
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
      {!overlay && (
        <button
          onClick={suggest}
          disabled={suggesting}
          className="mt-3 flex w-full items-center justify-center gap-1.5 rounded-xl bg-nb-accent py-1.5 text-xs font-medium text-nb-surface opacity-0 transition group-hover:opacity-100 disabled:opacity-60"
        >
          <Sparkles className={cn("h-3.5 w-3.5", true && "animate-pulse")} />
          AI suggest next step
        </button>
      )}
    </div>
  );
};

export default PipelineLeadCard;
