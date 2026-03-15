import { useNavigate } from "react-router-dom";
import { Card, CardContent } from "@/components/ui/card";
import { dustbins, getStatus, statusLabel } from "@/data/mockData";
import { MapPin } from "lucide-react";

const statusColorMap = {
  normal: "text-status-normal",
  medium: "text-status-medium",
  high: "text-status-high",
  collection: "text-status-collection",
};

const bgStatusMap = {
  normal: "bg-status-normal/10",
  medium: "bg-status-medium/10",
  high: "bg-status-high/10",
  collection: "bg-status-collection/10",
};

const MapPage = () => {
  const navigate = useNavigate();

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-foreground">Map View</h1>

      <Card className="overflow-hidden">
        <CardContent className="p-0 relative">
          {/* Placeholder map area */}
          <div className="h-[500px] bg-muted flex items-center justify-center relative">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-muted" />
            <div className="relative z-10 text-center space-y-2">
              <MapPin className="h-12 w-12 text-primary mx-auto" />
              <p className="text-muted-foreground text-sm">
                Interactive map will connect to a mapping API.
              </p>
              <p className="text-muted-foreground text-xs">
                Below are all bin locations with status indicators.
              </p>
            </div>

            {/* Simulated markers */}
            {dustbins.map((bin, i) => {
              const status = getStatus(bin);
              const positions = [
                { top: "15%", left: "30%" },
                { top: "25%", left: "55%" },
                { top: "40%", left: "70%" },
                { top: "55%", left: "20%" },
                { top: "35%", left: "45%" },
                { top: "60%", left: "60%" },
                { top: "70%", left: "35%" },
                { top: "20%", left: "75%" },
              ];
              const pos = positions[i] || { top: "50%", left: "50%" };
              return (
                <button
                  key={bin.id}
                  className={`absolute z-20 flex flex-col items-center group cursor-pointer`}
                  style={pos}
                  onClick={() => navigate(`/dashboard/bin/${bin.id}`)}
                >
                  <div
                    className={`h-8 w-8 rounded-full ${bgStatusMap[status]} border-2 border-current ${statusColorMap[status]} flex items-center justify-center shadow-lg transition-transform group-hover:scale-125`}
                  >
                    <MapPin className="h-4 w-4" />
                  </div>
                  <span className="text-[10px] font-medium mt-1 bg-card px-1.5 py-0.5 rounded shadow text-foreground opacity-0 group-hover:opacity-100 transition-opacity">
                    Bin #{bin.id}
                  </span>
                </button>
              );
            })}
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {dustbins.map((bin) => {
          const status = getStatus(bin);
          return (
            <Card
              key={bin.id}
              className="cursor-pointer hover:shadow-md transition-shadow"
              onClick={() => navigate(`/dashboard/bin/${bin.id}`)}
            >
              <CardContent className="p-3 flex items-center gap-2">
                <MapPin className={`h-4 w-4 ${statusColorMap[status]}`} />
                <div>
                  <p className="text-sm font-semibold text-foreground">Bin #{bin.id}</p>
                  <p className="text-xs text-muted-foreground">{bin.location} · {statusLabel[status]}</p>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
};

export default MapPage;
