import React, { useState } from "react";
import { 
  Users, UserCheck, Search, Filter, AlertTriangle, 
  MapPin, ShieldAlert, CheckCircle, Clock, Eye
} from "lucide-react";
import { IntelligenceNode, NodeStatus } from "../types";

interface OffendersListProps {
  nodes: IntelligenceNode[];
}

export default function OffendersList({ nodes }: OffendersListProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedStatus, setSelectedStatus] = useState<string>("ALL");
  const [selectedDistrict, setSelectedDistrict] = useState<string>("ALL");

  const suspectNodes = nodes.filter(n => n.type === "suspect");

  const filteredSuspects = suspectNodes.filter(s => {
    const matchesSearch = s.label.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          s.details.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = selectedStatus === "ALL" || s.status === selectedStatus;
    const matchesDistrict = selectedDistrict === "ALL" || s.district === selectedDistrict;
    return matchesSearch && matchesStatus && matchesDistrict;
  });

  const getStatusColor = (status: NodeStatus) => {
    switch (status) {
      case "WANTED": return "bg-red-500/10 text-red-400 border-red-500/30";
      case "SURVEILLANCE": return "bg-amber-500/10 text-amber-400 border-amber-500/30";
      case "UNVERIFIED": return "bg-zinc-500/10 text-zinc-400 border-zinc-500/30";
      default: return "bg-blue-500/10 text-blue-400 border-blue-500/30";
    }
  };

  // Mock offender statistics
  const totalSuspects = suspectNodes.length;
  const wantedCount = suspectNodes.filter(s => s.status === "WANTED").length;
  const activeSurveillance = suspectNodes.filter(s => s.status === "SURVEILLANCE").length;

  return (
    <div className="flex flex-col h-full bg-bento-card border border-bento-border rounded-xl p-6 shadow-2xl relative overflow-hidden" id="offenders-list-container">
      {/* Background soft glow */}
      <div className="absolute top-0 right-0 w-[200px] h-[200px] bg-blue-900/5 rounded-full blur-3xl pointer-events-none"></div>

      {/* Header section */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-bento-border pb-4 mb-6">
        <div>
          <div className="flex items-center gap-2">
            <Users className="h-5 w-5 text-blue-500" />
            <h2 className="text-base font-bold text-zinc-100 uppercase tracking-wider font-mono">
              Offender Intelligence Directory
            </h2>
          </div>
          <p className="text-xs text-zinc-500 mt-1">
            Comprehensive registry of syndicate operatives, facilitators, and monitored field personnel.
          </p>
        </div>

        {/* Stats strip */}
        <div className="flex gap-4 text-xs font-mono">
          <div className="bg-bento-bg border border-bento-border p-2 rounded-lg text-center min-w-[80px]">
            <div className="text-zinc-400 font-bold">{totalSuspects}</div>
            <div className="text-[9px] text-zinc-500 uppercase mt-0.5">REGISTERED</div>
          </div>
          <div className="bg-red-950/15 border border-red-500/20 p-2 rounded-lg text-center min-w-[80px]">
            <div className="text-red-400 font-bold">{wantedCount}</div>
            <div className="text-[9px] text-red-500 uppercase mt-0.5">WANTED</div>
          </div>
          <div className="bg-amber-950/15 border border-amber-500/20 p-2 rounded-lg text-center min-w-[80px]">
            <div className="text-amber-400 font-bold">{activeSurveillance}</div>
            <div className="text-[9px] text-amber-500 uppercase mt-0.5">MONITORED</div>
          </div>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div className="relative md:col-span-1">
          <span className="absolute left-3 top-3 text-zinc-500">
            <Search className="h-4 w-4" />
          </span>
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search name, alias, or dossier details..."
            className="w-full bg-bento-bg border border-bento-border focus:border-blue-500/50 rounded-lg p-2.5 pl-9 text-xs text-zinc-200 outline-none transition-colors"
          />
        </div>

        <div>
          <select
            value={selectedStatus}
            onChange={(e) => setSelectedStatus(e.target.value)}
            className="w-full bg-bento-bg border border-bento-border focus:border-blue-500/50 rounded-lg p-2.5 text-xs text-zinc-300 outline-none transition-colors"
          >
            <option value="ALL">All Statuses</option>
            <option value="WANTED">Wanted (High Risk)</option>
            <option value="SURVEILLANCE">Under Surveillance</option>
            <option value="UNVERIFIED">Unverified Lead</option>
          </select>
        </div>

        <div>
          <select
            value={selectedDistrict}
            onChange={(e) => setSelectedDistrict(e.target.value)}
            className="w-full bg-bento-bg border border-bento-border focus:border-blue-500/50 rounded-lg p-2.5 text-xs text-zinc-300 outline-none transition-colors"
          >
            <option value="ALL">All Districts</option>
            <option value="Bengaluru City">Bengaluru City</option>
            <option value="Mysuru">Mysuru</option>
            <option value="Mangaluru">Mangaluru</option>
            <option value="Belagavi">Belagavi</option>
          </select>
        </div>
      </div>

      {/* Suspect Profiles Grid */}
      {filteredSuspects.length === 0 ? (
        <div className="flex-1 flex flex-col items-center justify-center text-center p-8 border border-dashed border-bento-border rounded-xl bg-bento-bg/30">
          <Users className="h-10 w-10 text-zinc-600 mb-2" />
          <h4 className="text-xs font-bold text-zinc-400 font-mono uppercase">No Suspect Profiles Match Filter</h4>
          <p className="text-[11px] text-zinc-600 mt-1 max-w-sm">Try widening your search terms or adjusting the status/district criteria.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 flex-1 overflow-y-auto pr-1" style={{ maxHeight: "450px" }}>
          {filteredSuspects.map((s) => (
            <div 
              key={s.id} 
              className="bg-bento-bg border border-bento-border hover:border-blue-500/30 rounded-xl p-5 relative overflow-hidden transition-all group flex flex-col justify-between"
            >
              <div>
                {/* ID and Status badge */}
                <div className="flex items-center justify-between mb-3.5">
                  <span className="text-[9px] font-mono text-zinc-500">{s.id}</span>
                  <span className={`text-[9px] px-2 py-0.5 rounded border font-mono font-bold uppercase tracking-wider ${getStatusColor(s.status)}`}>
                    {s.status}
                  </span>
                </div>

                {/* Mugshot avatar / Name info */}
                <div className="flex items-start gap-3.5 mb-4">
                  {/* Avatar */}
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-b from-blue-900/30 to-zinc-950 border border-bento-border/80 flex items-center justify-center text-zinc-400 font-bold font-mono text-sm shadow-inner shrink-0 group-hover:from-blue-900/50 transition-all">
                    {s.label.split(" ").map(w => w[0]).join("")}
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-xs font-bold text-zinc-100 truncate tracking-tight">{s.label}</h3>
                    <div className="flex items-center gap-1 text-[10px] text-zinc-500 font-mono mt-0.5">
                      <MapPin className="h-3 w-3 shrink-0 text-zinc-600" />
                      <span className="truncate">{s.district}</span>
                    </div>
                  </div>
                </div>

                {/* Dossier Text */}
                <p className="text-[11px] text-zinc-400 leading-relaxed line-clamp-3 bg-bento-card/45 border border-bento-border/40 p-2.5 rounded-lg mb-4">
                  {s.details}
                </p>
              </div>

              {/* Action buttons footer */}
              <div className="flex items-center justify-between pt-2 border-t border-bento-border/50 text-[10px] font-mono mt-auto">
                <span className="text-zinc-600 flex items-center gap-1">
                  <Clock className="h-3.5 w-3.5 text-zinc-700" /> Monitored
                </span>
                
                <button 
                  type="button"
                  className="bg-bento-card hover:bg-bento-card/80 border border-bento-border hover:border-slate-700 text-zinc-300 hover:text-white px-2.5 py-1 rounded transition-colors flex items-center gap-1 font-mono"
                  onClick={() => alert(`Showing high definition tactical logs for suspect profile ${s.label}`)}
                >
                  <Eye className="h-3 w-3" /> INSPECT DOSSIER
                </button>
              </div>

            </div>
          ))}
        </div>
      )}

      {/* Security Statement Footer */}
      <div className="border-t border-bento-border mt-6 pt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-[9px] font-mono text-zinc-500">
        <div className="flex items-center gap-1.5 uppercase">
          <ShieldAlert className="h-3.5 w-3.5 text-blue-500" />
          <span>Active Wiretap and Location Handshakes fully audited.</span>
        </div>
        <span>STATE INTELLIGENCE COMMAND UNIT</span>
      </div>

    </div>
  );
}
