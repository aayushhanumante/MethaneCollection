import { useParams, useNavigate } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { dustbins, methaneChartData, gasCollectionData, getStatus, statusLabel, BinStatus } from "@/data/mockData";
import { ArrowLeft, Thermometer, Droplets, Wind, Activity } from "lucide-react";
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

const statusColorMap: Record<BinStatus, string> = {
  normal: "bg-status-normal",
  medium: "bg-status-medium",
  high: "bg-status-high",
  collection: "bg-status-collection",
};

const BinDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  // ==========================================
  // BACKEND TEAMMATE NOTE: 
  // 1. Fetch the specific bin details using the `id` from params.
  // 2. Fetch the historical `methaneChartData` and `gasCollectionData` for this specific bin.
  // 3. Replace these constants with `useState` and `useEffect` (or React Query hooks).
  // ==========================================
  const bin = dustbins.find((b) => b.id === Number(id));

  if (!bin) {
    return (
      <div className="flex flex-col items-center justify-center h-64 gap-4 animate-in fade-in zoom-in duration-500">
        <p className="text-muted-foreground">Bin not found.</p>
        <Button variant="outline" onClick={() => navigate("/dashboard")}>
          <ArrowLeft className="mr-2 h-4 w-4" /> Back
        </Button>
      </div>
    );
  }

  const status = getStatus(bin);
  const isHighMethane = status === "high";

  return (
    <div className="space-y-6 animate-in fade-in duration-700">
      <div className="flex items-center gap-3 animate-in slide-in-from-left-4 fade-in duration-500">
        <Button variant="ghost" size="icon" onClick={() => navigate("/dashboard")} className="hover:-translate-x-1 transition-transform">
          <ArrowLeft className="h-5 w-5" />
        </Button>
        <h1 className="text-2xl font-bold text-foreground">Bin #{bin.id} — {bin.location}</h1>
        <Badge variant="outline" className={`gap-1 ml-auto ${isHighMethane ? 'border-red-500/50 bg-red-500/10' : ''}`}>
          <span className={`h-2 w-2 rounded-full ${statusColorMap[status]} ${isHighMethane ? 'animate-pulse shadow-[0_0_8px_rgba(239,68,68,0.8)]' : ''}`} />
          <span className={isHighMethane ? 'text-red-500 font-bold' : ''}>{statusLabel[status]}</span>
        </Badge>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: "Methane", value: `${bin.methane_ppm} ppm`, icon: Wind, alert: isHighMethane },
          { label: "Temperature", value: `${bin.temperature}°C`, icon: Thermometer },
          { label: "Humidity", value: `${bin.humidity}%`, icon: Droplets },
          { label: "Gas Collected", value: `${bin.gas_collected_liters} L`, icon: Activity },
        ].map((item, index) => (
          <Card 
            key={item.label}
            className="animate-in slide-in-from-bottom-4 fade-in duration-500 hover:shadow-md transition-shadow"
            style={{ animationDelay: `${index * 100}ms`, animationFillMode: "both" }}
          >
            <CardContent className="p-4 flex items-center gap-3">
              <div className={`h-10 w-10 rounded-lg flex items-center justify-center shrink-0 ${item.alert ? 'bg-red-500/20' : 'bg-primary/10'}`}>
                <item.icon className={`h-5 w-5 ${item.alert ? 'text-red-500 animate-pulse' : 'text-primary'}`} />
              </div>
              <div>
                <p className="text-xs text-muted-foreground">{item.label}</p>
                <p className="text-xl font-bold font-mono text-foreground">{item.value}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Card className="animate-in slide-in-from-bottom-8 fade-in duration-500" style={{ animationDelay: "400ms", animationFillMode: "both" }}>
          <CardContent className="p-4 space-y-2">
            <p className="text-sm text-muted-foreground">Pump Status</p>
            <p className="text-lg font-semibold text-foreground flex items-center gap-2">
              {bin.pump_status}
              {bin.pump_status === "ON" && <span className="h-2 w-2 rounded-full bg-green-500 animate-pulse" />}
            </p>
            <p className="text-sm text-muted-foreground">Valve Status</p>
            <p className="text-lg font-semibold text-foreground">{bin.valve_status}</p>
            <p className="text-sm text-muted-foreground">Last Update</p>
            <p className="text-lg font-semibold text-foreground">
              {new Date(bin.last_update).toLocaleString()}
            </p>
          </CardContent>
        </Card>

        <Card className="animate-in slide-in-from-bottom-8 fade-in duration-500" style={{ animationDelay: "500ms", animationFillMode: "both" }}>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm">Methane Level vs Time</CardTitle>
          </CardHeader>
          <CardContent className="h-56">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={methaneChartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="time" tick={{ fontSize: 11, fill: "hsl(var(--muted-foreground))" }} />
                <YAxis tick={{ fontSize: 11, fill: "hsl(var(--muted-foreground))" }} />
                <Tooltip contentStyle={{ background: "hsl(var(--card))", border: "1px solid hsl(var(--border))", borderRadius: 8 }} />
                <Line type="monotone" dataKey="ppm" stroke="hsl(var(--primary))" strokeWidth={2} dot={false} isAnimationActive={true} animationDuration={1500} />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      <Card className="animate-in slide-in-from-bottom-8 fade-in duration-500" style={{ animationDelay: "600ms", animationFillMode: "both" }}>
        <CardHeader className="pb-2">
          <CardTitle className="text-sm">Gas Collection vs Time</CardTitle>
        </CardHeader>
        <CardContent className="h-56">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={gasCollectionData}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis dataKey="day" tick={{ fontSize: 11, fill: "hsl(var(--muted-foreground))" }} />
              <YAxis tick={{ fontSize: 11, fill: "hsl(var(--muted-foreground))" }} />
              <Tooltip contentStyle={{ background: "hsl(var(--card))", border: "1px solid hsl(var(--border))", borderRadius: 8 }} />
              <Bar dataKey="collected" fill="hsl(var(--status-collection))" radius={[4, 4, 0, 0]} isAnimationActive={true} animationDuration={1500} />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
    </div>
  );
};

export default BinDetails;