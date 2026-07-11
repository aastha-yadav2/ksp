import React from "react";
import { DistrictAnalytic, IntelligenceAlert } from "../types";
import { MapPin, ShieldAlert, TrendingUp, Layers } from "lucide-react";

interface DistrictAnalyticsMapProps {
  analytics: DistrictAnalytic[];
  alerts: IntelligenceAlert[];
  selectedDistrict: string | null;
  onSelectDistrict: (district: string | null) => void;
}

// Coordinate mappings for stylized tactical map representation of Karnataka
const districtsGeo = [
  {
    name: "Belagavi",
    points: "40,40 100,20 120,60 100,100 50,90",
    textX: 80,
    textY: 60,
    color: "fill-emerald-500/10 hover:fill-emerald-500/20 stroke-emerald-500/30"
  },
  {
    name: "Kalaburagi",
    points: "100,20 180,10 200,60 150,90 120,60",
    textX: 150,
    textY: 45,
    color: "fill-amber-500/10 hover:fill-amber-500/20 stroke-amber-500/30"
  },
  {
    name: "Hubballi-Dharwad",
    points: "100,100 120,60 150,90 170,140 110,160 80,130",
    textX: 125,
    textY: 115,
    color: "fill-amber-500/10 hover:fill-amber-500/20 stroke-amber-500/30"
  },
  {
    name: "Mangaluru",
    points: "80,130 110,160 130,220 90,260 60,200",
    textX: 95,
    textY: 205,
    color: "fill-orange-500/10 hover:fill-orange-500/20 stroke-orange-500/30"
  },
  {
    name: "Mysuru",
    points: "130,220 180,210 210,260 160,295 120,280 90,260",
    textX: 145,
    textY: 260,
    color: "fill-red-500/10 hover:fill-red-500/20 stroke-red-500/30"
  },
  {
    name: "Bengaluru City",
    points: "170,140 230,130 250,180 210,220 180,210 130,220",
    textX: 195,
    textY: 175,
    color: "fill-red-500/15 hover:fill-red-500/30 stroke-red-500/40"
  }
];

