import {
  ArrowUpRight,
  CalendarRange,
  CheckCircle2,
  CreditCard,
  Plus,
  Target,
} from "lucide-react";
import { useAuthStore } from "../../../zustand";
import useSWR from "swr";
import { Link } from "react-router";
import PageHeader from "../../../components/PageHeader";
import moment from "moment";
import { useEffect, useState } from "react";
import FullScreenLoader from "../../../components/FullScreenLoader";
import NoDataFound from "../../../components/NoDataFound";
import DashboardHeroCard from "./DashboardHeroCard";
import { currency } from "../../../libs/utils";
import { Badge } from "../../../components/Badge";
import DashboardSectionHeading from "./DashboardSectionHeading";
import DashboardUpcomingTasks from "./DashboardUpcomingTasks";
import DashboardTopContactsCard from "./DashboardTopContactsCard";
import { Tabs } from "../../../components/Tabs";
import DashboardEngagementChart from "./DashboardEngagementChart";
import DashboardActivityTable from "./DashboardActivityTable";
import DashboardPipelineByStage from "./DashboardPipelineByStage";
import DashboardBalanceChart from "./DashboardBalanceChart";
import DashboardLeadSource from "./DashboardLeadSource";
import DashboardTopDeals from "./DashboardTopDeals";
import fetcher from "../../../libs/fetcher";
import DashboardAiInsightCard from "./DashboardAiInsightCard";

const Dashboard = () => {
  const { data, isLoading, error } = useSWR(
    ["/api/analytics/overview", {}],
    fetcher,
  );
  const { data: leadsData } = useSWR(["/api/leads", {}], fetcher);
  const { data: contactsData } = useSWR(["/api/contacts", {}], fetcher);
  const { data: tasksData } = useSWR(["/api/tasks", {}], fetcher);

  const { user } = useAuthStore((state) => state);
  const [tasks, setTasks] = useState<any>(null);
  const [leads, setLeads] = useState<any>(null);
  const [contacts, setContacts] = useState<any>(null);

  const today = new Date();
  const start = new Date(today.getFullYear(), today.getMonth() - 5, 1);
  const rangeLabel = `${moment(start).format("D MMM")} - ${moment(today).format("D MMM")}`;

  const [range, setRange] = useState("monthly");

  const stats = data?.stats || {};

  useEffect(() => {
    if (!isLoading) {
      setLeads(leadsData?.leads);
      setContacts(contactsData?.data);
      setTasks(tasksData?.tasks);
    }
  }, [data, leadsData, contactsData, tasksData]);

  if (isLoading) {
    return <FullScreenLoader />;
  }

  if (error) {
    return (
      <NoDataFound
        title="Something went Wrong"
        description={JSON.stringify(error)}
      />
    );
  }

  return (
    <div className="space-y-4">
      {/* Title Row */}
      <PageHeader
        title={`Welcome Back, ${user?.name?.split(" ")[0]}`}
        subtitle="Track and qualify every opportuinity"
      >
        <button className="nb-btn-ghost shadow-none h-12">
          <CalendarRange className="h-4 w-4" />
          {rangeLabel}
        </button>
        <button className="nb-btn shadow-none h-12 ">
          <Link to="/leads" className="flex items-center gap-1">
            <Plus className="h-4 w-4" /> Add New Lead
          </Link>
        </button>
      </PageHeader>
      {/* Balanced 3 column composition - cards distributed so the columns end at same height leaving no vertical gaps. */}
      <div className="grid grid-cols-1 items-center gap-4 lg:grid-cols-12">
        {/* left columns */}
        <div className="space-y-5 lg:col-span-3">
          <DashboardHeroCard value={stats.pipelineValue} />
          {/*  */}
          <div className="nb-card-flat p-4">
            <p className="text-sm text-nb-ink">Weekly Revenue</p>
            <div className="mt-2 flex items-end justify-between gap-2">
              <p className="font-display text-2xl font-bold text-nb-ink">
                {currency(stats.revenueWon)}
              </p>
              <Badge>
                <ArrowUpRight className="w-4 h-4" />
                12.8%
              </Badge>
            </div>
          </div>
          {/* Conversion stats */}
          <div className="p-6 nb-card-flat">
            <DashboardSectionHeading
              icon={Target}
              title="Conversion"
              subtitle="Win rate"
            />
            <div className="mt-4 flex items-end gap-2">
              <p className="font-display text-2xl font-bold text-nb-ink">
                {stats.conversionRate ?? 0}
                <span className="text-xl text-nb-ink/80">%</span>
              </p>
              <Badge>
                <ArrowUpRight />
                4.1%
              </Badge>
            </div>
            <p className="mt-1 text-sm text-ink-soft">
              {stats.totalLeads ?? 0} leads · {stats.openTasks ?? 0} open tasks
            </p>
          </div>

          {/*  */}
          <DashboardUpcomingTasks tasks={tasks} />
          <DashboardTopContactsCard contacts={contacts} />
        </div>

        {/*  Center*/}
        <div className="space-y-5 lg:col-span-6">
          <div className="p-6 nb-card-flat">
            <DashboardSectionHeading
              icon={CreditCard}
              title="Pipeline Engagement"
              subtitle="New leads per month"
              action={
                <Tabs
                  value={range}
                  onChange={setRange}
                  tabs={[
                    { value: "monthly", label: "Monthly" },
                    { value: "annually", label: "Annually" },
                  ]}
                />
              }
            />
            <div className="mt-4">
              <DashboardEngagementChart trend={data?.trends || []} />
            </div>
          </div>
          <div className="p-6 nb-card-flat">
            <DashboardSectionHeading
              title="Lead Activity"
              subtitle="Recent Lead Movements"
              to="/leads"
            />
            <div className="mt-4">
              <DashboardActivityTable leads={data?.recentLeads || []} />
            </div>
          </div>
          <DashboardPipelineByStage pipeline={data?.pipeline || []} />
        </div>

        {/* End right */}
        <div className="space-y-5 lg:col-span-3">
          {/* card - revenue and balance card */}
          <div className="nb-card-flat p-6">
            <DashboardSectionHeading
              title="Revenue Goal"
              subtitle="Closed-won total"
              to="/pipeline"
            />{" "}
            <p className="mt-4 text-center text-sm text-nb-ink">Total Won</p>
            <p className="text-center font-display text-3xl font-bold tracking-tight text-nb-line">
              {currency(stats.revenueWon)}
            </p>
            <DashboardBalanceChart trend={data?.trends || []} />
            <div className="mt-4 flex items-center gap-2">
              <Link
                to="/leads"
                className="inline-flex h-10 flex-1 items-center justify-center gap-1.5 rounded-full text-sm font-semibold text-nb-ink transition  hover:text-nb-accent"
              >
                <Plus className="h-4 w-4" /> Add Lead
              </Link>
              <Link
                to="/tasks"
                className="inline-flex h-10 flex-1 items-center justify-center gap-1.5 rounded-full text-sm font-semibold text-nb-ink transition  hover:text-nb-accent"
              >
                <CheckCircle2 className="h-4 w-4" /> Task
              </Link>
            </div>
          </div>

          {/* AI inghit CARD */}
          <DashboardAiInsightCard />
          {/* Leadds source */}
          <DashboardLeadSource leads={leads} />
          {/* top deals */}
          <DashboardTopDeals leads={leads} />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
