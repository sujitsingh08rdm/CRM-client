import { useEffect, useMemo, useState } from "react";
import FullScreenLoader from "../../../components/FullScreenLoader";
import NoDataFound from "../../../components/NoDataFound";
import PageHeader from "../../../components/PageHeader";
import {
  AlertTriangle,
  CalendarCheck,
  CheckCircle2,
  Circle,
  Plus,
} from "lucide-react";
import StatsTile from "../../../components/StatsTile";
import moment from "moment";
import TaskProgressCard from "./TaskProgressCard";
import TaskTabs from "./TaskTabs";
import TaskGroupHeader from "./TaskGroupHeader";
import TaskRow from "./TaskRow";
import { toast } from "sonner";
import TaskFormDialog from "./TaskFormDialog";
import fetcher from "../../../libs/fetcher";
import useSWR, { mutate } from "swr";
import ConfigDialog from "../../../components/ConfigDialog";
import httpRequest from "../../../libs/http-request";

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

const GROUPS = [
  {
    key: "overdue",
    label: "Overdue",
    labelClass: "text-rose-700",
    countClass: "bg-rose-50 text-rose-700",
  },
  {
    key: "today",
    label: "Due today",
    labelClass: "text-amber-700",
    countClass: "bg-amber-50 text-amber-700",
  },
  {
    key: "upcoming",
    label: "Upcoming",
    labelClass: "text-ink",
    countClass: "bg-surface-muted text-ink-soft",
  },
  {
    key: "nodate",
    label: "No due date",
    labelClass: "text-ink-soft",
    countClass: "bg-surface-muted text-ink-soft",
  },
  {
    key: "completed",
    label: "Completed",
    labelClass: "text-brand-700",
    countClass: "bg-brand-50 text-brand-700",
  },
];

const STATUS_TABS = [
  { value: "all", label: "All" },
  { value: "Pending", label: "Pending" },
  { value: "In-Progress", label: "In Progress" },
  { value: "Completed", label: "Completed" },
];

function Tasks() {
  // raw data
  const [tasks, setTasks] = useState<any>(null);
  const [tab, setTab] = useState("all");
  const [formOpen, setFormOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [leads, setLeads] = useState(null);
  const [deleting, setDeleting] = useState(false);
  const [toDelete, setToDelete] = useState<any | null>(null);

  const { data: leadsData } = useSWR(["/api/leads", {}], fetcher);
  const { data, isLoading, error } = useSWR(["/api/tasks", {}], fetcher);

  useEffect(() => {
    setLeads(leadsData && leadsData.leads);
    if (data && data.tasks) {
      setTasks(data.tasks);
    }
  }, [leadsData, data]);

  const filtered = useMemo(() => {
    if (!tasks) return [];
    if (tab === "all") return tasks;
    return tasks.filter((t: any) => t.status === tab);
  }, [tasks, tab]);

  const stats = useMemo(() => {
    if (!tasks) {
      return { total: 0, pending: 0, overdue: 0, completed: 0 };
    }
    return {
      total: tasks.length,
      pending: tasks.filter((task: any) => task.status === "Pending").length,
      overdue: tasks.filter(isOverdue).length,
      completed: tasks.filter((task: any) => task.status === "Completed")
        .length,
    };
  }, [tasks]);

  const groupedSections = useMemo(() => {
    if (!filtered) {
      return;
    }
    const map: any = {};
    GROUPS.forEach((g) => (map[g.key] = []));

    filtered.forEach((t: any) => {
      const key = groupKey(t);
      map[key].push(t);
    });

    // Return only non-empty groups in display order
    return GROUPS.filter((g) => map[g.key].length > 0).map((g) => ({
      ...g,
      tasks: map[g.key],
    }));
  }, [filtered]);

  if (isLoading) {
    return <FullScreenLoader size="medium" />;
  }

  if (error) {
    return (
      <NoDataFound
        title="Something went Wrong"
        description={JSON.stringify(error)}
      />
    );
  }

  function isOverdue(task: any) {
    if (!task.dueDate || task.status === "Completed") {
      return false;
    }
    const date = new Date(task.dueDate);
    return moment().isAfter(moment(date), "day");
  }

  function groupKey(task: any) {
    if (task.status === "Completed") return "completed";
    if (!task.dueDate) return "nodate";
    const d = new Date(task.dueDate);
    if (moment(d).isSame(moment(), "day")) return "today";
    if (moment(d).isBefore(moment(), "day")) return "overdue";
    return "upcoming";
  }

  /** Toggle task: Completed ↔ Pending (In Progress tasks also toggle to Completed). */
  const handleToggle = async (task: any) => {
    const next = task.status === "Completed" ? "Pending" : "Completed";
    try {
      await httpRequest.put(`/api/tasks/${task._id}`, { status: next });
      mutate(["/api/tasks", {}]);
    } catch (err: any) {
      toast.error(err?.message ?? "Could not update task");
    }
  };

  const confirmDelete = async () => {
    setDeleting(true);
    try {
      await httpRequest.delete(`/api/tasks/${toDelete._id}`);
      toast.success("Task deleted");
      setToDelete(null);
      mutate(["/api/tasks", {}]);
    } catch (err: any) {
      toast.error(err?.message ?? "Could not delete task");
    } finally {
      setDeleting(false);
    }
  };

  const openEdit = (task: any) => {
    setEditing(task);
    setFormOpen(true);
  };

  return (
    <div className="space-y-4">
      {/* Page headers */}
      <PageHeader
        title="Follow-ups"
        subtitle="Stay on top of every commitment."
      >
        <button onClick={() => setFormOpen(true)} className="nb-btn">
          <Plus />
          Add Task
        </button>
      </PageHeader>
      {/* KPI stats cards */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <StatsTile
          label="Total tasks"
          value={stats.total}
          icon={CalendarCheck}
        />
        <StatsTile label="Pending" value={stats.pending} icon={Circle} />
        <StatsTile label="Overdue" value={stats.overdue} icon={AlertTriangle} />
        <StatsTile
          label="Completed"
          value={stats.completed}
          icon={CheckCircle2}
        />
      </div>
      {/* completion bar */}
      {tasks !== null && (
        <TaskProgressCard completed={stats.completed} total={stats.total} />
      )}
      {/* Status filter tabs + grouped task list */}
      <div className="nb-card-flat ">
        {/* Tabs toolbar */}
        <div className="border-b px-4 py-2">
          <TaskTabs value={tab} onChange={setTab} tabs={STATUS_TABS} />
        </div>
        {/* Body */}
        {groupedSections &&
          groupedSections.map((group) => (
            <div key={group.key}>
              <TaskGroupHeader
                label={group.label}
                count={group.tasks.length}
                labelClass={group.labelClass}
                countClass={group.countClass}
              />
              <div className="divide-y divide-line">
                {group.tasks.map((task: any) => (
                  <TaskRow
                    key={task._id}
                    task={task}
                    onToggle={handleToggle}
                    onEdit={openEdit}
                    onDelete={setToDelete}
                  />
                ))}
              </div>
            </div>
          ))}
      </div>
      {/* Add / Edit dialog */}
      <TaskFormDialog
        open={formOpen}
        onClose={() => setFormOpen(false)}
        task={editing}
        leads={leads}
      />

      {/* Delete */}
      <ConfigDialog
        open={Boolean(toDelete)}
        onClose={() => setToDelete(null)}
        onConfirm={confirmDelete}
        loading={deleting}
        title="Delete this task?"
        description={`"${toDelete?.title}" will be permanently removed.`}
        confirmLabel="Delete task"
      />
    </div>
  );
}

export default Tasks;
