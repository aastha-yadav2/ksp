import React, { useState } from "react";
import { 
  Search, Mic, Sparkles, AlertTriangle, Radio, 
  FileText, ArrowRight, UserCheck2, Clock, Globe, Shield
} from "lucide-react";
import { Case, IntelligenceAlert } from "../types";

interface MainSearchConsoleProps {
  cases: Case[];
  alerts: IntelligenceAlert[];
  currentUserEmail: string;
  onLaunchWorkspace: (tab: string, query?: string, caseId?: string) => void;
  currentTime: Date;
}

export default function MainSearchConsole({
  cases,
  alerts,
  currentUserEmail,
  onLaunchWorkspace,
  currentTime
}: MainSearchConsoleProps) {
  const [query, setQuery] = useState("");
  const [isListening, setIsListening] = useState(false);

  const suggestedPrompts = [
    { label: "Operation Sandalwood Syndicate Summary", text: "Summarize the active Sandalwood case highlighting key suspects.", tab: "ai-assistant", caseId: "KSP-2026-089A" },
    { label: "Analyze Vijay Shetty's finances", text: "Explain Vijay Shetty's assets and corporate transactions.", tab: "ai-assistant", caseId: "KSP-2026-089A" },
    { label: "Identify hidden relationship links", text: "Analyze relationships on the map to find hidden links.", tab: "network", caseId: "KSP-2026-089A" },
    { label: "Cross-district crime analytics map", text: "Show crime heatmap of Bengaluru and Mysuru.", tab: "analytics" }
  ];

  const recentSearches = [
    "Ramesh Gowda checkpost sightings",
    "KA-09-MC-8821 GPS log tracker",
    "HDFC-992102-MYS transactions",
    "Belagavi border checkpost intelligence reports"
  ];

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;
    // Launch conversational copilot with query
    onLaunchWorkspace("ai-assistant", query);
  };

  const handleVoiceTrigger = () => {
    setIsListening(true);
    setTimeout(() => {
      setIsListening(false);
      setQuery("Analyze red sandalwood smuggling trails near Mysuru checkpost");
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-[#050709] text-zinc-300 font-sans p-6 md:p-12 relative flex flex-col justify-between selection:bg-blue-600 selection:text-white" id="search-console-root">
      
      {/* Background soft lighting */}
      <div className="absolute top-1/4 left-1/4 w-[400px] h-[400px] bg-blue-950/10 rounded-full blur-[120px] pointer-events-none"></div>

      {/* Top Bar Status */}
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-bento-border/50 pb-6 mb-8">
        <div className="flex items-center gap-3">
          <div className="bg-gradient-to-br from-blue-700 to-indigo-800 p-2.5 rounded-lg border border-blue-500/20 shadow-[0_0_15px_rgba(37,99,235,0.2)]">
            <Shield className="h-5.5 w-5.5 text-zinc-100" />
          </div>
          <div>
            <h1 className="text-sm font-bold tracking-widest text-zinc-100 uppercase font-mono">KSP IntelliCrime AI</h1>
            <p className="text-[10px] text-zinc-500 uppercase tracking-widest font-mono">Operations Command Portal</p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-4 text-xs font-mono">
          <div className="bg-bento-card border border-bento-border rounded-lg px-3 py-1.5 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            <span className="text-[9px] text-zinc-500 uppercase">OFFICER:</span>
            <span className="font-semibold text-zinc-200">{currentUserEmail}</span>
          </div>

          <div className="bg-bento-card border border-bento-border rounded-lg px-3 py-1.5 flex items-center gap-2">
            <Clock className="h-3.5 w-3.5 text-zinc-500" />
            <span className="text-zinc-200">{currentTime.toLocaleTimeString("en-IN", { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false })} IST</span>
          </div>
        </div>
      </header>

      {/* Main Container */}
      <main className="max-w-4xl mx-auto w-full my-auto flex flex-col items-center">
        
        {/* Greetings */}
        <div className="text-center mb-8">
          <h2 className="text-2xl md:text-3xl font-bold text-zinc-100 tracking-tight leading-none">
            Good morning, Inspector.
          </h2>
          <p className="text-sm text-zinc-500 mt-2 font-mono">
            What would you like to investigate today?
          </p>
        </div>

        {/* Large AI Search Bar */}
        <form onSubmit={handleSearchSubmit} className="w-full mb-8">
          <div className="relative bg-bento-card border border-bento-border focus-within:border-blue-500/50 rounded-xl p-2.5 flex items-center shadow-2xl transition-all">
            <span className="text-zinc-500 pl-3">
              <Search className="h-5 w-5" />
            </span>
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search FIR files, suspect profiles, shell entities, or type an AI query..."
              className="w-full bg-transparent border-0 outline-none p-3 text-sm text-zinc-100 font-sans focus:ring-0 placeholder:text-zinc-600"
            />
            
            <div className="flex items-center gap-2 pr-2">
              <button
                type="button"
                onClick={handleVoiceTrigger}
                className={`p-2 rounded-lg text-zinc-400 hover:text-blue-400 hover:bg-bento-bg transition-all ${
                  isListening ? "text-blue-400 bg-blue-500/10 animate-ping" : ""
                }`}
                title="Voice query"
              >
                <Mic className="h-4 w-4" />
              </button>
              
              <button
                type="submit"
                className="bg-blue-600 hover:bg-blue-500 text-white p-2.5 rounded-lg transition-all border border-blue-400/20 shadow-[0_2px_8px_rgba(37,99,235,0.2)]"
              >
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </form>

        {/* Suggested Prompts Grid */}
        <div className="w-full mb-10">
          <div className="flex items-center gap-1.5 text-[10px] font-mono uppercase text-zinc-500 tracking-wider mb-3">
            <Sparkles className="h-3.5 w-3.5 text-blue-400" />
            <span>Suggested AI Prompts</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {suggestedPrompts.map((prompt, index) => (
              <button
                key={index}
                type="button"
                onClick={() => onLaunchWorkspace(prompt.tab, prompt.text, prompt.caseId)}
                className="text-left bg-bento-card hover:bg-bento-card/85 border border-bento-border rounded-lg p-3.5 text-xs text-zinc-300 hover:text-zinc-100 transition-colors flex items-start gap-2.5"
              >
                <span className="font-mono text-blue-500 mt-0.5">0{index + 1}.</span>
                <div>
                  <div className="font-semibold text-zinc-200">{prompt.label}</div>
                  <div className="text-[10px] text-zinc-500 mt-0.5 truncate max-w-sm">{prompt.text}</div>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Secondary Info Rows: Recent Searches, Hot Cases, Triage Alerts */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full pt-6 border-t border-bento-border/40">
          
          {/* Recent Searches */}
          <div>
            <div className="text-[10px] font-mono uppercase text-zinc-500 tracking-wider mb-3">
              Recent Searches
            </div>
            <div className="space-y-1.5">
              {recentSearches.map((search, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => { setQuery(search); }}
                  className="w-full text-left font-mono text-[11px] text-zinc-400 hover:text-blue-400 truncate py-1 hover:pl-1 transition-all flex items-center gap-1.5"
                >
                  <span className="w-1 h-1 bg-zinc-600 rounded-full"></span>
                  {search}
                </button>
              ))}
            </div>
          </div>

          {/* Today's High Priority Cases */}
          <div>
            <div className="text-[10px] font-mono uppercase text-zinc-500 tracking-wider mb-3">
              Recent Dossiers
            </div>
            <div className="space-y-2">
              {cases.slice(0, 3).map((c) => (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => onLaunchWorkspace("cases", undefined, c.id)}
                  className="w-full text-left bg-bento-card/60 hover:bg-bento-card border border-bento-border/70 p-2.5 rounded-lg text-xs hover:border-blue-500/30 transition-all flex items-center justify-between"
                >
                  <div className="truncate">
                    <div className="font-semibold text-zinc-200 truncate">{c.title}</div>
                    <div className="text-[9px] text-zinc-500 font-mono mt-0.5">{c.id} • {c.priority}</div>
                  </div>
                  <ArrowRight className="h-3 w-3 text-zinc-600 shrink-0 ml-2" />
                </button>
              ))}
            </div>
          </div>

          {/* Today's Triage Alerts */}
          <div>
            <div className="text-[10px] font-mono uppercase text-zinc-500 tracking-wider mb-3 flex items-center justify-between">
              <span>Today's Warnings</span>
              <span className="bg-red-500/10 text-red-400 border border-red-500/20 text-[8px] font-mono px-1.5 py-0.2 rounded animate-pulse">LIVE</span>
            </div>
            <div className="space-y-2">
              {alerts.slice(0, 2).map((alert) => (
                <div
                  key={alert.id}
                  className="bg-bento-card/60 border border-bento-border/70 p-2.5 rounded-lg text-[11px] text-zinc-400"
                >
                  <div className="flex items-center gap-1.5 text-zinc-200 font-semibold mb-0.5">
                    <AlertTriangle className={`h-3 w-3 ${alert.type === "CRITICAL" ? "text-red-400" : "text-amber-400"}`} />
                    <span className="truncate">{alert.title}</span>
                  </div>
                  <p className="text-[10px] text-zinc-500 leading-snug truncate">{alert.message}</p>
                </div>
              ))}
            </div>
          </div>

        </div>

      </main>

      {/* Triage / Dashboard Override button */}
      <div className="text-center mt-12">
        <button
          type="button"
          onClick={() => onLaunchWorkspace("dashboard")}
          className="text-xs bg-bento-card hover:bg-bento-card/80 border border-bento-border text-zinc-400 hover:text-zinc-100 font-mono px-6 py-2.5 rounded-lg transition-all"
        >
          BYPASS SEARCH AND OPEN MANAGEMENT DASHBOARD →
        </button>
      </div>

      <footer className="text-center text-[9px] text-zinc-700 font-mono uppercase tracking-widest mt-8">
        Karnataka State Police Intelligence Division • Security Operations Suite
      </footer>

    </div>
  );
}
