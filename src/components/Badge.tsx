import { cn } from "../libs/utils";

/** Small status pill. Pass `className` for color, or use a preset via `tone`. */
export function Badge({ className, dot, children, ...props }: any) {
  return (
    <span className={cn("nb-badge", className)} {...props}>
      {dot && <span className={cn("h-1.5 w-1.5 rounded-full", dot)} />}
      {children}
    </span>
  );
}
