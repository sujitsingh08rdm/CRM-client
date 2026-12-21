import { LoaderCircle } from "lucide-react";

type FullScreenLoaderProps = {
  size?: "large" | "medium" | "small";
};

const FullScreenLoader = ({ size = "large" }: FullScreenLoaderProps) => {
  const config = {
    large: {
      wrapper: "min-h-screen",
      icon: "h-20 w-20",
    },
    medium: {
      wrapper: "min-h-60 max-h-80",
      icon: "h-14 w-14",
    },
    small: {
      wrapper: "min-h-10 max-h-20",
      icon: "h-9 w-9",
    },
  };

  const { wrapper, icon } = config[size];

  return (
    <div className={`flex items-center justify-center ${wrapper}`}>
      <div className="flex flex-col items-center gap-3">
        <LoaderCircle
          className={`${icon} animate-spin text-nb-accent`}
          strokeWidth={2.5}
        />

        {size === "large" && (
          <p className="text-sm font-bold tracking-wide text-nb-muted">
            Loading...
          </p>
        )}
        {size === "medium" && (
          <p className="text-xs font-semibold tracking-wide text-nb-muted">
            Loading...
          </p>
        )}
      </div>
    </div>
  );
};

export default FullScreenLoader;
