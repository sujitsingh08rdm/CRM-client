import {
  ArrowUpDown,
  ArrowUpRight,
  CalendarRange,
  CheckCircle2,
  CreditCard,
  Plus,
  Target,
} from "lucide-react";
import { useAuthStore } from "../../../zustand";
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

const SAMPLE = {
  success: true,
  stats: {
    revenueWon: 430000,
    pipelineValue: 1105000,
    totalLeads: 15,
    totalContacts: 25,
    openTasks: 12,
    conversionRate: 57,
  },
  pipeline: [
    { stage: "New", count: 2, value: 75000 },
    { stage: "Contacted", count: 2, value: 105000 },
    { stage: "Qualified", count: 2, value: 155000 },
    { stage: "Proposal", count: 2, value: 205000 },
    { stage: "Won", count: 4, value: 430000 },
    { stage: "Lost", count: 3, value: 135000 },
  ],
  trends: [
    { month: "Jul", leads: 2, won: 85000 },
    { month: "Aug", leads: 2, won: 120000 },
    { month: "Sep", leads: 3, won: 150000 },
    { month: "Oct", leads: 2, won: 0 },
    { month: "Nov", leads: 3, won: 75000 },
    { month: "Dec", leads: 3, won: 0 },
  ],
  recentLeads: [
    {
      id: "695100000000000000000001",
      name: "Ethan Hall",
      company: "BluePeak",
      status: "Contacted",
      value: 50000,
      updatedAt: "2026-12-18T00:00:00.000Z",
    },
    {
      id: "695100000000000000000002",
      name: "Daniel Lewis",
      company: "Quantum Labs",
      status: "New",
      value: 35000,
      updatedAt: "2026-12-03T00:00:00.000Z",
    },
    {
      id: "695100000000000000000003",
      name: "Mia Walker",
      company: "Vertex Systems",
      status: "Qualified",
      value: 90000,
      updatedAt: "2026-12-10T00:00:00.000Z",
    },
    {
      id: "695100000000000000000004",
      name: "James Anderson",
      company: "InnoSoft",
      status: "Won",
      value: 150000,
      updatedAt: "2026-12-26T00:00:00.000Z",
    },
    {
      id: "695100000000000000000005",
      name: "Sophia Taylor",
      company: "FinEdge",
      status: "Contacted",
      value: 55000,
      updatedAt: "2026-12-27T00:00:00.000Z",
    },
    {
      id: "695100000000000000000006",
      name: "Robert Thomas",
      company: "WebSphere",
      status: "Proposal",
      value: 110000,
      updatedAt: "2026-12-27T00:00:00.000Z",
    },
  ],
};

