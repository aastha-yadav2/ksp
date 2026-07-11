import React from "react";
import { Shield, ArrowLeft, RefreshCw, LogOut } from "lucide-react";
import { useCaseIntelligence } from "../../contexts/CaseIntelligenceContext";
import { useClock } from "../../hooks/useClock";

export const Header: React.FC = () => {
  const { 
    userSession, 
    setSearched, 
    refreshAllData, 
    logout 
  } = useCaseIntelligence();
  const currentTime = useClock();

  return (
    <header className="bg-bento-card border-b border-bento-border px-6 py-3 sticky top-0 z-40 backdrop-blur-md bg-bento-card/95 shadow-lg">
      <div className="max-w-[1600px] mx-auto flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        
        {/* Logo & Operational Identity */}
        <div className="flex items-center gap-3">
          <div className="bg-gradient-to-br from-blue-700 to-indigo-800 p-2 rounded-lg border border-blue-500/20 shadow-[0_0_15px_rgba(37,99,235,0.25)]">
            <Shield className="h-5.5 w-5.5 text-zinc-100" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-sm font-bold tracking-widest text-zinc-100 uppercase font-mono">
                KSP IntelliCrime AI
              </h1>
              <span className="bg-red-500/10 border border-red-500/30 text-[9px] font-bold text-red-400 px-1.5 py-0.5 rounded font-mono">
                CLASSIFIED // LEVEL 5 SECURITY
              </span>
            </div>
            <p className="text-[10px] text-zinc-500 uppercase tracking-wider font-mono">
              AI Investigation Intelligence Platform
            </p>
          </div>
        </div>

        {/* Search bar backlink & Quick Toggles */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => setSearched(false)}
            className="bg-bento-bg hover:bg-zinc-900 border border-bento-border hover:border-slate-700 text-zinc-400 hover:text-zinc-200 px-3 py-1.5 rounded-lg text-xs font-mono flex items-center gap-1.5 transition-all cursor-pointer"
            title="Return to primary conversational search"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> BACK TO CONSOLE
          </button>
        </div>

        {/* Core Status Bar / Credentials */}
        <div className="flex flex-wrap items-center gap-4 text-xs font-mono">
          <div className="bg-bento-bg border border-bento-border rounded-lg px-3 py-1.5 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            <span className="text-[9px] text-zinc-500 uppercase">User:</span>
            <span className="font-semibold text-zinc-200">{userSession?.email}</span>
          </div>

          <div className="bg-bento-bg border border-bento-border rounded-lg px-3 py-1.5 flex items-center gap-2">
            <span className="text-[9px] text-zinc-500 uppercase">IST:</span>
            <span className="font-semibold text-zinc-200">
              {currentTime.toLocaleString("en-IN", { timeZone: "Asia/Kolkata" })}
            </span>
          </div>

          <button
            onClick={refreshAllData}
            className="bg-bento-bg hover:bg-zinc-900 border border-bento-border hover:border-slate-700 text-zinc-400 hover:text-zinc-200 p-2 rounded-lg transition-colors cursor-pointer"
            title="Sync live operational feed"
          >
            <RefreshCw className="h-4 w-4" />
          </button>

          <button
            onClick={logout}
            className="bg-red-950/20 hover:bg-red-900/30 border border-red-500/20 hover:border-red-500/40 text-red-400 p-2 rounded-lg transition-colors cursor-pointer"
            title="Terminate Secure Session"
          >
            <LogOut className="h-4 w-4" />
          </button>
        </div>
      </div>
    </header>
  );
};
export default Header;
