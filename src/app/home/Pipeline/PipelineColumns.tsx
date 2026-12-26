import {
  SortableContext,
  useSortable,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { STAGE_STYLES, type LeadStage } from "../../../libs/constants";
import { cn, currency } from "../../../libs/utils";
import PipelineLeadCard from "./PipelineLeadCard";
import { CSS } from "@dnd-kit/utilities";
import { useDroppable } from "@dnd-kit/core";

const PipelineColumns = ({ stage, leads }: any) => {
  const style = STAGE_STYLES[stage as LeadStage];
  const { setNodeRef, isOver } = useDroppable({ id: stage });
  const value = leads?.reduce(
    (acc: any, curr: any) => acc + curr.value || 0,
    0,
  );

  return (
    <div className="flex w-80 shrink-0 flex-col p-2 nb-card-flat border">
      <div className={cn("mb-2 h-1 w-full rounded-full", style.bar)} />
      <div className="mb-3 flex items-center justify-between px-1">
        <div className="flex items-center gap-2">
          <span className={cn("h-2.5 w-2.5 rounded-full", style.dot)} />
          <h3 className="text-sm font-bold text-nb-ink">{stage}</h3>
          <span className="rounded-full border font-semibold border-line bg-nb-surface px-2 py-0.5 text-xs text-nb-ink/90">
            {leads.length}
          </span>
        </div>
        <span className="text-xs font-medium text-nb-ink/90">
          {currency(value, { compact: true })}
        </span>
      </div>
      <div
        ref={setNodeRef}
        className={cn(
          "flex min-h-[60vh] flex-1 flex-col gap-3 rounded-3xl border-2 border-dashed border-transparent bg-surface-muted/60 p-3 transition",
          isOver && "border-nb-ink/60",
        )}
      >
        <SortableContext
          items={leads.map((lead: any) => lead._id)}
          strategy={verticalListSortingStrategy}
        >
          {leads.length === 0 && (
            <p className="mt-6 text-center text-xs text-ink-soft">
              Drop leads here
            </p>
          )}
          {leads.map((lead: any) => (
            <SortableCard key={lead._id} lead={lead} />
          ))}
        </SortableContext>
      </div>
    </div>
  );
};

function SortableCard({ lead }: any) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: lead._id });
  return (
    <div
      ref={setNodeRef}
      style={{ transform: CSS.Transform.toString(transform), transition }}
      className={cn(isDragging && "opacity-40")}
    >
      <PipelineLeadCard lead={lead} dragHandle={{ attributes, listeners }} />
    </div>
  );
}

export default PipelineColumns;
