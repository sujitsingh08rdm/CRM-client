import {
  Lightbulb,
  RefreshCw,
  Sparkle,
  Sparkles,
  TrendingUp,
} from "lucide-react";
import { useEffect, useState } from "react";
import Spinner from "../../../components/Spinner";
import { toast } from "sonner";
import httpRequest from "../../../libs/http-request";

const DashboardAiInsightCard = () => {
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState<any>(null);

  const run = async () => {
    setLoading(true);
    try {
      const res = await httpRequest.post("/api/ai/sales-insights", {});
      setData(res.data);
    } catch (error: any) {
      toast.error(error.message || "Could not generate insights");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    run();
  }, []);

  return (
    <div className="nb-card-flat flex h-full flex-col p-6">
      <div className="flex items-center justify-center">
        <div className="flex items-center gap-4">
          <div className="flex h-9 w-9 items-center rounded-2xl ">
            <Sparkle />
          </div>
          <div>
            <h3 className="text-base font-semibold text-nb-line">
              AI Sales Insights
            </h3>
            <p className="text-xs text-nb-ink">Powered by Gemini</p>
          </div>
        </div>
        {data && (
          <button onClick={run} className="ml-2 nb-btn-icon" title="Regenerate">
            <RefreshCw className="h-4 w-4" />
          </button>
        )}
      </div>
      {loading ? (
        <div className="flex flex-1 flex-col items-center justify-center py-6 text-center">
          <Spinner />
        </div>
      ) : !data ? (
        <div className="flex flex-1 flex-col items-center justify-center py-6 text-center">
          <p className="max-w-xs text-sm text-nb-ink">
            Get an instant, data-driven read on your pipeline health and what to
            do next.
          </p>
          <button className="nb-btn-primary mt-4" onClick={run}>
            <Sparkles className="h-4 w-4" /> Analyze pipeline
          </button>
        </div>
      ) : (
        <div className="mt-4 flex-1 space-y-4 overflow-y-auto no-scrollbar">
          <div className="rounded-2xl bg-nb-surface p-4 shadow-lg">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium uppercase tracking-wide ">
                Health Score
              </span>
              <span className="text-lg font-bold text-brand-700">
                {data.healthScore}/100
              </span>
            </div>
            <div className="mt-2 h-2 overflow-hidden rounded-full ">
              {" "}
              <div
                className="h-full rounded-full bg-brand-600 transition-all"
                style={{ width: `${data.healthScore}%` }}
              />
            </div>
            <p className="mt-2.5 text-sm font-semibold text-ink">
              {data.headline}
            </p>
          </div>
          <Section
            icon={TrendingUp}
            title="Observations"
            items={data.insights}
          />
          <Section
            icon={Lightbulb}
            title="Recommendations"
            items={data.recommendations}
          />
        </div>
      )}
    </div>
  );
};

export default DashboardAiInsightCard;

function Section({ icon: Icon, title, items = [] }: any) {
  return (
    <div>
      <div className="mb-2 flex items-center gap-1.5 text-sm font-semibold text-nb-ink">
        <Icon className="h-4 w-4 text-brand-600" /> {title}
      </div>
      <ul className="space-y-1.5">
        {items.map((t: any, i: any) => (
          <li key={i} className="flex gap-2 text-sm text-nb-ink">
            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-300" />
            {t}
          </li>
        ))}
      </ul>
    </div>
  );
}
