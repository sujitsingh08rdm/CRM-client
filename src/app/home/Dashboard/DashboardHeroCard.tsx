import { Wifi } from "lucide-react";
import DashboardSectionHeading from "./DashboardSectionHeading";
import { currency } from "../../../libs/utils";

const DashboardHeroCard = ({ value, label = "Pipeline Value" }: any) => {
  return (
    <div className="nb-card-flat p-4">
      <DashboardSectionHeading
        title="Pipeline Goal"
        subtitle="Total deal value"
        to="/pipeline"
      />
      <div className="relative mt-5 overflow-hidden rounded-2xl p-4 text-nb-ink ">
        <div className="absolute -right-10 -top-12 h-40 w-40 rounded-full bg-nb-ink blur-2xl" />
        <div className="relative flex items-center justify-between">
          <span className="font-display text-lg font-semibold tracking-light">
            CRM by sujit
          </span>
          <Wifi className="text-nb-surface" />
        </div>

        <p className="relative mt-6 text-sm text-nb-ink">{label}</p>
        <p className="relative mt-1 font-display text-3xl font-bold tracking-tight">
          {currency(value)}
        </p>
      </div>

      <div className="relative mt-6 flex items-center justify-between text-sm">
        <span className="tracking-[0.2em] text-nb-ink">•••• PIPELINE</span>
        <span className="text-nb-ink">LIVE</span>
      </div>
    </div>
  );
};

export default DashboardHeroCard;
