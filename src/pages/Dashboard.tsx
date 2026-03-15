import { useNavigate } from "react-router-dom";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { dustbins, alerts, getStatus, statusLabel } from "@/data/mockData";
import { Trash2, Thermometer, Droplets, Wind, AlertTriangle, Flame, Activity } from "lucide-react";

const statusColorMap = {
  normal: "bg-status-normal",
  medium: "bg-status-medium",
  high: "bg-status-high",
  collection: "bg-status-collection",
};

const Dashboard = () => {
  const navigate = useNavigate();
  const totalGas = dustbins.reduce((s, b) => s + b.gas_collected_liters, 0);
  const methaneToday = dustbins.reduce((s, b) => s + b.methane_ppm, 0);
  const activeAlerts = alerts.filter((a) => a.severity === "high" || a.severity === "critical").length;

  const stats = [
    { label: "Total Dustbins", value: dustbins.length, icon: Trash2 },
    { label: "Methane Detected", value: `${methaneToday} ppm`, icon: Wind },
    { label: "Gas Collected", value: `${totalGas.toFixed(1)} L`, icon: Flame },
    { label: "Active Alerts", value: activeAlerts, icon: AlertTriangle },
  ];

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-foreground">Dashboard</h1>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((s) => (
          <Card key={s.label}>
            <CardContent className="p-4 flex items-center gap-3">
              <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                <s.icon className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground">{s.label}</p>
                <p className="text-xl font-bold text-foreground">{s.value}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <h2 className="text-lg font-semibold text-foreground">Smart Dustbins</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {dustbins.map((bin) => {
          const status = getStatus(bin);
          return (
            <Card
              key={bin.id}
              className="cursor-pointer hover:shadow-lg transition-shadow"
              onClick={() => navigate(`/dashboard/bin/${bin.id}`)}
            >
              <CardContent className="p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-foreground">Bin #{bin.id}</span>
                  <Badge variant="outline" className="gap-1">
                    <span className={`h-2 w-2 rounded-full ${statusColorMap[status]}`} />
                    {statusLabel[status]}
                  </Badge>
                </div>
                <p className="text-sm text-muted-foreground">{bin.location}</p>
                <div className="grid grid-cols-3 gap-2 text-center">
                  <div className="space-y-1">
                    <Wind className="h-4 w-4 mx-auto text-muted-foreground" />
                    <p className="text-xs text-muted-foreground">CH₄</p>
                    <p className="text-sm font-mono font-semibold text-foreground">{bin.methane_ppm}</p>
                  </div>
                  <div className="space-y-1">
                    <Thermometer className="h-4 w-4 mx-auto text-muted-foreground" />
                    <p className="text-xs text-muted-foreground">Temp</p>
                    <p className="text-sm font-mono font-semibold text-foreground">{bin.temperature}°C</p>
                  </div>
                  <div className="space-y-1">
                    <Droplets className="h-4 w-4 mx-auto text-muted-foreground" />
                    <p className="text-xs text-muted-foreground">RH</p>
                    <p className="text-sm font-mono font-semibold text-foreground">{bin.humidity}%</p>
                  </div>
                </div>
                <div className="flex items-center gap-1 text-xs text-muted-foreground">
                  <Activity className="h-3 w-3" />
                  <span>Pump: {bin.pump_status} · Valve: {bin.valve_status}</span>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
};

export default Dashboard;