export default function DistrictAnalyticsMap({
  analytics,
  alerts,
  selectedDistrict,
  onSelectDistrict
}: DistrictAnalyticsMapProps) {
  return (
    <div className="flex flex-col h-full bg-bento-card border border-bento-border rounded-xl p-4 shadow-2xl relative overflow-hidden">
      {/* Header section */}
      <div className="flex items-center justify-between mb-4 pb-2 border-b border-bento-border" id="district-header">
        <div className="flex items-center gap-2">
          <Layers className="h-5 w-5 text-red-500" />
          <h2 className="text-sm font-semibold tracking-wider text-zinc-100 uppercase">
            District Operational Map & Crime Analytics
          </h2>
        </div>
        {selectedDistrict && (
          <button
            onClick={() => onSelectDistrict(null)}
            className="text-xs bg-bento-bg border border-bento-border hover:bg-bento-bg/80 text-zinc-300 px-2.5 py-1 rounded-lg transition-colors"
            id="clear-filter-btn"
          >
            Clear Filter
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 flex-1 min-h-0">
        {/* Interactive SVG Map */}
        <div className="lg:col-span-5 flex flex-col items-center justify-center bg-bento-bg border border-bento-border rounded-lg p-2 relative overflow-hidden group">
          <div className="absolute top-2 left-2 z-10 flex flex-col gap-1 pointer-events-none">
            <span className="text-[10px] text-zinc-500 font-mono">TACTICAL VECTOR DISPLAY</span>
            <span className="text-xs font-semibold text-zinc-300 flex items-center gap-1">
              <MapPin className="h-3 w-3 text-red-500" />
              Karnataka State Grid
            </span>
          </div>

          <div className="absolute bottom-2 right-2 z-10 flex flex-col gap-1 pointer-events-none text-[9px] font-mono bg-bento-card/95 border border-bento-border p-1.5 rounded-lg text-zinc-400">
            <div className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-red-500"></span> CRITICAL RISK</div>
            <div className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-orange-500"></span> HIGH RISK</div>
            <div className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-amber-500"></span> MODERATE</div>
          </div>

          <svg
            viewBox="0 0 300 320"
            className="w-full h-auto max-h-[280px] drop-shadow-[0_0_15px_rgba(0,0,0,0.8)] select-none"
          >
            {/* Draw grid lines for tactical look */}
            <defs>
              <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse">
                <path d="M 20 0 L 0 0 0 20" fill="none" stroke="rgba(63, 63, 70, 0.15)" strokeWidth="0.5" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid)" />

            {/* Stylized polygons */}
            {districtsGeo.map((dg) => {
              const info = analytics.find((a) => a.district === dg.name);
              const isSelected = selectedDistrict === dg.name;
              
              // Color modulation based on selection and risk index
              let colorClass = dg.color;
              if (info) {
                if (info.riskIndex === "HIGH") {
                  colorClass = isSelected
                    ? "fill-red-500/30 stroke-red-500 stroke-[2px] shadow-[0_0_10px_rgba(239,68,68,0.5)]"
                    : "fill-red-500/10 hover:fill-red-500/20 stroke-red-500/40";
                } else if (info.riskIndex === "MEDIUM") {
                  colorClass = isSelected
                    ? "fill-orange-500/30 stroke-orange-500 stroke-[2px]"
                    : "fill-orange-500/10 hover:fill-orange-500/20 stroke-orange-500/40";
                } else {
                  colorClass = isSelected
                    ? "fill-emerald-500/30 stroke-emerald-500 stroke-[2px]"
                    : "fill-emerald-500/10 hover:fill-emerald-500/20 stroke-emerald-500/40";
                }
              }

              return (
                <g key={dg.name} className="cursor-pointer" onClick={() => onSelectDistrict(dg.name)}>
                  <polygon
                    points={dg.points}
                    className={`${colorClass} transition-all duration-300`}
                  />
                  {/* Label background */}
                  <rect
                    x={dg.textX - 25}
                    y={dg.textY - 7}
                    width="50"
                    height="12"
                    rx="2"
                    className="fill-bento-bg/90 stroke-bento-border/50 stroke-[0.5px]"
                  />
                  <text
                    x={dg.textX}
                    y={dg.textY + 2}
                    textAnchor="middle"
                    className={`font-mono text-[8px] tracking-tighter ${
                      isSelected ? "fill-zinc-100 font-bold" : "fill-zinc-400"
                    }`}
                  >
                    {dg.name.split(" ")[0]}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        {/* Analytics Table & Details */}
        <div className="lg:col-span-7 flex flex-col min-h-0">
          <div className="overflow-y-auto flex-1 pr-1" style={{ maxHeight: "280px" }}>
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="border-b border-bento-border text-zinc-500 font-mono uppercase text-[10px]">
                  <th className="py-2 px-2">District</th>
                  <th className="py-2 px-2 text-center">Cases</th>
                  <th className="py-2 px-2 text-center">Alerts</th>
                  <th className="py-2 px-2">Threat Profile</th>
                </tr>
              </thead>
              <tbody>
                {analytics.map((item) => {
                  const isSelected = selectedDistrict === item.district;
                  const isHighRisk = item.riskIndex === "HIGH";
                  const isMedRisk = item.riskIndex === "MEDIUM";

                  return (
                    <tr
                      key={item.district}
                      onClick={() => onSelectDistrict(isSelected ? null : item.district)}
                      className={`border-b border-bento-border/40 cursor-pointer transition-colors ${
                        isSelected ? "bg-bento-bg/90 text-zinc-100" : "hover:bg-bento-bg/40 text-zinc-400"
                      }`}
                    >
                      <td className="py-2.5 px-2 font-medium flex items-center gap-1.5">
                        <span
                          className={`w-1.5 h-1.5 rounded-full ${
                            isHighRisk ? "bg-red-500 animate-pulse" : isMedRisk ? "bg-orange-500" : "bg-emerald-500"
                          }`}
                        ></span>
                        {item.district}
                      </td>
                      <td className="py-2.5 px-2 text-center font-mono">{item.activeCases}</td>
                      <td className="py-2.5 px-2 text-center font-mono">
                        <span className="bg-bento-bg border border-bento-border px-1.5 py-0.5 rounded text-zinc-300">
                          {item.intelligenceAlerts}
                        </span>
                      </td>
                      <td className="py-2.5 px-2 font-mono text-[10px] text-zinc-300">
                        <div className="flex items-center gap-1">
                          <TrendingUp className={`h-3 w-3 ${isHighRisk ? "text-red-400" : isMedRisk ? "text-orange-400" : "text-emerald-400"}`} />
                          {item.dominantCrime}
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* Active filtered intelligence card */}
          {selectedDistrict && (
            <div className="mt-3 p-2.5 bg-bento-bg/80 border border-bento-border rounded-lg flex items-start gap-2 animate-fadeIn">
              <ShieldAlert className="h-4 w-4 text-red-400 shrink-0 mt-0.5" />
              <div className="text-[11px]">
                <div className="font-semibold text-zinc-200 uppercase tracking-wider font-mono">
                  {selectedDistrict} Intelligence Focus
                </div>
                <p className="text-zinc-400 mt-0.5">
                  Showing cases and network assets situated in {selectedDistrict}. 
                  {alerts.filter(a => a.district === selectedDistrict).length} real-time active warnings flagged.
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
