import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { alerts } from "@/data/mockData";
import { AlertTriangle, Info, AlertCircle, ShieldAlert } from "lucide-react";

const severityConfig = {
  low: { icon: Info, color: "text-status-normal", bg: "bg-status-normal/10", label: "Low" },
  medium: { icon: AlertTriangle, color: "text-status-medium", bg: "bg-status-medium/10", label: "Medium" },
  high: { icon: AlertCircle, color: "text-status-high", bg: "bg-status-high/10", label: "High" },
  critical: { icon: ShieldAlert, color: "text-destructive", bg: "bg-destructive/10", label: "Critical" },
};

const AlertsPage = () => {
  // ==========================================
  // BACKEND TEAMMATE NOTE: 
  // Fetch the `alerts` array from your database. Sort it by timestamp (newest first).
  // This array will power the UI mapping below automatically.
  // ==========================================

  return (
    <div className="space-y-6 animate-in fade-in duration-700">
      <h1 className="text-2xl font-bold text-foreground">System Alerts</h1>
      <div className="space-y-3">
        {alerts.map((alert, index) => {
          const cfg = severityConfig[alert.severity];
          const Icon = cfg.icon;
          const isCritical = alert.severity === "critical" || alert.severity === "high";

          return (
            <Card 
              key={alert.id}
              className="animate-in slide-in-from-right-8 fade-in duration-500 hover:-translate-y-0.5 hover:shadow-md transition-all border-border/50"
              style={{ animationDelay: `${index * 100}ms`, animationFillMode: "both" }}
            >
              <CardContent className="p-4 flex items-start gap-4">
                <div className={`h-10 w-10 rounded-lg ${cfg.bg} flex items-center justify-center shrink-0 ${isCritical ? 'animate-pulse' : ''}`}>
                  <Icon className={`h-5 w-5 ${cfg.color}`} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <p className="font-semibold text-foreground">{alert.message}</p>
                    <Badge variant="outline" className={`text-xs ${isCritical ? 'border-red-500/50 text-red-500' : ''}`}>
                      {cfg.label}
                    </Badge>
                  </div>
                  <p className="text-sm text-muted-foreground mt-1">
                    Bin #{alert.bin_id} · {new Date(alert.timestamp).toLocaleString()}
                  </p>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
};

export default AlertsPage;