export const sampleTasks = [
  {
    _id: "task001",
    owner: "user001",
    title: "Follow up with John Smith",
    description: "Discuss the enterprise CRM pricing proposal.",
    dueDate: "2026-12-27T10:00:00.000Z",
    status: "Pending",
    priority: "High",
    completedAt: null,
    relatedLead: {
      _id: "lead001",
      name: "John Smith",
      email: "john.smith@example.com",
      company: "TechNova Solutions",
      phone: "+1-555-0101",
    },
    relatedContact: null,
    createdAt: "2026-12-20T09:00:00.000Z",
    updatedAt: "2026-12-20T09:00:00.000Z",
  },
  {
    _id: "task002",
    owner: "user001",
    title: "Send project proposal",
    description: "Prepare and send the initial project proposal.",
    dueDate: "2026-12-28T14:00:00.000Z",
    status: "In-Progress",
    priority: "Urgent",
    completedAt: null,
    relatedLead: {
      _id: "lead002",
      name: "Sarah Johnson",
      email: "sarah@example.com",
      company: "CloudPeak Inc.",
      phone: "+1-555-0102",
    },
    relatedContact: null,
    createdAt: "2026-12-21T11:00:00.000Z",
    updatedAt: "2026-12-22T11:00:00.000Z",
  },
  {
    _id: "task003",
    owner: "user001",
    title: "Schedule client meeting",
    description: "Arrange a meeting to discuss onboarding requirements.",
    dueDate: "2026-12-22T09:30:00.000Z",
    status: "Pending",
    priority: "Medium",
    completedAt: null,
    relatedLead: null,
    relatedContact: {
      _id: "contact001",
      name: "Michael Brown",
      email: "michael@example.com",
      company: "BrightTech",
      phone: "+1-555-0103",
    },
    createdAt: "2026-12-21T12:00:00.000Z",
    updatedAt: "2026-12-21T12:00:00.000Z",
  },
  {
    _id: "task004",
    owner: "user001",
    title: "Update contact information",
    description: "Verify the client's email and phone number.",
    dueDate: "2026-12-25T16:00:00.000Z",
    status: "Completed",
    priority: "Low",
    completedAt: "2026-12-24T15:30:00.000Z",
    relatedLead: null,
    relatedContact: {
      _id: "contact002",
      name: "Emily Davis",
      email: "emily@example.com",
      company: "NextGen Systems",
      phone: "+1-555-0104",
    },
    createdAt: "2026-12-19T08:00:00.000Z",
    updatedAt: "2026-12-24T15:30:00.000Z",
  },
  {
    _id: "task005",
    owner: "user001",
    title: "Prepare product demonstration",
    description: "Create a demo environment for the sales presentation.",
    dueDate: "2026-12-30T11:00:00.000Z",
    status: "In-Progress",
    priority: "High",
    completedAt: null,
    relatedLead: {
      _id: "lead003",
      name: "David Wilson",
      email: "david@example.com",
      company: "PixelWorks",
      phone: "+1-555-0105",
    },
    relatedContact: null,
    createdAt: "2026-12-22T10:00:00.000Z",
    updatedAt: "2026-12-23T10:00:00.000Z",
  },
  {
    _id: "task006",
    owner: "user001",
    title: "Review contract documents",
    description: "Review the updated agreement before sending it for approval.",
    dueDate: "2026-12-26T13:00:00.000Z",
    status: "Pending",
    priority: "Urgent",
    completedAt: null,
    relatedLead: null,
    relatedContact: {
      _id: "contact003",
      name: "Olivia Martin",
      email: "olivia@example.com",
      company: "Apex Digital",
      phone: "+1-555-0106",
    },
    createdAt: "2026-12-23T09:00:00.000Z",
    updatedAt: "2026-12-23T09:00:00.000Z",
  },
  {
    _id: "task007",
    owner: "user001",
    title: "Send payment reminder",
    description: "Remind the client about the outstanding invoice.",
    dueDate: "2026-12-24T12:00:00.000Z",
    status: "Completed",
    priority: "Medium",
    completedAt: "2026-12-24T11:00:00.000Z",
    relatedLead: null,
    relatedContact: {
      _id: "contact004",
      name: "James Anderson",
      email: "james@example.com",
      company: "Innovate Labs",
      phone: "+1-555-0107",
    },
    createdAt: "2026-12-18T10:00:00.000Z",
    updatedAt: "2026-12-24T11:00:00.000Z",
  },
  {
    _id: "task008",
    owner: "user001",
    title: "Research competitor pricing",
    description: "Compare pricing models of competing CRM platforms.",
    dueDate: "2026-12-31T17:00:00.000Z",
    status: "Pending",
    priority: "Low",
    completedAt: null,
    relatedLead: {
      _id: "lead004",
      name: "Sophia Taylor",
      email: "sophia@example.com",
      company: "GrowthHub",
      phone: "+1-555-0108",
    },
    relatedContact: null,
    createdAt: "2026-12-23T14:00:00.000Z",
    updatedAt: "2026-12-23T14:00:00.000Z",
  },
  {
    _id: "task009",
    owner: "user001",
    title: "Prepare monthly sales report",
    description: "Compile lead conversion and sales performance metrics.",
    dueDate: "2026-12-26T18:00:00.000Z",
    status: "In-Progress",
    priority: "High",
    completedAt: null,
    relatedLead: null,
    relatedContact: null,
    createdAt: "2026-12-20T15:00:00.000Z",
    updatedAt: "2026-12-25T09:00:00.000Z",
  },
  {
    _id: "task010",
    owner: "user001",
    title: "Complete client onboarding",
    description: "Finish account setup and share onboarding documentation.",
    dueDate: "2026-12-22T10:00:00.000Z",
    status: "Completed",
    priority: "Medium",
    completedAt: "2026-12-22T09:45:00.000Z",
    relatedLead: {
      _id: "lead005",
      name: "Daniel Thomas",
      email: "daniel@example.com",
      company: "Vertex Technologies",
      phone: "+1-555-0109",
    },
    relatedContact: null,
    createdAt: "2026-12-17T09:00:00.000Z",
    updatedAt: "2026-12-22T09:45:00.000Z",
  },
];

