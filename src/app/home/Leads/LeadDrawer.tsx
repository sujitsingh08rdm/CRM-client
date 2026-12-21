import { Building2, Mail, Pencil, Phone, Trash, Wand2 } from "lucide-react";
import { Avatar } from "../../../components/Avatar";
import { Badge } from "../../../components/Badge";
import { Drawer } from "../../../components/Dialog";
import InfoRow from "../../../components/InfoRow";
import {
  PRIORITY_STYLES,
  STAGE_STYLES,
  type LeadPriority,
  type LeadStage,
} from "../../../libs/constants";
import { currency } from "../../../libs/utils";
import moment from "moment";

const LeadDrawer = ({ open, onClose, lead, onEdit, onDelete }: any) => {
  if (!lead) {
    return null;
  }
  const stage = STAGE_STYLES[lead.status as LeadStage] || STAGE_STYLES.New;
  return (
    <>
      <Drawer open={open} onClose={onClose} title="Lead details">
        {/* Header */}
        <div className="flex items-center gap-4">
          <Avatar name={lead.name} size="lg" />
          <div className="min-w-0">
            <h2 className="nb-h2">{lead.name}</h2>
            <p className="nb-p">{lead.company || lead.email || "-"}</p>
          </div>
        </div>
        {/* Badges */}
        <div className="mt-4 flex flex-wrap gap-4">
          <Badge className={stage.badge} dot={stage.dot}>
            {lead.status}
          </Badge>
          <Badge className={PRIORITY_STYLES[lead.priority as LeadPriority]}>
            {lead.priority}
          </Badge>
          <Badge>{lead.source}</Badge>
        </div>
        {/* led value */}
        <div className="mt-5 rounded-2xl bg-nb-surface p-4 shadow-md">
          <p className="text-xs uppercase text-ink-700">Deal Value</p>
          <p className="text-2xl mt-1 font-bold text-ink-900">
            {currency(lead.value)}
          </p>
        </div>
        {/* contact info */}
        <div className="mt-4 space-y-2">
          <InfoRow
            icon={Mail}
            value={lead.email}
            href={`mailto:${lead.email}`}
          />
          <InfoRow icon={Phone} value={lead.phone} href={`tel:${lead.phone}`} />
          <InfoRow icon={Building2} value={lead.company} />
        </div>
        {/* lead notes */}
        {lead.notes && (
          <div className="mt-4 rounded-2xl bg-nb-surface/90 p-4 shadow-md">
            <p className="text-xs font-mediun uppercase tracking-wide text-nb-ink/80">
              Notes
            </p>
            <p className="text-nb mt-1.5 text-md leading-relaxed">
              {lead.notes}
            </p>
          </div>
        )}
        {/* AI summary */}

        {/*
        <div className="mt-5 rounded-2xl border border-brand-100 bg-brand-50/60 p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-sm font-semibold text-brand-800">
              <Sparkles className="h-4 w-4" /> AI Lead Summary
            </div>
            {!summary && (
              <Button
                size="sm"
                variant="subtle"
                onClick={runSummary}
                loading={loadingSummary}
              >
                Analyze
              </Button>
            )}
          </div>

          {loadingSummary && <Spinner className="p-4" />}

          {summary && (
            <div className="mt-3 space-y-3 animate-fade-up">
              <p className="text-sm leading-relaxed text-ink">
                {summary.summary}
              </p>
              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-xl bg-surface p-3 text-center">
                  <p className="text-xs text-ink-soft">Risk score</p>
                  <p className={cn("text-lg font-bold", riskTone)}>
                    {summary.riskScore}
                    <span className="text-sm text-ink-soft">/100</span>
                  </p>
                </div>
                <div className="rounded-xl bg-surface p-3 text-center">
                  <p className="text-xs text-ink-soft">Suggested priority</p>
                  <p className="text-lg font-bold text-ink">
                    {summary.suggestedPriority}
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-2 rounded-xl bg-surface p-3">
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" />
                <p className="text-sm text-ink">
                  <span className="font-medium">Next best action: </span>
                  {summary.nextBestAction}
                </p>
              </div>
            </div>
          )}
        </div>
*/}
        {/* Actions */}
        <div className="mt-5 grid grid-cols-2 gap-2">
          <button className="col-span-2 nb-btn-info shadow-none">
            <Wand2 />
            Generate AI Email
          </button>

          <button
            className="nb-btn-ghost"
            onClick={() => {
              onEdit(lead);
              onClose();
            }}
          >
            <Pencil />
            Edit
          </button>

          <button
            onClick={() => onDelete(lead)}
            className="nb-btn-danger shadow-none"
          >
            <Trash />
            Delete
          </button>
        </div>

        <p className="mt-4 text-center text-xs">
          Added{" sw3"}
          <span className="font-semibold">
            {moment(lead.createdAt).format("hh:mm a, DD MMM, YY")}
          </span>
        </p>
      </Drawer>
    </>
  );
};

export default LeadDrawer;
