import { CheckSquare, CheckCircle2, Clock, TrendingUp } from "lucide-react";
import { StatCard } from "@/components/StatCard";
import { WeeklyChart } from "@/components/WeeklyChart";
import { RecentActivity } from "@/components/RecentActivity";
import { UpcomingDeadlines } from "@/components/UpcomingDeadlines";

const Dashboard = () => {
  return (
    <div className="space-y-6">
      <div className="animate-fade-in">
        <h1 className="text-3xl font-display font-bold text-foreground">
          Welcome back, <span className="gradient-text">Alex</span>
        </h1>
        <p className="text-muted-foreground mt-1">Here's your internship overview</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="Total Tasks" value={24} change="+3 this week" changeType="neutral" icon={CheckSquare} accentColor="bg-neon-purple/15 text-neon-purple" delay={0} />
        <StatCard title="Completed" value={18} change="+5 from last week" changeType="positive" icon={CheckCircle2} accentColor="bg-neon-green/15 text-neon-green" delay={100} />
        <StatCard title="Pending" value={6} change="2 due today" changeType="negative" icon={Clock} accentColor="bg-neon-orange/15 text-neon-orange" delay={200} />
        <StatCard title="Productivity" value="87%" change="+12% improvement" changeType="positive" icon={TrendingUp} accentColor="bg-neon-cyan/15 text-neon-cyan" delay={300} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <WeeklyChart />
        </div>
        <div>
          <RecentActivity />
        </div>
      </div>

      <UpcomingDeadlines />
    </div>
  );
};

export default Dashboard;
