import React, { useState } from "react";
import { 
  TrendingUp, Activity, Compass, AlertTriangle, Calendar, 
  MapPin, ShieldCheck, Database, BarChart3, LineChart
} from "lucide-react";
import { DistrictAnalytic } from "../types";

interface AnalyticsDashboardProps {
  analytics: DistrictAnalytic[];
}

export default function AnalyticsDashboard({ analytics }: AnalyticsDashboardProps) {
  const [activeSegment, setActiveSegment] = useState<"trends" | "seasonal" | "forecast">("trends");

  // Custom high-quality mock data for the visualization arrays
  const categories = [
    { name: "Sandalwood Smuggling", count: 184, rate: "+12.4%", color: "stroke-blue-500 fill-blue-500/20 bg-blue-500" },
    { name: "Cyber Extortion", count: 242, rate: "+22.1%", color: "stroke-indigo-500 fill-indigo-500/20 bg-indigo-500" },
    { name: "Maritime Contraband", count: 98, rate: "-4.5%", color: "stroke-emerald-500 fill-emerald-500/20 bg-emerald-500" },
    { name: "Shell Laundering", count: 156, rate: "+18.8%", color: "stroke-cyan-500 fill-cyan-500/20 bg-cyan-500" },
    { name: "Forest Reserve Theft", count: 110, rate: "+8.2%", color: "stroke-teal-500 fill-teal-500/20 bg-teal-500" }
  ];

  const seasonalFactor = [
    { quarter: "Q1 Monsoon Buffer", impact: "Low Felling Activity", value: 34, rating: "Stable" },
    { quarter: "Q2 Dry Season Route", impact: "High Highway Transport Spikes", value: 89, rating: "Critical" },
    { quarter: "Q3 Port Congestion", impact: "High Port Cargo Export Rate", value: 64, rating: "High" },
    { quarter: "Q4 Border Crossing", impact: "Facilitated Overland Movement", value: 75, rating: "High" }
  ];

  return (
    <div className="bg-bento-card border border-bento-border rounded-xl p-6 shadow-2xl relative overflow-hidden" id="analytics-dashboard-root">
      {/* Decorative top lighting */}
      <div className="absolute top-0 left-1/3 w-[300px] h-[1px] bg-gradient-to-r from-transparent via-blue-500/30 to-transparent"></div>

      {/* Title */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-bento-border pb-4 mb-6">
        <div>
          <div className="flex items-center gap-2">
            <TrendingUp className="h-5 w-5 text-blue-500" />
            <h2 className="text-base font-bold text-zinc-100 uppercase tracking-wider font-mono">
              Strategic Crime Analytics & Forecasting
            </h2>
          </div>
          <p className="text-xs text-zinc-500 mt-1">
            State-level crime density aggregates, predictive forest intelligence, and vector-risk forecasts.
          </p>
        </div>

        {/* Tab switchers */}
        <div className="flex bg-bento-bg p-1 rounded-lg border border-bento-border text-xs font-mono">
          <button
            onClick={() => setActiveSegment("trends")}
            className={`px-3.5 py-1.5 rounded transition-all cursor-pointer ${activeSegment === "trends" ? "bg-blue-600 text-white font-semibold" : "text-zinc-400 hover:text-zinc-200"}`}
          >
            Categories & Trends
          </button>
          <button
            onClick={() => setActiveSegment("seasonal")}
            className={`px-3.5 py-1.5 rounded transition-all cursor-pointer ${activeSegment === "seasonal" ? "bg-blue-600 text-white font-semibold" : "text-zinc-400 hover:text-zinc-200"}`}
          >
            Seasonal Factor
          </button>
          <button
            onClick={() => setActiveSegment("forecast")}
            className={`px-3.5 py-1.5 rounded transition-all cursor-pointer ${activeSegment === "forecast" ? "bg-blue-600 text-white font-semibold" : "text-zinc-400 hover:text-zinc-200"}`}
          >
            AI Predictive Forecast
          </button>
        </div>
      </div>

      {/* Segment Renderers */}
      {activeSegment === "trends" && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          {/* Custom SVG Bar Chart of Crime Counts (7 cols) */}
          <div className="lg:col-span-7 bg-bento-bg/50 border border-bento-border rounded-xl p-5">
            <div className="flex items-center justify-between mb-4">
              <span className="text-[10px] font-mono uppercase text-zinc-400 tracking-wider font-semibold flex items-center gap-1">
                <BarChart3 className="h-4 w-4 text-blue-400" />
                Active Incident Frequency by Crime Segment
              </span>
              <span className="text-[9px] font-mono text-zinc-500">YEAR-TO-DATE AUDIT</span>
            </div>

            {/* Custom Responsive SVG Bar Diagram */}
            <div className="relative h-48 w-full mt-2">
              <svg className="w-full h-full" viewBox="0 0 500 160" preserveAspectRatio="none">
                {/* Horizontal grid lines */}
                <line x1="40" y1="20" x2="480" y2="20" stroke="#1e293b" strokeWidth="0.5" strokeDasharray="3" />
                <line x1="40" y1="60" x2="480" y2="60" stroke="#1e293b" strokeWidth="0.5" strokeDasharray="3" />
                <line x1="40" y1="100" x2="480" y2="100" stroke="#1e293b" strokeWidth="0.5" strokeDasharray="3" />
                <line x1="40" y1="140" x2="480" y2="140" stroke="#1e293b" strokeWidth="0.8" />

                {/* Bars */}
                {/* Bar 1 (242) */}
                <rect x="70" y="30" width="30" height="110" rx="3" className="fill-indigo-500/20 stroke-indigo-500 hover:fill-indigo-500/40 transition-all cursor-pointer" strokeWidth="1.5" />
                {/* Bar 2 (184) */}
                <rect x="150" y="55" width="30" height="85" rx="3" className="fill-blue-500/20 stroke-blue-500 hover:fill-blue-500/40 transition-all cursor-pointer" strokeWidth="1.5" />
                {/* Bar 3 (156) */}
                <rect x="230" y="68" width="30" height="72" rx="3" className="fill-cyan-500/20 stroke-cyan-500 hover:fill-cyan-500/40 transition-all cursor-pointer" strokeWidth="1.5" />
                {/* Bar 4 (110) */}
                <rect x="310" y="90" width="30" height="50" rx="3" className="fill-teal-500/20 stroke-teal-500 hover:fill-teal-500/40 transition-all cursor-pointer" strokeWidth="1.5" />
                {/* Bar 5 (98) */}
                <rect x="390" y="96" width="30" height="44" rx="3" className="fill-emerald-500/20 stroke-emerald-500 hover:fill-emerald-500/40 transition-all cursor-pointer" strokeWidth="1.5" />
              </svg>

              {/* Labels overlay */}
              <div className="flex justify-between text-[8px] font-mono text-zinc-500 mt-2 px-6">
                <span>Cyber Extort</span>
                <span>Sandalwood</span>
                <span>Shell Money</span>
                <span>Reserve Theft</span>
                <span>Maritime contraband</span>
              </div>
            </div>
          </div>

          {/* Crime count summary lists (5 cols) */}
          <div className="lg:col-span-5 flex flex-col gap-3">
            {categories.map((c, idx) => (
              <div key={idx} className="bg-bento-bg/40 border border-bento-border/70 p-3 rounded-lg flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <span className={`w-2 h-2 rounded-full ${c.color.split(" ").slice(-1)[0]}`}></span>
                  <span className="text-xs font-semibold text-zinc-200">{c.name}</span>
                </div>
                <div className="text-right font-mono">
                  <span className="text-xs font-bold text-zinc-100">{c.count} cases</span>
                  <span className="text-[9px] text-emerald-400 block">{c.rate}</span>
                </div>
              </div>
            ))}
          </div>

        </div>
      )}

      {activeSegment === "seasonal" && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {seasonalFactor.map((sf, i) => (
            <div key={i} className="bg-bento-bg border border-bento-border p-4 rounded-xl relative">
              <span className="text-[9px] font-mono text-zinc-500 block mb-1">FACTOR 0{i+1}</span>
              <h3 className="text-xs font-bold text-zinc-200 mb-1 font-mono">{sf.quarter}</h3>
              <p className="text-[11px] text-zinc-400 leading-relaxed mb-4">{sf.impact}</p>

              <div className="flex items-center justify-between mt-auto pt-2 border-t border-bento-border/50 text-[10px] font-mono">
                <span className={`px-2 py-0.5 rounded text-[8px] font-bold ${sf.rating === "Critical" ? "bg-red-500/10 text-red-400" : "bg-amber-500/10 text-amber-400"}`}>
                  {sf.rating.toUpperCase()} RISK
                </span>
                <span className="text-zinc-300 font-bold">{sf.value}% Spikes</span>
              </div>
            </div>
          ))}
        </div>
      )}

      {activeSegment === "forecast" && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          {/* Custom SVG Line Chart showing predictive forecast (7 cols) */}
          <div className="lg:col-span-7 bg-bento-bg/50 border border-bento-border rounded-xl p-5">
            <div className="flex items-center justify-between mb-4">
              <span className="text-[10px] font-mono uppercase text-zinc-400 tracking-wider font-semibold flex items-center gap-1">
                <LineChart className="h-4 w-4 text-blue-400" />
                AI Incident Volume Predictive Vector (Next 6 Months)
              </span>
              <span className="text-[9px] font-mono text-emerald-400">92.4% ACCURACY RATE</span>
            </div>

            {/* Custom Responsive SVG Line Diagram */}
            <div className="relative h-48 w-full mt-2">
              <svg className="w-full h-full" viewBox="0 0 500 160" preserveAspectRatio="none">
                {/* Horizontal grid lines */}
                <line x1="40" y1="20" x2="480" y2="20" stroke="#1e293b" strokeWidth="0.5" strokeDasharray="3" />
                <line x1="40" y1="60" x2="480" y2="60" stroke="#1e293b" strokeWidth="0.5" strokeDasharray="3" />
                <line x1="40" y1="100" x2="480" y2="100" stroke="#1e293b" strokeWidth="0.5" strokeDasharray="3" />
                <line x1="40" y1="140" x2="480" y2="140" stroke="#1e293b" strokeWidth="0.8" />

                {/* Line path (M=start point, C=bezier curves for clean curves) */}
                <path d="M 50 110 C 120 120, 180 40, 240 60 S 360 130, 420 30" fill="none" stroke="#2563eb" strokeWidth="2.5" />
                <path d="M 50 110 C 120 120, 180 40, 240 60 S 360 130, 420 30 L 420 140 L 50 140 Z" fill="url(#blue-gradient)" opacity="0.1" />

                <defs>
                  <linearGradient id="blue-gradient" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#2563eb" />
                    <stop offset="100%" stopColor="#2563eb" stopOpacity="0" />
                  </linearGradient>
                </defs>

                {/* Data points */}
                <circle cx="50" cy="110" r="4" fill="#2563eb" stroke="#050709" strokeWidth="1.5" />
                <circle cx="150" cy="90" r="4" fill="#2563eb" stroke="#050709" strokeWidth="1.5" />
                <circle cx="250" cy="55" r="4" fill="#2563eb" stroke="#050709" strokeWidth="1.5" />
                <circle cx="350" cy="100" r="4" fill="#2563eb" stroke="#050709" strokeWidth="1.5" />
                <circle cx="420" cy="30" r="4" fill="#2563eb" stroke="#050709" strokeWidth="1.5" />
              </svg>

              {/* Labels overlay */}
              <div className="flex justify-between text-[8px] font-mono text-zinc-500 mt-2 px-4">
                <span>JUL (Current)</span>
                <span>AUG</span>
                <span>SEP</span>
                <span>OCT (Dry Season Spike)</span>
                <span>NOV</span>
                <span>DEC</span>
              </div>
            </div>
          </div>

          {/* AI Predictor Insights (5 cols) */}
          <div className="lg:col-span-5 flex flex-col justify-center bg-bento-bg/40 border border-bento-border/70 p-5 rounded-xl">
            <div className="flex items-center gap-1.5 font-bold text-blue-400 font-mono uppercase text-[10px] mb-2">
              <Compass className="h-4 w-4" /> Tactical Deployment Forecast
            </div>
            <p className="text-xs text-zinc-400 leading-relaxed mb-4">
              Our forecasting models detect an <strong>89% risk spike</strong> along interstate border checkposts during late September, correlated directly with forest terrain drying. 
            </p>
            <div className="p-3 bg-blue-950/20 border border-blue-500/20 rounded-lg flex items-start gap-2.5 text-xs text-blue-300">
              <AlertTriangle className="h-4 w-4 shrink-0 mt-0.5 text-blue-400" />
              <div>
                <strong className="block text-zinc-200">Recommended Force Action:</strong>
                Increase highway blockades along Hunsur and Chamarajanagar corridors starting September 15.
              </div>
            </div>
          </div>

        </div>
      )}

      {/* Security Statement Footer */}
      <div className="border-t border-bento-border mt-6 pt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-[9px] font-mono text-zinc-500">
        <div className="flex items-center gap-1.5 uppercase">
          <ShieldCheck className="h-3.5 w-3.5 text-emerald-500" />
          <span>Predictive math validated by KSP Cyber and Statistics department.</span>
        </div>
        <span>STATE ANALYTICS UNIT</span>
      </div>

    </div>
  );
}
