import { CheckCircle2, FileText, Clock, TrendingUp, Mail, Building, Calendar, Edit2 } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

const stats = [
  { label: "Tasks Completed", value: 47, icon: CheckCircle2, color: "text-neon-green bg-neon-green/10" },
  { label: "Reports Submitted", value: 12, icon: FileText, color: "text-neon-blue bg-neon-blue/10" },
  { label: "Hours Logged", value: 186, icon: Clock, color: "text-neon-orange bg-neon-orange/10" },
  { label: "Productivity Score", value: "92%", icon: TrendingUp, color: "text-neon-purple bg-neon-purple/10" },
];

const activities = [
  { text: "Completed API Integration task", time: "2h ago", type: "task" },
  { text: "Submitted weekly report #12", time: "4h ago", type: "report" },
  { text: "Task 'UI Redesign' approved by supervisor", time: "1d ago", type: "approval" },
  { text: "Logged 7.5 hours for Monday", time: "1d ago", type: "hours" },
  { text: "Created task 'Database Migration'", time: "2d ago", type: "task" },
];

const Profile = () => {
  return (
    <div className="space-y-6">
      <div className="animate-fade-in">
        <h1 className="text-3xl font-display font-bold text-foreground">My Profile</h1>
        <p className="text-muted-foreground mt-1">View and manage your profile information</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="glass-card p-6 animate-fade-in flex flex-col items-center text-center" style={{ animationDelay: "100ms" }}>
          <Avatar className="w-24 h-24 mb-4 ring-2 ring-primary/30">
            <AvatarImage src="" />
            <AvatarFallback className="text-2xl font-bold gradient-primary text-primary-foreground">N</AvatarFallback>
          </Avatar>
          <h2 className="text-xl font-display font-bold text-foreground">Nakshatra</h2>
          <span className="text-sm text-muted-foreground mt-1">Intern</span>
          <p className="text-sm text-muted-foreground mt-3 px-4">Passionate about building clean, efficient software and learning new technologies every day.</p>

          <div className="w-full mt-6 space-y-3 text-left">
            <div className="flex items-center gap-3 text-sm"><Mail className="w-4 h-4 text-muted-foreground" /><span className="text-foreground">nakshatra@company.com</span></div>
            <div className="flex items-center gap-3 text-sm"><Building className="w-4 h-4 text-muted-foreground" /><span className="text-foreground">TechCorp Inc.</span></div>
            <div className="flex items-center gap-3 text-sm"><Calendar className="w-4 h-4 text-muted-foreground" /><span className="text-foreground">Jan 2026 — Jun 2026</span></div>
          </div>

          <button className="mt-6 w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg gradient-primary text-primary-foreground text-sm font-medium hover:opacity-90 neon-glow transition-opacity">
            <Edit2 className="w-4 h-4" /> Edit Profile
          </button>
        </div>

        <div className="lg:col-span-2 space-y-6">
          <div className="grid grid-cols-2 gap-4">
            {stats.map((stat, i) => (
              <div key={stat.label} className="glass-card p-5 animate-fade-in" style={{ animationDelay: `${(i + 2) * 100}ms` }}>
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${stat.color}`}><stat.icon className="w-5 h-5" /></div>
                  <div><p className="text-2xl font-display font-bold text-foreground">{stat.value}</p><p className="text-xs text-muted-foreground">{stat.label}</p></div>
                </div>
              </div>
            ))}
          </div>

          <div className="glass-card p-6 animate-fade-in" style={{ animationDelay: "600ms" }}>
            <h3 className="font-display font-semibold text-lg text-foreground mb-4">Recent Activity</h3>
            <div className="space-y-4">
              {activities.map((item, i) => (
                <div key={i} className="flex items-start gap-3">
                  <div className="mt-1.5 w-2 h-2 rounded-full bg-primary shrink-0" />
                  <div className="flex-1"><p className="text-sm text-foreground">{item.text}</p><p className="text-xs text-muted-foreground mt-0.5">{item.time}</p></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
