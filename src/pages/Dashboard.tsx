import { useNavigate } from "react-router-dom";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { dustbins, alerts, getStatus, statusLabel, BinStatus } from "@/data/mockData";
import { Trash2, Thermometer, Droplets, Wind, AlertTriangle, Flame, Activity } from "lucide-react";

const statusColorMap: Record<BinStatus, string> = {
  normal: "bg-status-normal",
  medium: "bg-status-medium",
  high: "bg-status-high",
  collection: "bg-status-collection",
};

const Dashboard = () => {
  const navigate = useNavigate();
  
  // ==========================================
  // BACKEND TEAMMATE NOTE: 
  // When the API is ready, replace these synchronous calculations with React state (`useState`).
  // Fetch the real data inside a `useEffect` hook or use `@tanstack/react-query` to pull from your endpoints.
  // ==========================================
  const totalGas = dustbins.reduce((s, b) => s + b.gas_collected_liters, 0);
  const methaneToday = dustbins.reduce((s, b) => s + b.methane_ppm, 0);
  const activeAlerts = alerts.filter((a) => a.severity === "high" || a.severity === "critical").length;

  const stats = [
    { label: "Total Dustbins", value: dustbins.length, icon: Trash2 },
    { label: "Methane Detected", value: `${methaneToday} ppm`, icon: Wind },
    { label: "Gas Collected", value: `${totalGas.toFixed(1)} L`, icon: Flame },
    { label: "Active Alerts", value: activeAlerts, icon: AlertTriangle, isAlert: activeAlerts > 0 },
  ];

  return (
    <div className="space-y-6 animate-in fade-in duration-700">
      <h1 className="text-2xl font-bold text-foreground">Dashboard</h1>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((s, index) => (
          <Card 
            key={s.label}
            className="animate-in slide-in-from-bottom-4 fade-in duration-500 hover:shadow-md transition-all"
            style={{ animationDelay: `${index * 100}ms`, animationFillMode: "both" }}
          >
            <CardContent className="p-4 flex items-center gap-3">
              <div className={`h-10 w-10 rounded-lg flex items-center justify-center shrink-0 ${s.isAlert ? 'bg-red-500/20' : 'bg-primary/10'}`}>
                <s.icon className={`h-5 w-5 ${s.isAlert ? 'text-red-500 animate-pulse' : 'text-primary'}`} />
              </div>
              <div>
                <p className="text-xs text-muted-foreground">{s.label}</p>
                <p className="text-xl font-bold text-foreground">{s.value}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <h2 className="text-lg font-semibold text-foreground mt-8">Smart Dustbins</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {dustbins.map((bin, index) => {
          const status = getStatus(bin);
          const isHighMethane = status === "high";

          return (
            <Card
              key={bin.id}
              className="cursor-pointer hover:-translate-y-1 hover:shadow-xl transition-all duration-300 animate-in zoom-in-95 fade-in duration-500 border-border/50"
              style={{ animationDelay: `${(index + 4) * 100}ms`, animationFillMode: "both" }}
              onClick={() => navigate(`/dashboard/bin/${bin.id}`)}
            >
              <CardContent className="p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-foreground">Bin #{bin.id}</span>
                  <Badge variant="outline" className={`gap-1 ${isHighMethane ? 'border-red-500/50 bg-red-500/10' : ''}`}>
                    <span className={`h-2 w-2 rounded-full ${statusColorMap[status]} ${isHighMethane ? 'animate-pulse shadow-[0_0_8px_rgba(239,68,68,0.8)]' : ''}`} />
                    <span className={isHighMethane ? 'text-red-500 font-bold' : ''}>{statusLabel[status]}</span>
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