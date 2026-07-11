import React from "react";
import { 
  ChevronRight, ChevronLeft, Activity, Sparkles, FileText, 
  Users, TrendingUp, UserCheck, Landmark, Settings 
} from "lucide-react";
import { useCaseIntelligence } from "../../contexts/CaseIntelligenceContext";

export const TacticalSidebar: React.FC = () => {
  const {
    activeTab,
    setActiveTab,
    isSidebarCollapsed,
    setSidebarCollapsed
  } = useCaseIntelligence();

  return (
    <nav className={`bg-bento-card border-r border-bento-border flex flex-col justify-between py-6 transition-all duration-300 shrink-0 ${isSidebarCollapsed ? "w-16" : "w-60"}`} id="tactical-sidebar">
      
      <div className="space-y-6">
        {/* Sidebar Collapse Toggle */}
        <div className={`px-4 flex items-center ${isSidebarCollapsed ? "justify-center" : "justify-between"}`}>
          {!isSidebarCollapsed && <span className="text-[9px] font-bold text-zinc-500 font-mono tracking-widest uppercase">Platform Workspace</span>}
          <button 
            onClick={() => setSidebarCollapsed(!isSidebarCollapsed)} 
            className="text-zinc-500 hover:text-zinc-200 p-1 hover:bg-bento-bg rounded transition-colors cursor-pointer"
            title={isSidebarCollapsed ? "Expand sidebar" : "Collapse sidebar"}
          >
            {isSidebarCollapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
          </button>
        </div>

        {/* Menu Items */}
        <div className="space-y-1 px-2.5">
          {[
            { id: "dashboard", label: "Dashboard Hub", icon: Activity, desc: "Operational bento summary" },
            { id: "ai-assistant", label: "AI Copilot Portal", icon: Sparkles, desc: "Conversational link tracing" },
            { id: "cases", label: "Case Dossiers", icon: FileText, desc: "Detailed timeline & evidence" },
            { id: "network", label: "Relationship Map", icon: Users, desc: "Interactive intelligence network" },
            { id: "analytics", label: "Crime Analytics", icon: TrendingUp, desc: "Hotspots and line forecasts" },
            { id: "offenders", label: "Offender Profiles", icon: UserCheck, desc: "Suspect directory & dossiers" },
            { id: "reports", label: "Intelligence Reports", icon: Landmark, desc: "Formal report compiler" },
            { id: "settings", label: "System Config", icon: Settings, desc: "Security access logs" }
          ].map((item) => {
            const isActive = activeTab === item.id;
            const IconComp = item.icon;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center gap-3.5 p-3.5 rounded-lg transition-all text-left cursor-pointer group ${
                  isActive 
                    ? "bg-blue-600 text-white font-semibold shadow-[0_4px_12px_rgba(37,99,235,0.25)] border-l-4 border-white"
                    : "text-zinc-400 hover:text-zinc-100 hover:bg-bento-bg/60 border-l-4 border-transparent"
                }`}
                title={item.label}
              >
                <IconComp className={`w-4.5 h-4.5 shrink-0 transition-colors ${isActive ? "text-white" : "text-zinc-500 group-hover:text-blue-400"}`} />
                {!isSidebarCollapsed && (
                  <div className="min-w-0">
                    <div className="text-xs leading-none">{item.label}</div>
                    <div className={`text-[9px] mt-0.5 font-mono truncate leading-none ${isActive ? "text-blue-100" : "text-zinc-600"}`}>
                      {item.desc}
                    </div>
                  </div>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Secure watermark footnote in sidebar */}
      {!isSidebarCollapsed && (
        <div className="px-6 py-4 border-t border-bento-border/50 text-[9px] font-mono text-zinc-600 space-y-1.5 uppercase tracking-wide">
          <div className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-emerald-500 inline-block animate-pulse"></span>
            <span>STATE NODE ONLINE</span>
          </div>
          <div>DIV: CCB-CYBER-HQ</div>
        </div>
      )}
    </nav>
  );
};
export default TacticalSidebar;
