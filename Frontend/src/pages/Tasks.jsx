import { useState } from "react";
import { Plus, MoreVertical, Calendar } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { TaskModal } from "@/components/TaskModal";

const initialTasks = [
  { id: "1", title: "Design Login Page", description: "Create a modern login interface with glassmorphism", priority: "high", status: "in-progress", deadline: "Mar 12" },
  { id: "2", title: "API Integration", description: "Connect frontend with backend endpoints", priority: "high", status: "pending", deadline: "Mar 14" },
  { id: "3", title: "Write Unit Tests", description: "Cover main components with tests", priority: "medium", status: "pending", deadline: "Mar 15" },
  { id: "4", title: "Database Schema", description: "Design and implement the database schema", priority: "medium", status: "completed", deadline: "Mar 10" },
  { id: "5", title: "Documentation", description: "Write API documentation", priority: "low", status: "completed", deadline: "Mar 11" },
  { id: "6", title: "Code Review", description: "Review pull requests from team", priority: "low", status: "in-progress", deadline: "Mar 13" },
];

const statusColumns = [
  { key: "pending", label: "Pending", color: "bg-neon-orange" },
  { key: "in-progress", label: "In Progress", color: "bg-neon-blue" },
  { key: "completed", label: "Completed", color: "bg-neon-green" },
];

const priorityConfig = {
  high: { label: "High", class: "bg-destructive/15 text-destructive" },
  medium: { label: "Medium", class: "bg-neon-orange/15 text-neon-orange" },
  low: { label: "Low", class: "bg-neon-green/15 text-neon-green" },
};

const Tasks = () => {
  const [tasks, setTasks] = useState(initialTasks);
  const [modalOpen, setModalOpen] = useState(false);
  const [filter, setFilter] = useState("all");

  const filteredTasks = filter === "all" ? tasks : tasks.filter((t) => t.priority === filter);

  const addTask = (task) => {
    setTasks([...tasks, { ...task, id: Date.now().toString() }]);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between animate-fade-in">
        <div>
          <h1 className="text-3xl font-display font-bold text-foreground">Tasks</h1>
          <p className="text-muted-foreground mt-1">Manage your internship tasks</p>
        </div>
        <Button onClick={() => setModalOpen(true)} className="gradient-primary text-primary-foreground hover:opacity-90 transition-opacity neon-glow">
          <Plus className="w-4 h-4 mr-2" /> Add Task
        </Button>
      </div>

      <div className="flex items-center gap-2 animate-fade-in" style={{ animationDelay: "100ms" }}>
        {["all", "high", "medium", "low"].map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={cn(
              "px-4 py-2 rounded-lg text-sm font-medium transition-all",
              filter === f
                ? "bg-primary/15 text-primary border border-primary/30"
                : "bg-muted/50 text-muted-foreground hover:text-foreground border border-transparent"
            )}
          >
            {f === "all" ? "All" : f.charAt(0).toUpperCase() + f.slice(1)}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {statusColumns.map((col) => (
          <div key={col.key} className="space-y-3 animate-fade-in" style={{ animationDelay: "200ms" }}>
            <div className="flex items-center gap-2 mb-2">
              <div className={cn("w-2 h-2 rounded-full", col.color)} />
              <h3 className="text-sm font-semibold text-foreground">{col.label}</h3>
              <span className="text-xs text-muted-foreground ml-auto">
                {filteredTasks.filter((t) => t.status === col.key).length}
              </span>
            </div>
            <div className="space-y-3">
              {filteredTasks
                .filter((t) => t.status === col.key)
                .map((task) => (
                  <div key={task.id} className="glass-card-hover p-4 cursor-pointer group">
                    <div className="flex items-start justify-between">
                      <h4 className="text-sm font-medium text-foreground group-hover:text-primary transition-colors">{task.title}</h4>
                      <button className="opacity-0 group-hover:opacity-100 transition-opacity text-muted-foreground hover:text-foreground">
                        <MoreVertical className="w-4 h-4" />
                      </button>
                    </div>
                    <p className="text-xs text-muted-foreground mt-1 line-clamp-2">{task.description}</p>
                    <div className="flex items-center justify-between mt-3">
                      <span className={cn("text-xs px-2 py-0.5 rounded-full font-medium", priorityConfig[task.priority].class)}>
                        {priorityConfig[task.priority].label}
                      </span>
                      <div className="flex items-center gap-1 text-xs text-muted-foreground">
                        <Calendar className="w-3 h-3" />
                        {task.deadline}
                      </div>
                    </div>
                  </div>
                ))}
            </div>
          </div>
        ))}
      </div>

      <TaskModal open={modalOpen} onClose={() => setModalOpen(false)} onAdd={addTask} />
    </div>
  );
};

export default Tasks;
