import { cn } from "@/lib/utils";

const tasks = [
  { name: "Frontend Redesign", start: 1, duration: 5, color: "bg-neon-purple", progress: 70 },
  { name: "API Integration", start: 3, duration: 4, color: "bg-neon-blue", progress: 40 },
  { name: "Database Schema", start: 1, duration: 3, color: "bg-neon-green", progress: 100 },
  { name: "Unit Tests", start: 5, duration: 3, color: "bg-neon-orange", progress: 20 },
  { name: "Documentation", start: 6, duration: 4, color: "bg-neon-cyan", progress: 10 },
  { name: "Code Review", start: 4, duration: 2, color: "bg-neon-pink", progress: 60 },
];

const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun", "Mon", "Tue", "Wed"];

const GanttChart = () => {
  return (
    <div className="space-y-6">
      <div className="animate-fade-in">
        <h1 className="text-3xl font-display font-bold text-foreground">Gantt Chart</h1>
        <p className="text-muted-foreground mt-1">Visual project timeline</p>
      </div>

      <div className="glass-card p-6 overflow-x-auto animate-fade-in" style={{ animationDelay: "100ms" }}>
        <div className="flex items-center border-b border-border pb-3 mb-4 min-w-[700px]">
          <div className="w-40 shrink-0 text-sm font-semibold text-foreground">Task</div>
          <div className="flex-1 grid grid-cols-10 gap-0">
            {days.map((d, i) => (<div key={i} className="text-xs text-muted-foreground text-center">{d}</div>))}
          </div>
        </div>

        <div className="space-y-3 min-w-[700px]">
          {tasks.map((task, i) => (
            <div key={i} className="flex items-center group">
              <div className="w-40 shrink-0 text-sm text-foreground truncate pr-4">{task.name}</div>
              <div className="flex-1 grid grid-cols-10 gap-0 relative h-8">
                {days.map((_, j) => (<div key={j} className="border-r border-border/30 h-full" />))}
                <div
                  className={cn("absolute top-1 h-6 rounded-md transition-all duration-300 group-hover:opacity-90", task.color)}
                  style={{ left: `${(task.start - 1) * 10}%`, width: `${task.duration * 10}%`, opacity: 0.7 }}
                >
                  <div className="h-full rounded-md bg-foreground/20" style={{ width: `${task.progress}%` }} />
                  <span className="absolute inset-0 flex items-center justify-center text-[10px] font-medium text-primary-foreground">{task.progress}%</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default GanttChart;
