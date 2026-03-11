import { Calendar, AlertCircle } from "lucide-react";
import { cn } from "@/lib/utils";

const deadlines = [
  { task: "Frontend Redesign", date: "Mar 12, 2026", priority: "high" },
  { task: "API Documentation", date: "Mar 14, 2026", priority: "medium" },
  { task: "Unit Tests", date: "Mar 15, 2026", priority: "low" },
  { task: "Weekly Presentation", date: "Mar 16, 2026", priority: "high" },
];

const priorityStyles = {
  high: "bg-destructive/15 text-destructive border-destructive/30",
  medium: "bg-neon-orange/15 text-neon-orange border-neon-orange/30",
  low: "bg-neon-green/15 text-neon-green border-neon-green/30",
};

export function UpcomingDeadlines() {
  return (
    <div className="glass-card p-6 animate-fade-in" style={{ animationDelay: "600ms" }}>
      <h3 className="font-display font-semibold text-lg text-foreground mb-4">Upcoming Deadlines</h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {deadlines.map((item, i) => (
          <div key={i} className="p-4 rounded-lg bg-muted/30 border border-border hover:border-primary/30 transition-all duration-200">
            <div className="flex items-center justify-between mb-2">
              <span className={cn("text-xs px-2 py-0.5 rounded-full border font-medium capitalize", priorityStyles[item.priority])}>
                {item.priority}
              </span>
              <AlertCircle className="w-4 h-4 text-muted-foreground" />
            </div>
            <p className="text-sm font-medium text-foreground">{item.task}</p>
            <div className="flex items-center gap-1.5 mt-2 text-xs text-muted-foreground">
              <Calendar className="w-3 h-3" />
              {item.date}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
