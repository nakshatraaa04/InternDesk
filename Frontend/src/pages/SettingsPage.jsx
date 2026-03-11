import { User, Bell, Shield, Palette } from "lucide-react";
import { cn } from "@/lib/utils";
import { useState } from "react";

const SettingsPage = () => {
  const [activeTab, setActiveTab] = useState("profile");

  const tabs = [
    { key: "profile", label: "Profile", icon: User },
    { key: "notifications", label: "Notifications", icon: Bell },
    { key: "security", label: "Security", icon: Shield },
    { key: "appearance", label: "Appearance", icon: Palette },
  ];

  return (
    <div className="space-y-6">
      <div className="animate-fade-in">
        <h1 className="text-3xl font-display font-bold text-foreground">Settings</h1>
        <p className="text-muted-foreground mt-1">Manage your account preferences</p>
      </div>

      <div className="flex gap-6 animate-fade-in" style={{ animationDelay: "100ms" }}>
        <div className="w-48 shrink-0 space-y-1">
          {tabs.map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={cn(
                "w-full flex items-center gap-2 px-3 py-2.5 rounded-lg text-sm font-medium transition-all",
                activeTab === tab.key ? "bg-primary/15 text-primary" : "text-muted-foreground hover:text-foreground hover:bg-muted/50"
              )}
            >
              <tab.icon className="w-4 h-4" />
              {tab.label}
            </button>
          ))}
        </div>

        <div className="flex-1 glass-card p-6">
          {activeTab === "profile" && (
            <div className="space-y-4">
              <h3 className="font-display font-semibold text-foreground">Profile Settings</h3>
              <div className="space-y-4 max-w-md">
                <div><label className="text-sm text-muted-foreground mb-1 block">Full Name</label><input defaultValue="Alex Intern" className="w-full h-10 px-3 rounded-lg bg-muted/50 border border-border text-sm text-foreground focus:outline-none focus:border-primary/50" /></div>
                <div><label className="text-sm text-muted-foreground mb-1 block">Email</label><input defaultValue="alex@company.com" className="w-full h-10 px-3 rounded-lg bg-muted/50 border border-border text-sm text-foreground focus:outline-none focus:border-primary/50" /></div>
                <div><label className="text-sm text-muted-foreground mb-1 block">Role</label><input defaultValue="Intern" disabled className="w-full h-10 px-3 rounded-lg bg-muted/30 border border-border text-sm text-muted-foreground" /></div>
                <button className="px-6 py-2.5 rounded-lg gradient-primary text-primary-foreground text-sm font-medium hover:opacity-90 neon-glow transition-opacity">Save Changes</button>
              </div>
            </div>
          )}
          {activeTab === "notifications" && (
            <div className="space-y-4">
              <h3 className="font-display font-semibold text-foreground">Notification Preferences</h3>
              {["Task updates", "Report feedback", "Deadline reminders", "System announcements"].map((item) => (
                <div key={item} className="flex items-center justify-between py-3 border-b border-border last:border-0">
                  <span className="text-sm text-foreground">{item}</span>
                  <div className="w-10 h-6 rounded-full bg-primary/50 relative cursor-pointer"><div className="absolute right-0.5 top-0.5 w-5 h-5 rounded-full bg-primary" /></div>
                </div>
              ))}
            </div>
          )}
          {activeTab === "security" && (
            <div className="space-y-4">
              <h3 className="font-display font-semibold text-foreground">Security</h3>
              <p className="text-sm text-muted-foreground">Manage your password and security settings.</p>
              <button className="px-6 py-2.5 rounded-lg bg-muted text-foreground text-sm font-medium hover:bg-muted/80 transition-colors">Change Password</button>
            </div>
          )}
          {activeTab === "appearance" && (
            <div className="space-y-4">
              <h3 className="font-display font-semibold text-foreground">Appearance</h3>
              <p className="text-sm text-muted-foreground">Theme is set to dark futuristic mode.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default SettingsPage;
