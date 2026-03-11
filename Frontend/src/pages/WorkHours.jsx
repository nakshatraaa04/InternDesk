import { Clock, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

const weeklyData = [
  { day: "Mon", hours: 8 }, { day: "Tue", hours: 7.5 }, { day: "Wed", hours: 6 },
  { day: "Thu", hours: 8.5 }, { day: "Fri", hours: 7 }, { day: "Sat", hours: 3 }, { day: "Sun", hours: 0 },
];

const timeEntries = [
  { date: "Mar 10", start: "09:00", end: "17:00", total: "8h" },
  { date: "Mar 9", start: "09:30", end: "17:00", total: "7.5h" },
  { date: "Mar 8", start: "10:00", end: "16:00", total: "6h" },
  { date: "Mar 7", start: "08:30", end: "17:00", total: "8.5h" },
];

const WorkHours = () => {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between animate-fade-in">
        <div>
          <h1 className="text-3xl font-display font-bold text-foreground">Work Hours</h1>
          <p className="text-muted-foreground mt-1">Track your daily work hours</p>
        </div>
        <Button className="gradient-primary text-primary-foreground hover:opacity-90 neon-glow"><Plus className="w-4 h-4 mr-2" /> Log Hours</Button>
      </div>

      <div className="glass-card p-6 animate-fade-in" style={{ animationDelay: "100ms" }}>
        <h3 className="font-display font-semibold text-lg text-foreground mb-4">Weekly Overview</h3>
        <ResponsiveContainer width="100%" height={250}>
          <BarChart data={weeklyData}>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(240, 12%, 18%)" />
            <XAxis dataKey="day" stroke="hsl(220, 10%, 55%)" fontSize={12} />
            <YAxis stroke="hsl(220, 10%, 55%)" fontSize={12} />
            <Tooltip contentStyle={{ backgroundColor: "hsl(240, 15%, 11%)", border: "1px solid hsl(240, 12%, 22%)", borderRadius: "8px", color: "hsl(220, 20%, 90%)" }} />
            <Bar dataKey="hours" fill="hsl(262, 83%, 62%)" radius={[6, 6, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="glass-card p-6 animate-fade-in" style={{ animationDelay: "200ms" }}>
        <h3 className="font-display font-semibold text-lg text-foreground mb-4">Timesheet</h3>
        <div className="space-y-3">
          {timeEntries.map((entry, i) => (
            <div key={i} className="flex items-center justify-between p-4 rounded-lg bg-muted/20 border border-border">
              <div className="flex items-center gap-3"><Clock className="w-5 h-5 text-neon-cyan" /><span className="text-sm font-medium text-foreground">{entry.date}</span></div>
              <div className="flex items-center gap-6 text-sm"><span className="text-muted-foreground">{entry.start} – {entry.end}</span><span className="font-semibold text-neon-green">{entry.total}</span></div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default WorkHours;
