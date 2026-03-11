import { cn } from "@/lib/utils";

export function StatCard({ title, value, change, changeType = "neutral", icon: Icon, accentColor, delay = 0 }) {
  return (
    <div
      className="glass-card-hover p-5 animate-fade-in"
      style={{ animationDelay: `${delay}ms` }}
    >
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm text-muted-foreground">{title}</p>
          <p className="text-3xl font-display font-bold mt-1 text-foreground">{value}</p>
          {change && (
            <p
              className={cn(
                "text-xs mt-2 font-medium",
                changeType === "positive" && "text-neon-green",
                changeType === "negative" && "text-destructive",
                changeType === "neutral" && "text-muted-foreground"
              )}
            >
              {change}
            </p>
          )}
        </div>
        <div className={cn("w-12 h-12 rounded-xl flex items-center justify-center", accentColor)}>
          <Icon className="w-6 h-6" />
        </div>
      </div>
    </div>
  );
}
