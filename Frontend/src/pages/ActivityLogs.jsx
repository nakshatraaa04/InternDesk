import { CheckCircle2, FileText, Clock, Edit, Trash, MessageSquare, Upload } from "lucide-react";
import { cn } from "@/lib/utils";

const logs = [
  { icon: CheckCircle2, action: "Task Created", detail: "Frontend Redesign added", time: "10:30 AM", date: "Mar 10", color: "text-neon-green" },
  { icon: Edit, action: "Task Updated", detail: "API Integration status → In Progress", time: "09:15 AM", date: "Mar 10", color: "text-neon-blue" },
  { icon: FileText, action: "Report Submitted", detail: "Week 10 daily report", time: "05:00 PM", date: "Mar 9", color: "text-neon-purple" },
  { icon: Upload, action: "File Uploaded", detail: "screenshot-v2.png", time: "03:45 PM", date: "Mar 9", color: "text-neon-cyan" },
  { icon: MessageSquare, action: "Feedback Received", detail: "Great progress on UI!", time: "02:00 PM", date: "Mar 9", color: "text-neon-orange" },
  { icon: Trash, action: "Task Deleted", detail: "Removed duplicate task", time: "11:00 AM", date: "Mar 8", color: "text-destructive" },
  { icon: Clock, action: "Hours Logged", detail: "8 hours recorded", time: "05:30 PM", date: "Mar 8", color: "text-neon-green" },
];

const ActivityLogs = () => {
  return (
    <div className="space-y-6">
      <div className="animate-fade-in">
        <h1 className="text-3xl font-display font-bold text-foreground">Activity Logs</h1>
        <p className="text-muted-foreground mt-1">Track all your actions</p>
      </div>

      <div className="glass-card p-6 animate-fade-in" style={{ animationDelay: "100ms" }}>
        <div className="relative">
          <div className="absolute left-[19px] top-0 bottom-0 w-px bg-border" />
          <div className="space-y-6">
            {logs.map((log, i) => (
              <div key={i} className="flex items-start gap-4 relative">
                <div className={cn("w-10 h-10 rounded-full bg-muted/50 flex items-center justify-center z-10 border border-border", log.color)}>
                  <log.icon className="w-4 h-4" />
                </div>
                <div className="flex-1 pt-1">
                  <div className="flex items-center gap-2">
                    <p className="text-sm font-medium text-foreground">{log.action}</p>
                    <span className="text-xs text-muted-foreground">{log.time}</span>
                  </div>
                  <p className="text-xs text-muted-foreground mt-0.5">{log.detail}</p>
                  <p className="text-xs text-muted-foreground/60 mt-0.5">{log.date}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ActivityLogs;
