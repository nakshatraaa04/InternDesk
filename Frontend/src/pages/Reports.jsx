import { FileText, Download, Calendar } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState } from "react";

const reportHistory = [
  { id: 1, title: "Week 10 Report", date: "Mar 8, 2026", status: "Submitted" },
  { id: 2, title: "Week 9 Report", date: "Mar 1, 2026", status: "Approved" },
  { id: 3, title: "Week 8 Report", date: "Feb 22, 2026", status: "Approved" },
  { id: 4, title: "Week 7 Report", date: "Feb 15, 2026", status: "Approved" },
];

const Reports = () => {
  const [report, setReport] = useState("");

  return (
    <div className="space-y-6">
      <div className="animate-fade-in">
        <h1 className="text-3xl font-display font-bold text-foreground">Reports</h1>
        <p className="text-muted-foreground mt-1">Submit and review your internship reports</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="glass-card p-6 animate-fade-in" style={{ animationDelay: "100ms" }}>
          <h3 className="font-display font-semibold text-lg text-foreground mb-4">Daily Report</h3>
          <textarea
            value={report}
            onChange={(e) => setReport(e.target.value)}
            rows={8}
            placeholder="What did you accomplish today?"
            className="w-full px-4 py-3 rounded-lg bg-muted/50 border border-border text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary/50 transition-colors resize-none"
          />
          <Button className="mt-4 gradient-primary text-primary-foreground hover:opacity-90 neon-glow">Submit Report</Button>
        </div>

        <div className="glass-card p-6 animate-fade-in" style={{ animationDelay: "200ms" }}>
          <h3 className="font-display font-semibold text-lg text-foreground mb-4">Weekly Summary</h3>
          <div className="space-y-3 text-sm">
            <div className="flex justify-between p-3 rounded-lg bg-muted/30"><span className="text-muted-foreground">Tasks Completed</span><span className="text-foreground font-medium">12</span></div>
            <div className="flex justify-between p-3 rounded-lg bg-muted/30"><span className="text-muted-foreground">Hours Logged</span><span className="text-foreground font-medium">36.5h</span></div>
            <div className="flex justify-between p-3 rounded-lg bg-muted/30"><span className="text-muted-foreground">Reports Submitted</span><span className="text-foreground font-medium">5</span></div>
            <div className="flex justify-between p-3 rounded-lg bg-muted/30"><span className="text-muted-foreground">Productivity Score</span><span className="text-neon-green font-medium">87%</span></div>
          </div>
        </div>
      </div>

      <div className="glass-card p-6 animate-fade-in" style={{ animationDelay: "300ms" }}>
        <h3 className="font-display font-semibold text-lg text-foreground mb-4">Report History</h3>
        <div className="space-y-3">
          {reportHistory.map((r) => (
            <div key={r.id} className="flex items-center justify-between p-4 rounded-lg bg-muted/20 border border-border hover:border-primary/30 transition-colors">
              <div className="flex items-center gap-3">
                <FileText className="w-5 h-5 text-neon-blue" />
                <div>
                  <p className="text-sm font-medium text-foreground">{r.title}</p>
                  <div className="flex items-center gap-1 text-xs text-muted-foreground mt-0.5"><Calendar className="w-3 h-3" /> {r.date}</div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${r.status === "Approved" ? "bg-neon-green/15 text-neon-green" : "bg-neon-orange/15 text-neon-orange"}`}>{r.status}</span>
                <button className="text-muted-foreground hover:text-foreground"><Download className="w-4 h-4" /></button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Reports;
