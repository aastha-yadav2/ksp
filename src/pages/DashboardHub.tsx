import React from "react";
import { FileText, Radio, AlertTriangle, Star, Sparkles } from "lucide-react";
import { useCaseIntelligence } from "../contexts/CaseIntelligenceContext";
import DistrictAnalyticsMap from "../components/DistrictAnalyticsMap";
import RelationshipGraph from "../components/RelationshipGraph";
import CaseNotes from "../components/CaseNotes";
import AICopilot from "../components/AICopilot";

export const DashboardHub: React.FC = () => {
  const {
    cases,
    activeCaseId,
    setActiveCaseId,
    districtAnalytics,
    alerts,
    selectedDistrict,
    setSelectedDistrict,
    nodes,
    links,
    inferredLinks,
    addNode,
    addLink,
    triggerAIDiscovery,
    aiDiscoveryLoading,
    notes,
    addNote,
    chatHistory,
    sendChatMessage,
    chatLoading,
    aiAssessment,
    setActiveTab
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
    <main className="grid grid-cols-1 xl:grid-cols-12 gap-4 min-h-0 animate-fadeIn">
      
      {/* LEFT COLUMN: Dossier Selectors and warnings feed (4 cols) */}
      <div className="xl:col-span-4 flex flex-col gap-4">
        
        {/* Case Dossier Selector */}
        <div className="bg-bento-card border border-bento-border rounded-xl p-4 shadow-2xl relative overflow-hidden">
          <div className="flex items-center justify-between mb-3 pb-2 border-b border-bento-border">
            <div className="flex items-center gap-2">
              <FileText className="h-4 w-4 text-blue-500" />
              <h2 className="text-xs font-bold tracking-wider text-zinc-400 uppercase font-mono">
                Active Intelligence Dossiers
              </h2>
            </div>
            <span className="bg-bento-bg px-2 py-0.5 rounded font-mono text-[9px] text-zinc-500 border border-bento-border">
              {cases.length} REGISTERED
            </span>
          </div>

          <div className="space-y-2.5">
            {cases.map((c) => {
              const isActive = c.id === activeCaseId;
              return (
                <div
                  key={c.id}
                  onClick={() => setActiveCaseId(c.id)}
                  className={`p-3 rounded-lg border transition-all cursor-pointer ${
                    isActive 
                      ? "bg-gradient-to-r from-blue-950/25 to-bento-card border-blue-500/40 shadow-md"
                      : "bg-bento-bg/50 border-bento-border hover:border-slate-800"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[10px] text-zinc-500">{c.id}</span>
                    <span className={`text-[9px] px-1.5 py-0.5 rounded font-mono font-bold ${
                      c.priority === "CRITICAL"
                        ? "bg-red-500/15 text-red-400 border border-red-500/30"
                        : "bg-amber-500/10 text-amber-400"
                    }`}>
                      {c.priority}
                    </span>
                  </div>

                  <h3 className="text-xs font-bold text-zinc-200 tracking-tight mt-1 group-hover:text-blue-400">
                    {c.title}
                  </h3>
                  <p className="text-[11px] text-zinc-500 mt-1 line-clamp-2 leading-relaxed">
                    {c.summary}
                  </p>

                  <div className="flex items-center gap-3 mt-2.5 pt-2 border-t border-bento-border/50 text-[10px] text-zinc-400 font-mono">
                    <span>Officer: <strong className="text-zinc-300">{c.leadInvestigator.split(",")[0]}</strong></span>
                    <span>•</span>
                    <span>Suspects: <strong className="text-zinc-300">{c.suspectsCount}</strong></span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* SVG Map */}
        <DistrictAnalyticsMap
          analytics={districtAnalytics}
          alerts={alerts}
          selectedDistrict={selectedDistrict}
          onSelectDistrict={setSelectedDistrict}
        />

        {/* Real-time warnings */}
        <div className="bg-bento-card border border-bento-border rounded-xl p-4 shadow-2xl relative overflow-hidden">
          <div className="flex items-center gap-2 mb-3 pb-2 border-b border-bento-border">
            <Radio className="h-4 w-4 text-blue-500 animate-pulse" />
            <h2 className="text-xs font-bold tracking-wider text-zinc-400 uppercase font-mono">
              Intercepts & Warnings Feed
            </h2>
          </div>

          <div className="space-y-2 max-h-[180px] overflow-y-auto pr-1">
            {alerts.filter(a => !selectedDistrict || a.district === selectedDistrict).map((alert) => (
              <div key={alert.id} className="p-2.5 bg-bento-bg/50 border border-bento-border/60 rounded-lg flex items-start gap-2 text-xs">
                <AlertTriangle className={`h-4 w-4 shrink-0 mt-0.5 ${
                  alert.type === "CRITICAL" ? "text-red-500 animate-pulse" : alert.type === "WARNING" ? "text-amber-500" : "text-cyan-400"
                }`} />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between font-mono text-[9px] text-zinc-500">
                    <span>{alert.district.toUpperCase()}</span>
                    <span>{alert.timestamp}</span>
                  </div>
                  <div className="font-semibold text-zinc-200 mt-0.5">{alert.title}</div>
                  <p className="text-[11px] text-zinc-400 mt-0.5 leading-relaxed">{alert.message}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* CENTER COLUMN: Network tracing canvas & Notes (5 cols) */}
      <div className="xl:col-span-5 flex flex-col gap-4">
        {/* Active Case Header Card */}
        <div className="bg-bento-card border border-bento-border rounded-xl p-4 flex flex-col md:flex-row md:items-center justify-between gap-4 shadow-2xl relative overflow-hidden">
          <div>
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-blue-500 animate-pulse"></span>
              <span className="text-[10px] text-zinc-400 font-mono uppercase tracking-wider">Investigating File:</span>
              <span className="text-xs font-mono text-zinc-300 font-bold">{activeCase.id}</span>
            </div>
            <h2 className="text-lg font-bold text-zinc-100 mt-1">{activeCase.title}</h2>
            <p className="text-xs text-zinc-400 mt-1 leading-relaxed">
              Led by <span className="text-zinc-200 font-semibold">{activeCase.leadInvestigator}</span>. {activeCase.summary}
            </p>
          </div>
          
          <button
            onClick={() => { 
              setActiveTab("ai-assistant"); 
              sendChatMessage(`Explain the active status and recommended next investigation steps for ${activeCase.title}`); 
            }}
            className="bg-blue-600 hover:bg-blue-500 border border-blue-400/20 text-white px-3.5 py-2 rounded-lg text-xs shrink-0 font-semibold transition-all flex items-center gap-1.5 shadow-[0_2px_8px_rgba(37,99,235,0.2)] cursor-pointer"
          >
            <Star className="h-3.5 w-3.5 text-yellow-300" /> Active Dossier Assessment
          </button>
        </div>

        {/* SVG Relationship graph */}
        <div className="flex-1 min-h-[480px]">
          <RelationshipGraph
            nodes={nodes.filter(n => !selectedDistrict || n.district === selectedDistrict)}
            links={links}
            inferredLinks={inferredLinks}
            onAddNode={addNode}
            onAddLink={addLink}
            onTriggerAIDiscovery={triggerAIDiscovery}
            aiDiscoveryLoading={aiDiscoveryLoading}
            activeCaseId={activeCaseId}
          />
        </div>

        {/* Investigator Notes */}
        <CaseNotes
          notes={notes}
          onAddNote={addNote}
          activeCaseId={activeCaseId}
        />
      </div>

      {/* RIGHT COLUMN: AI Copilot Assistant Panel (3 cols) */}
      <div className="xl:col-span-3 flex flex-col h-full gap-4">
        <div className="flex-1 flex flex-col min-h-[500px]">
          <AICopilot
            chatHistory={chatHistory}
            onSendMessage={sendChatMessage}
            chatLoading={chatLoading}
            activeCaseId={activeCaseId}
          />
        </div>

        {/* Dynamic threat analysis card */}
        {aiAssessment && (
          <div className="p-4 bg-bento-card border border-bento-border rounded-xl animate-fadeIn text-xs shadow-2xl relative overflow-hidden">
            <div className="flex items-center gap-1.5 font-bold text-blue-400 font-mono uppercase text-[10px] mb-1.5">
              <Sparkles className="h-3.5 w-3.5" /> Threat Analysis Summary
            </div>
            <p className="text-zinc-300 leading-relaxed font-sans">{aiAssessment}</p>
          </div>
        )}
      </div>

    </main>
  );
};
export default DashboardHub;
