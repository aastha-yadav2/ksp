import React from "react";
import { Briefcase } from "lucide-react";
import { useCaseIntelligence } from "../contexts/CaseIntelligenceContext";

export const CaseDossiers: React.FC = () => {
  const {
    cases,
    activeCaseId,
    setActiveCaseId
  } = useCaseIntelligence();

  const activeCase = cases.find(c => c.id === activeCaseId) || cases[0] || {
    id: "KSP-2026-089A",
    title: "Operation Sandalwood Syndicate",
    status: "ACTIVE",
    priority: "CRITICAL",
    district: "Bengaluru City & Mysuru",
    summary: "Investigation into an inter-district organized syndicate smuggling premium red sandalwood.",
    dateOpened: "2026-05-12",
    leadInvestigator: "DCP M. N. Shanthakumar, IPS",
    evidenceCount: 18,
    suspectsCount: 4,
    actsSections: "Sec 379 IPC, Sec 80/82 Karnataka Forest Act.",
    victims: [],
    accused: [],
    timeline: [],
    evidence: [],
    aiSummary: "",
    suggestedLeads: []
  };

  return (
    <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 h-full animate-fadeIn" id="case-details-view">
      
      {/* Dossier list selectors (4 cols) */}
      <div className="xl:col-span-4 bg-bento-card border border-bento-border rounded-xl p-5 shadow-2xl">
        <div className="flex items-center justify-between mb-4 pb-2 border-b border-bento-border">
          <div className="flex items-center gap-2">
            <Briefcase className="h-4.5 w-4.5 text-blue-500" />
            <h2 className="text-xs font-bold tracking-wider text-zinc-400 uppercase font-mono">
              Active Cases Repository
            </h2>
          </div>
        </div>

        <div className="space-y-3">
          {cases.map((c) => {
            const isActive = c.id === activeCaseId;
            return (
              <div
                key={c.id}
                onClick={() => setActiveCaseId(c.id)}
                className={`p-4 rounded-xl border transition-all cursor-pointer block ${
                  isActive 
                    ? "bg-gradient-to-r from-blue-950/20 to-bento-card border-blue-500/40 shadow-lg"
                    : "bg-bento-bg/50 border-bento-border hover:border-slate-800"
                }`}
              >
                <div className="flex items-center justify-between font-mono text-[10px]">
                  <span className="text-zinc-500">{c.id}</span>
                  <span className={`text-[8px] font-bold px-1.5 py-0.5 rounded uppercase tracking-wider ${
                    c.priority === "CRITICAL" ? "bg-red-500/15 text-red-400 border border-red-500/30" : "bg-amber-500/10 text-amber-400"
                  }`}>
                    {c.priority}
                  </span>
                </div>
                <h3 className="text-xs font-bold text-zinc-200 mt-2 truncate group-hover:text-blue-400">{c.title}</h3>
                <p className="text-[11px] text-zinc-500 mt-1 line-clamp-2">{c.summary}</p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Comprehensive Case File details panel (8 cols) */}
      <div className="xl:col-span-8 bg-bento-card border border-bento-border rounded-xl p-6 shadow-2xl relative overflow-hidden flex flex-col justify-between">
        <div>
          
          {/* Case header status row */}
          <div className="flex items-center justify-between border-b border-bento-border pb-4 mb-6">
            <div>
              <div className="flex items-center gap-2 font-mono text-[10px] uppercase text-zinc-500">
                <span>Case File ID:</span>
                <span className="font-bold text-zinc-300">{activeCase.id}</span>
                <span>•</span>
                <span>District:</span>
                <span className="font-bold text-zinc-300">{activeCase.district}</span>
              </div>
              <h2 className="text-xl font-bold text-zinc-100 tracking-tight mt-1">{activeCase.title}</h2>
            </div>

            <div className="flex items-center gap-2.5">
              <span className="bg-blue-500/15 text-blue-400 border border-blue-500/20 text-[9px] font-mono font-bold px-2 py-0.5 rounded-lg uppercase tracking-wider">
                {activeCase.status}
              </span>
            </div>
          </div>

          {/* Summary & Acts Sections Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <div>
              <h3 className="text-[10px] font-mono uppercase text-zinc-500 mb-1.5 tracking-wider font-bold">Investigation Executive Summary</h3>
              <p className="text-xs text-zinc-300 leading-relaxed bg-bento-bg/40 border border-bento-border/70 p-3.5 rounded-lg">
                {activeCase.summary}
              </p>
            </div>

            <div>
              <h3 className="text-[10px] font-mono uppercase text-zinc-500 mb-1.5 tracking-wider font-bold">Applicable Acts & IPC Sections</h3>
              <p className="text-xs text-zinc-400 leading-relaxed bg-bento-bg/40 border border-bento-border/70 p-3.5 rounded-lg font-mono">
                {activeCase.actsSections || "Sec 379 IPC (Theft), Sec 80/82 Karnataka Forest Act (Illegal Sandalwood transit), Sec 66D IT Act (Computer-related fraud for invoice manipulation), Sec 3/4 Prevention of Money Laundering Act (PMLA)."}
              </p>
            </div>
          </div>

          {/* Accused & Victims roster block */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <div>
              <h3 className="text-[10px] font-mono uppercase text-zinc-500 mb-2.5 tracking-wider font-bold">Registered Accused (Suspects)</h3>
              <div className="flex flex-wrap gap-2">
                {(activeCase.accused || ["Ramesh Gowda", "Vijay Shetty"]).map((ac, idx) => (
                  <span key={idx} className="bg-red-500/10 text-red-400 border border-red-500/25 px-2.5 py-1 rounded-lg text-xs font-semibold">
                    {ac}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-[10px] font-mono uppercase text-zinc-500 mb-2.5 tracking-wider font-bold">Affected Victims / Lands</h3>
              <div className="flex flex-wrap gap-2">
                {(activeCase.victims || ["State Forest Reserve Lands"]).map((v, idx) => (
                  <span key={idx} className="bg-zinc-800 text-zinc-300 border border-bento-border px-2.5 py-1 rounded-lg text-xs font-semibold">
                    {v}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Evidence Ledger Section */}
          <div className="mb-6">
            <h3 className="text-[10px] font-mono uppercase text-zinc-500 mb-2.5 tracking-wider font-bold">Registered Physical & Electronic Evidence</h3>
            <div className="border border-bento-border rounded-xl overflow-hidden text-xs">
              <table className="w-full text-left bg-bento-bg/30">
                <thead>
                  <tr className="bg-bento-bg border-b border-bento-border text-zinc-400 text-[10px] font-mono">
                    <th className="p-3">EVIDENCE ID</th>
                    <th className="p-3">ASSET NAME / LABEL</th>
                    <th className="p-3">ASSET TYPE</th>
                    <th className="p-3">CUSTODY STATUS</th>
                  </tr>
                </thead>
                <tbody>
                  {(activeCase.evidence || [
                    { id: "EVID-01", name: "KA-09-MC-8821 Mahindra Truck", type: "Vehicle Seizure", status: "PHYSICAL CUSTODY" }
                  ]).map((ev) => (
                    <tr key={ev.id} className="border-b border-bento-border last:border-0 hover:bg-bento-bg/40">
                      <td className="p-3 font-mono text-blue-400">{ev.id}</td>
                      <td className="p-3 text-zinc-200 font-semibold">{ev.name}</td>
                      <td className="p-3 text-zinc-400 font-mono">{ev.type}</td>
                      <td className="p-3">
                        <span className="bg-emerald-500/10 text-emerald-400 text-[9px] font-mono px-2 py-0.5 rounded border border-emerald-500/20">
                          {ev.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Dynamic timeline progression */}
          <div>
            <h3 className="text-[10px] font-mono uppercase text-zinc-500 mb-3 tracking-wider font-bold">Investigation Chronological Timeline</h3>
            <div className="space-y-3 relative before:absolute before:left-[11px] before:top-2 before:bottom-2 before:w-0.5 before:bg-bento-border">
              {(activeCase.timeline || [
                { date: "2026-05-12", title: "Dossier Opened", detail: "Case registered following secret forest surveillance reports.", officer: "DCP Shanthakumar" }
              ]).map((item, index) => (
                <div key={index} className="flex items-start gap-4 pl-1 text-xs">
                  <span className="w-5 h-5 rounded-full bg-blue-600/20 border-2 border-blue-500 flex items-center justify-center shrink-0 mt-0.5 relative z-10">
                    <span className="w-1.5 h-1.5 rounded-full bg-blue-400"></span>
                  </span>
                  <div className="flex-1 min-w-0 bg-bento-bg/30 border border-bento-border/70 p-3 rounded-lg">
                    <div className="flex items-center justify-between font-mono text-[10px] text-zinc-500">
                      <span>{item.date}</span>
                      <span className="text-zinc-400">{item.officer}</span>
                    </div>
                    <div className="font-semibold text-zinc-200 mt-1">{item.title}</div>
                    <p className="text-[11px] text-zinc-400 mt-0.5 leading-relaxed">{item.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

        <div className="border-t border-bento-border mt-6 pt-4 text-center text-[10px] font-mono text-zinc-600 uppercase">
          👮 INTERNAL CRIME CASE DOSSIER • KARNATAKA INTELLIGENCE WING
        </div>
      </div>

    </div>
  );
};
export default CaseDossiers;
