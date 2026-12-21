interface StatsTilePropInterface {
  icon: any;
  label: string;
  value: string | number;
}

const StatsTile = ({ icon: Icon, label, value }: StatsTilePropInterface) => {
  return (
    <div className="nb-card p-4">
      <div className="flex items-center gap-2 ">
        <div className="flex w-10 h-10 shrink-0 items-center justify-center rounded-2xl">
          <Icon className="w-6 h-6" />
        </div>
        <div className="min-w-0">
          <p className="nb-p">{label}</p>
          <p className="nb-h3">{value}</p>
        </div>
      </div>
    </div>
  );
};

export default StatsTile;
