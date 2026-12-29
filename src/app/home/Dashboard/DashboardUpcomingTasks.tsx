import { AlertTriangle, CalendarClock, Clock } from "lucide-react";
import DashboardSectionHeading from "./DashboardSectionHeading";
import moment from "moment";
import { cn } from "../../../libs/utils";
import { PRIORITY_STYLES, type LeadPriority } from "../../../libs/constants";
import { Badge } from "../../../components/Badge";

const DashboardUpcomingTasks = ({ tasks }: any) => {
  if (!tasks) {
    return;
  }
  const upcoming = tasks
    .filter((t: any) => t.status !== "Completed")
    .sort((a: any, b: any) => {
      if (!a.dueDate) {
        return 1;
      }
      if (!b.dueDate) {
        return -1;
      }
      return new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime();
    })
    .slice(0, 4);

  return (
    <div className="nb-card-flat flex flex-col p-4">
      <DashboardSectionHeading
        title="Upcoming Follow-ups"
        subtitle="Don't let these slip"
        to="/tasks"
        icon={CalendarClock}
      />
      {upcoming.length === 0 ? (
        <p className="py-8 text-center text-sm text-nb-link/80">
          You're all caught up 🎉
        </p>
      ) : (
        <ul className="mt-4 space-y-3">
          {upcoming.map((task: any) => {
            const overdue =
              task.dueDate && moment().isAfter(moment(task.dueDate));

            return (
              <li key={task._id} className="flex items-start gap-3">
                <span
                  className={cn(
                    "mt-1 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg",
                    overdue
                      ? "bg-rose-50 text-rose-600"
                      : "bg-brand-50 text-brand-600",
                  )}
                >
                  {overdue ? <AlertTriangle /> : <Clock />}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium text-nb-ink">
                    {task.title}
                  </p>
                  <p
                    className={cn(
                      "text-xs",
                      overdue ? "text-rose-600" : "text-nb-ink/80",
                    )}
                  >
                    {task.dueDate
                      ? moment(task.dueDate).format("DD-MM-YY")
                      : "No due date"}
                    {task.relatedLead?.name
                      ? ` · ${task.relatedLead.name}`
                      : " . -"}
                  </p>
                </div>
                <Badge
                  className={PRIORITY_STYLES[task.priority as LeadPriority]}
                >
                  {task.priority}
                </Badge>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
};

export default DashboardUpcomingTasks;
