import { cn } from "@/lib/utils";

interface ActivityBarsProps {
  level: number; // 1–5 bars
  className?: string;
}

export const ActivityBars = ({ level, className }: ActivityBarsProps) => {
  return (
    <div className={cn("flex items-center gap-1", className)}>
      {[1, 2, 3, 4, 5].map((bar) => (
        <div
          key={bar}
          className={cn(
            "w-1 h-4 rounded-full transition-colors",
            bar <= level
              ? bar <= 2
                ? "bg-orange-400"
                : bar <= 4
                ? "bg-yellow-400"
                : "bg-blue-400"
              : "bg-muted/30"
          )}
        />
      ))}
    </div>
  );
};
