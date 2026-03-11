import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const data = [
  { day: "Mon", tasks: 3, hours: 6 },
  { day: "Tue", tasks: 5, hours: 7.5 },
  { day: "Wed", tasks: 2, hours: 5 },
  { day: "Thu", tasks: 4, hours: 8 },
  { day: "Fri", tasks: 6, hours: 7 },
  { day: "Sat", tasks: 1, hours: 3 },
  { day: "Sun", tasks: 0, hours: 0 },
];

export function WeeklyChart() {
  return (
    <div className="glass-card p-6 animate-fade-in" style={{ animationDelay: "400ms" }}>
      <h3 className="font-display font-semibold text-lg text-foreground mb-4">Weekly Progress</h3>
      <ResponsiveContainer width="100%" height={280}>
        <AreaChart data={data}>
          <defs>
            <linearGradient id="taskGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="hsl(262, 83%, 62%)" stopOpacity={0.3} />
              <stop offset="95%" stopColor="hsl(262, 83%, 62%)" stopOpacity={0} />
            </linearGradient>
            <linearGradient id="hourGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="hsl(217, 91%, 60%)" stopOpacity={0.3} />
              <stop offset="95%" stopColor="hsl(217, 91%, 60%)" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="hsl(240, 12%, 18%)" />
          <XAxis dataKey="day" stroke="hsl(220, 10%, 55%)" fontSize={12} />
          <YAxis stroke="hsl(220, 10%, 55%)" fontSize={12} />
          <Tooltip
            contentStyle={{
              backgroundColor: "hsl(240, 15%, 11%)",
              border: "1px solid hsl(240, 12%, 22%)",
              borderRadius: "8px",
              color: "hsl(220, 20%, 90%)",
            }}
          />
          <Area type="monotone" dataKey="tasks" stroke="hsl(262, 83%, 62%)" strokeWidth={2} fill="url(#taskGradient)" name="Tasks" />
          <Area type="monotone" dataKey="hours" stroke="hsl(217, 91%, 60%)" strokeWidth={2} fill="url(#hourGradient)" name="Hours" />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
