const TaskProgressCard = ({ completed, total }: any) => {
  const percentage = total > 0 ? Math.floor((completed / total) * 100) : 0;

  return (
    <div className="nb-card-flat">
      {/* stat count */}
      <div className="flex items-center justify-between mb-2">
        <span className="text-sm font-medium text-nb-ink">
          {completed} of {total} tasks done
        </span>
        <span className="text-sm font-semibold">{percentage}%</span>
      </div>
      {/* track */}
      <div className="h-2 w-full border rounded-full bg-nb-muted/60 overflow-hidden">
        <div
          className="h-full rounded-full bg-nb-line transition-all duration-500"
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
};

export default TaskProgressCard;
