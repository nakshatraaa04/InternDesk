import { CheckCircle2, FileText, Clock, MessageSquare } from "lucide-react";
import { cn } from "@/lib/utils";

const activities = [
  { icon: CheckCircle2, text: "Completed API Integration task", time: "2h ago", color: "text-neon-green" },
  { icon: FileText, text: "Submitted weekly report", time: "4h ago", color: "text-neon-blue" },
  { icon: Clock, text: "Logged 7.5 hours", time: "5h ago", color: "text-neon-orange" },
  { icon: MessageSquare, text: "Received feedback on UI design", time: "1d ago", color: "text-neon-purple" },
  { icon: CheckCircle2, text: "Finished database schema review", time: "1d ago", color: "text-neon-green" },
];

export function RecentActivity() {
  return (
    <div className="glass-card p-6 animate-fade-in" style={{ animationDelay: "500ms" }}>
      <h3 className="font-display font-semibold text-lg text-foreground mb-4">Recent Activity</h3>
      <div className="space-y-4">
        {activities.map((item, i) => (
          <div key={i} className="flex items-start gap-3">
            <div className={cn("mt-0.5", item.color)}>
              <item.icon className="w-4 h-4" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm text-foreground">{item.text}</p>
              <p className="text-xs text-muted-foreground mt-0.5">{item.time}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
