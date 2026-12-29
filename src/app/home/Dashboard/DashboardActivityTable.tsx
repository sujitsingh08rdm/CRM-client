import moment from "moment";
import { Avatar } from "../../../components/Avatar";
import NoDataFound from "../../../components/NoDataFound";
import { STAGE_STYLES, type LeadStage } from "../../../libs/constants";
import { cn, currency } from "../../../libs/utils";

const DashboardActivityTable = ({ leads }: any) => {
  if (!leads.length) {
    return <NoDataFound />;
  }

  return (
    <div className="overflow-x-hidden">
      <table className="w-full text-sm">
        <thead>
          <tr className="text-left text-xs uppercase tracking-wide text-nb-ink">
            <th className="pb-3 font-medium">Name</th>
            <th className="pb-3 font-medium">Date</th>
            <th className="hidden pb-3 font-medium sm:table-cell">Time</th>
            <th className="pb-3 font-medium">Status</th>
            <th className="pb-3 font-medium">Value</th>
          </tr>
        </thead>
        <tbody>
          {leads.map((lead: any) => {
            const style =
              STAGE_STYLES[lead.status as LeadStage] || STAGE_STYLES.New;
            return (
              <tr
                key={lead.id}
                className="border-t border-nb-line transition hover:bg-nb-surface"
              >
                <td className="py-3.5">
                  <div className="flex items-center gap-3">
                    <Avatar name={lead.name} size="sm" />
                    <div>
                      <p className="font-semibold text-nb-ink">{lead.name}</p>
                      <p className="text-xs text-nb-ink">
                        {lead.company || "-"}
                      </p>
                    </div>
                  </div>
                </td>
                <td className="py-3.5 text-nb-ink">
                  {moment(lead.updatedAt).format("DD-MM-YYYY")}
                </td>
                <td className="py-3.5 text-nb-ink">
                  {moment(lead.updatedAt).format("hh:mm A")}
                </td>
                <td className="py-3.5">
                  <span className="inline-flex items-center gap-1.5 text-sm text-nb-ink">
                    <span
                      className={cn("h-1.5 w-1.5 rounded-full", style.dot)}
                    />
                    {lead.status}
                  </span>
                </td>
                <td className="py-3.5 font-semibold text-ink">
                  {currency(lead.value)}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
};

export default DashboardActivityTable;
