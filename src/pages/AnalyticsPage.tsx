import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { methaneChartData, gasCollectionData, dailyMethaneData, efficiencyData } from "@/data/mockData";
import { LineChart, Line, BarChart, Bar, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

const chartTooltipStyle = {
  background: "hsl(var(--card))",
  border: "1px solid hsl(var(--border))",
  borderRadius: 8,
};

const AnalyticsPage = () => {
  // ==========================================
  // BACKEND TEAMMATE NOTE: 
  // Fetch aggregated macro-data for these 4 distinct chart arrays.
  // Group the data appropriately by time/day/month depending on the chart's needs.
  // ==========================================

  return (
    <div className="space-y-6 animate-in fade-in duration-700">
      <h1 className="text-2xl font-bold text-foreground">Analytics Overview</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Methane Area Chart */}
        <Card className="animate-in zoom-in-95 fade-in duration-700 hover:shadow-lg transition-shadow" style={{ animationDelay: "100ms", animationFillMode: "both" }}>
          <CardHeader className="pb-2"><CardTitle className="text-sm">Methane Production Trends</CardTitle></CardHeader>
          <CardContent className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={methaneChartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="time" tick={{ fontSize: 11, fill: "hsl(var(--muted-foreground))" }} />
                <YAxis tick={{ fontSize: 11, fill: "hsl(var(--muted-foreground))" }} />
                <Tooltip contentStyle={chartTooltipStyle} />
                <Area type="monotone" dataKey="ppm" stroke="hsl(var(--status-medium))" fill="hsl(var(--status-medium))" fillOpacity={0.15} strokeWidth={2} isAnimationActive={true} animationDuration={1500} />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Gas Bar Chart */}
        <Card className="animate-in zoom-in-95 fade-in duration-700 hover:shadow-lg transition-shadow" style={{ animationDelay: "200ms", animationFillMode: "both" }}>
          <CardHeader className="pb-2"><CardTitle className="text-sm">Gas Collection Trends</CardTitle></CardHeader>
          <CardContent className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={gasCollectionData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="day" tick={{ fontSize: 11, fill: "hsl(var(--muted-foreground))" }} />
                <YAxis tick={{ fontSize: 11, fill: "hsl(var(--muted-foreground))" }} />
                <Tooltip contentStyle={chartTooltipStyle} />
                <Bar dataKey="collected" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} isAnimationActive={true} animationDuration={1500} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Daily Methane Line Chart */}
        <Card className="animate-in zoom-in-95 fade-in duration-700 hover:shadow-lg transition-shadow" style={{ animationDelay: "300ms", animationFillMode: "both" }}>
          <CardHeader className="pb-2"><CardTitle className="text-sm">Daily Methane Detected</CardTitle></CardHeader>
          <CardContent className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={dailyMethaneData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="date" tick={{ fontSize: 11, fill: "hsl(var(--muted-foreground))" }} />
                <YAxis tick={{ fontSize: 11, fill: "hsl(var(--muted-foreground))" }} />
                <Tooltip contentStyle={chartTooltipStyle} />
                <Line type="monotone" dataKey="detected" stroke="hsl(var(--status-high))" strokeWidth={2} dot={{ fill: "hsl(var(--status-high))", r: 3 }} isAnimationActive={true} animationDuration={1500} />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Efficiency Area Chart */}
        <Card className="animate-in zoom-in-95 fade-in duration-700 hover:shadow-lg transition-shadow" style={{ animationDelay: "400ms", animationFillMode: "both" }}>
          <CardHeader className="pb-2"><CardTitle className="text-sm">Collection Efficiency</CardTitle></CardHeader>
          <CardContent className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={efficiencyData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="month" tick={{ fontSize: 11, fill: "hsl(var(--muted-foreground))" }} />
                <YAxis tick={{ fontSize: 11, fill: "hsl(var(--muted-foreground))" }} unit="%" />
                <Tooltip contentStyle={chartTooltipStyle} />
                <Area type="monotone" dataKey="efficiency" stroke="hsl(var(--primary))" fill="hsl(var(--primary))" fillOpacity={0.15} strokeWidth={2} isAnimationActive={true} animationDuration={1500} />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default AnalyticsPage;