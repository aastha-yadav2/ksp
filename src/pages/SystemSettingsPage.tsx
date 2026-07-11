import React from "react";
import { Settings, Lock, Database, Terminal, ShieldAlert } from "lucide-react";
import { useCaseIntelligence } from "../contexts/CaseIntelligenceContext";

export const SystemSettingsPage: React.FC = () => {
  const { userSession, activeCaseId } = useCaseIntelligence();

  return (
    <div className="bg-bento-card border border-bento-border rounded-xl p-6 shadow-2xl relative overflow-hidden animate-fadeIn" id="full-settings-view">
      <div className="flex items-center gap-2 mb-4 pb-2 border-b border-bento-border">
        <Settings className="h-5 w-5 text-blue-500" />
        <h2 className="text-sm font-bold tracking-wider text-zinc-100 uppercase font-mono">
          Operational System Configuration
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6 text-xs leading-relaxed">
        <div className="bg-bento-bg/40 border border-bento-border/70 p-5 rounded-xl">
          <div className="flex items-center gap-1.5 font-bold text-blue-400 font-mono uppercase text-[10px] mb-3 border-b border-bento-border pb-2">
            <Lock className="h-4 w-4" /> Role Base Access Auditing
          </div>
          <div className="space-y-3">
            <div className="flex justify-between">
              <span className="text-zinc-400 font-mono">AUTHORIZED INVESTIGATOR:</span>
              <span className="text-zinc-200 font-semibold">{userSession?.email}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-zinc-400 font-mono">CLEARANCE RANK:</span>
              <span className="text-zinc-200 font-mono">SUPERVISING DCP OPERATIONS // IPS</span>
            </div>
            <div className="flex justify-between">
              <span className="text-zinc-400 font-mono">CLEARANCE CLEARANCE LEVEL:</span>
              <span className="text-red-400 font-bold font-mono">CLASSIFIED LEVEL 5 CRITICAL</span>
            </div>
          </div>
        </div>

        <div className="bg-bento-bg/40 border border-bento-border/70 p-5 rounded-xl">
          <div className="flex items-center gap-1.5 font-bold text-blue-400 font-mono uppercase text-[10px] mb-3 border-b border-bento-border pb-2">
            <Database className="h-4 w-4" /> AI Models Handshake Parameters
          </div>
          <div className="space-y-3">
            <div className="flex justify-between">
              <span className="text-zinc-400 font-mono">AI INFERENCE BACKEND:</span>
              <span className="text-blue-400 font-mono font-bold">GEMINI 3.5 FLASH (SECURE REGION)</span>
            </div>
            <div className="flex justify-between">
              <span className="text-zinc-400 font-mono">Handshake state:</span>
              <span className="text-emerald-400 font-bold font-mono">● ENCRYPTED ACTIVE</span>
            </div>
            <div className="flex justify-between">
              <span className="text-zinc-400 font-mono">COGNITIVE TEMPERATURE:</span>
              <span className="text-zinc-200">0.2 (FACTUAL REPORT BIAS)</span>
            </div>
          </div>
        </div>
      </div>

      {/* Secure Logs Feed inside settings */}
      <div className="mt-8 bg-bento-bg/40 border border-bento-border/70 p-5 rounded-xl text-xs">
        <div className="flex items-center gap-1.5 font-bold text-blue-400 font-mono uppercase text-[10px] mb-3 border-b border-bento-border pb-2">
          <Terminal className="h-4 w-4" /> Real-Time Security Access Logs
        </div>
        <div className="space-y-1.5 font-mono text-[11px] text-zinc-500 max-h-48 overflow-y-auto">
          <div>[{new Date().toLocaleDateString()} 08:30:12] INFO: Handshake established with state cryptographic gateway.</div>
          <div>[{new Date().toLocaleDateString()} 08:31:04] SUCCESS: JWT authorization accepted for user {userSession?.email}.</div>
          <div>[{new Date().toLocaleDateString()} 08:42:25] AUDIT: Cleared L5 security verification for sandalwood network overlay.</div>
          <div>[{new Date().toLocaleDateString()} 08:44:19] SYSTEM: Generated audited intelligence report logs for Active Dossier {activeCaseId}.</div>
        </div>
      </div>

      <div className="border-t border-bento-border mt-8 pt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-[10px] font-mono text-zinc-500">
        <div className="flex items-center gap-1.5 uppercase">
          <ShieldAlert className="h-4 w-4 text-blue-500" />
          <span>Security access fully compliant with National Encryption Code, 2026.</span>
        </div>
        <span>KSP HQ ADMIN UNIT</span>
      </div>
    </div>
  );
};
export default SystemSettingsPage;
