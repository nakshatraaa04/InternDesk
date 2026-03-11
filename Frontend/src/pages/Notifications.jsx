import { CheckCircle, AlertCircle, MessageSquare, Calendar } from "lucide-react";
import { cn } from "@/lib/utils";

const notifications = [
  { icon: CheckCircle, title: "Task Approved", desc: "Your 'Database Schema' task was approved by supervisor", time: "30m ago", read: false, color: "text-neon-green" },
  { icon: MessageSquare, title: "New Feedback", desc: "Supervisor left feedback on your UI design", time: "2h ago", read: false, color: "text-neon-blue" },
  { icon: Calendar, title: "Deadline Approaching", desc: "Frontend Redesign is due in 2 days", time: "4h ago", read: false, color: "text-neon-orange" },
  { icon: AlertCircle, title: "Report Reminder", desc: "Don't forget to submit your daily report", time: "6h ago", read: true, color: "text-neon-purple" },
  { icon: CheckCircle, title: "Task Completed", desc: "Documentation task marked as completed", time: "1d ago", read: true, color: "text-neon-green" },
];

const Notifications = () => {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between animate-fade-in">
        <div>
          <h1 className="text-3xl font-display font-bold text-foreground">Notifications</h1>
          <p className="text-muted-foreground mt-1">Stay updated on your tasks</p>
        </div>
        <button className="text-sm text-primary hover:underline">Mark all as read</button>
      </div>

      <div className="space-y-3">
        {notifications.map((n, i) => (
          <div
            key={i}
            className={cn("glass-card p-4 flex items-start gap-4 transition-all duration-200 hover:border-primary/30 animate-fade-in", !n.read && "border-l-2 border-l-primary")}
            style={{ animationDelay: `${i * 80}ms` }}
          >
            <div className={cn("w-10 h-10 rounded-full bg-muted/50 flex items-center justify-center shrink-0", n.color)}>
              <n.icon className="w-5 h-5" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between">
                <p className={cn("text-sm font-medium", n.read ? "text-muted-foreground" : "text-foreground")}>{n.title}</p>
                <span className="text-xs text-muted-foreground shrink-0 ml-2">{n.time}</span>
              </div>
              <p className="text-xs text-muted-foreground mt-0.5">{n.desc}</p>
            </div>
            {!n.read && <div className="w-2 h-2 rounded-full bg-primary shrink-0 mt-2 animate-pulse-glow" />}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Notifications;