export const SAMPLE_CONTACTS = [
  {
    _id: "6b2bf3114090094cf0e53f54",
    owner: "6b2138b26a93b9c2d6b19e7c",
    name: "Stephanie Barber",
    email: "",
    phone: "",
    company: "SB Ceramics",
    title: "Ceramicist",
    tags: ["CEO", "Bosswoman"],
    note: "",
    favorite: false,
    createdAt: "2026-12-23T16:13:05.432Z",
    updatedAt: "2026-12-23T16:13:05.432Z",
    __v: 0,
  },
  {
    _id: "6b2bf3114090094cf0e53f55",
    owner: "6b2138b26a93b9c2d6b19e7c",
    name: "Rahul Sharma",
    email: "rahul.sharma@gmail.com",
    phone: "+91-9876543210",
    company: "TechNova Solutions",
    title: "Software Engineer",
    tags: ["Developer", "Tech"],
    note: "Interested in potential collaboration.",
    favorite: true,
    createdAt: "2026-12-22T10:30:05.432Z",
    updatedAt: "2026-12-22T10:30:05.432Z",
    __v: 0,
  },
  {
    _id: "6b2bf3114090094cf0e53f56",
    owner: "6b2138b26a93b9c2d6b19e7c",
    name: "Emily Johnson",
    email: "emily.johnson@designhub.com",
    phone: "+1-1234567890",
    company: "DesignHub",
    title: "UI/UX Designer",
    tags: ["Designer", "Creative"],
    note: "Met at the design conference.",
    favorite: false,
    createdAt: "2026-12-21T08:15:05.432Z",
    updatedAt: "2026-12-21T08:15:05.432Z",
    __v: 0,
  },
  {
    _id: "6b2bf3114090094cf0e53f57",
    owner: "6b2138b26a93b9c2d6b19e7c",
    name: "Michael Anderson",
    email: "michael@andersonconsulting.com",
    phone: "+1-9876543210",
    company: "Anderson Consulting",
    title: "Business Consultant",
    tags: ["Consultant", "Business"],
    note: "",
    favorite: true,
    createdAt: "2026-12-20T14:45:05.432Z",
    updatedAt: "2026-12-20T14:45:05.432Z",
    __v: 0,
  },
  {
    _id: "6b2bf3114090094cf0e53f58",
    owner: "6b2138b26a93b9c2d6b19e7c",
    name: "Priya Patel",
    email: "",
    phone: "+91-9123456780",
    company: "GrowthX Media",
    title: "Marketing Manager",
    tags: ["Marketing", "Manager", "Lead"],
    note: "Follow up regarding marketing proposal.",
    favorite: false,
    createdAt: "2026-12-19T11:20:05.432Z",
    updatedAt: "2026-12-19T11:20:05.432Z",
    __v: 0,
  },
  {
    _id: "6b2bf3114090094cf0e53f59",
    owner: "6b2138b26a93b9c2d6b19e7c",
    name: "David Wilson",
    email: "david.wilson@example.com",
    phone: "",
    company: "Wilson Enterprises",
    title: "CEO",
    tags: ["Founder", "CEO"],
    note: "Potential business partner.",
    favorite: true,
    createdAt: "2026-12-18T09:10:05.432Z",
    updatedAt: "2026-12-18T09:10:05.432Z",
    __v: 0,
  },
  {
    _id: "6b2bf3114090094cf0e53f5a",
    owner: "6b2138b26a93b9c2d6b19e7c",
    name: "Sophia Martinez",
    email: "sophia.martinez@example.com",
    phone: "+1-4567891230",
    company: "PixelCraft Studio",
    title: "Product Designer",
    tags: ["Product", "Design"],
    note: "",
    favorite: false,
    createdAt: "2026-12-17T16:30:05.432Z",
    updatedAt: "2026-12-17T16:30:05.432Z",
    __v: 0,
  },
  {
    _id: "6b2bf3114090094cf0e53f5b",
    owner: "6b2138b26a93b9c2d6b19e7c",
    name: "Arjun Mehta",
    email: "arjun.mehta@example.com",
    phone: "+91-9988776655",
    company: "Mehta Financial Services",
    title: "Financial Advisor",
    tags: ["Finance", "Advisor", "VIP"],
    note: "Existing client. Prefers email communication.",
    favorite: true,
    createdAt: "2026-12-16T12:00:05.432Z",
    updatedAt: "2026-12-16T12:00:05.432Z",
    __v: 0,
  },
  {
    _id: "6b2bf3114090094cf0e53f5c",
    owner: "6b2138b26a93b9c2d6b19e7c",
    name: "Olivia Brown",
    email: "",
    phone: "",
    company: "",
    title: "",
    tags: [],
    note: "",
    favorite: false,
    createdAt: "2026-12-15T07:45:05.432Z",
    updatedAt: "2026-12-15T07:45:05.432Z",
    __v: 0,
  },
  {
    _id: "6b2bf3114090094cf0e53f5d",
    owner: "6b2138b26a93b9c2d6b19e7c",
    name: "Daniel Thompson",
    email: "daniel.thompson@example.com",
    phone: "+1-7891234560",
    company: "Thompson Digital",
    title: "Digital Marketing Director",
    tags: ["Marketing", "Director", "Partner"],
    note: "Interested in a long-term partnership.",
    favorite: false,
    createdAt: "2026-12-14T13:25:05.432Z",
    updatedAt: "2026-12-14T13:25:05.432Z",
    __v: 0,
  },
];

