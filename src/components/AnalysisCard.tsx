import { cn } from "@/lib/utils";
import { ReactNode } from "react";

interface AnalysisCardProps {
  title: string;
  icon: ReactNode;
  children: ReactNode;
  variant?: "default" | "success" | "warning";
  delay?: number;
}

const AnalysisCard = ({ title, icon, children, variant = "default", delay = 0 }: AnalysisCardProps) => {
  return (
    <div
      className={cn(
        "rounded-xl border bg-card p-6 shadow-card animate-slide-up",
        variant === "success" && "border-l-4 border-l-accent",
        variant === "warning" && "border-l-4 border-l-score-moderate"
      )}
      style={{ animationDelay: `${delay}ms` }}
    >
      <div className="flex items-center gap-3 mb-4">
        <div
          className={cn(
            "p-2 rounded-lg",
            variant === "success" && "bg-accent/10 text-accent",
            variant === "warning" && "bg-score-moderate/10 text-score-moderate",
            variant === "default" && "bg-primary/10 text-primary"
          )}
        >
          {icon}
        </div>
        <h3 className="font-semibold text-foreground">{title}</h3>
      </div>
      <div className="text-muted-foreground">{children}</div>
    </div>
  );
};

export default AnalysisCard;