const sampleLeads = [
  {
    id: "695100000000000000000001",
    name: "Ethan Hall",
    company: "BluePeak",
    status: "Contacted",
    value: 50000,
    updatedAt: "2026-12-18T00:00:00.000Z",
  },
  {
    id: "695100000000000000000002",
    name: "Daniel Lewis",
    company: "Quantum Labs",
    status: "New",
    value: 35000,
    updatedAt: "2026-12-03T00:00:00.000Z",
  },
  {
    id: "695100000000000000000003",
    name: "Mia Walker",
    company: "Vertex Systems",
    status: "Qualified",
    value: 90000,
    updatedAt: "2026-12-10T00:00:00.000Z",
  },
  {
    id: "695100000000000000000004",
    name: "James Anderson",
    company: "InnoSoft",
    status: "Won",
    value: 150000,
    updatedAt: "2026-12-26T00:00:00.000Z",
  },
  {
    id: "695100000000000000000005",
    name: "Sophia Taylor",
    company: "FinEdge",
    status: "Contacted",
    value: 55000,
    updatedAt: "2026-12-27T00:00:00.000Z",
  },
  {
    id: "695100000000000000000006",
    name: "Robert Thomas",
    company: "WebSphere",
    status: "Proposal",
    value: 110000,
    updatedAt: "2026-12-27T00:00:00.000Z",
  },
];

const Dashboard = () => {
  const { user } = useAuthStore((state) => state);

  const [data, setData] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [tasks, setTasks] = useState<any>(null);
  const [leads, setLeads] = useState<any>(null);
  const [contacts, setContacts] = useState<any>(null);
  const [error, setError] = useState(null);

  const today = new Date();
  const start = new Date(today.getFullYear(), today.getMonth() - 5, 1);
  const rangeLabel = `${moment(start).format("D MMM")} - ${moment(today).format("D MMM")}`;

  const [range, setRange] = useState("monthly");

  const stats = data?.stats || {};

  useEffect(() => {
    setIsLoading(true);
    setTimeout(() => {
      setData(SAMPLE);
      setTasks(sampleTasks);
      setContacts(SAMPLE_CONTACTS);
      setLeads(sampleLeads);
      setIsLoading(false);
    }, 1000);
  }, [data]);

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
          <div>AI Insight</div>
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
