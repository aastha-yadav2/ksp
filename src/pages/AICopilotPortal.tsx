import React from "react";
import { Sparkles, Layers, Terminal, Briefcase } from "lucide-react";
import { useCaseIntelligence } from "../contexts/CaseIntelligenceContext";
import AICopilot from "../components/AICopilot";

export const AICopilotPortal: React.FC = () => {
  const {
    cases,
    activeCaseId,
    chatHistory,
    sendChatMessage,
    chatLoading,
    copilotLanguage,
    setCopilotLanguage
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
    <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 h-full animate-fadeIn flex-1 min-h-0">
      
      {/* Massive Copilot Chat Canvas (8 cols) */}
      <div className="xl:col-span-8 flex flex-col bg-bento-card border border-bento-border rounded-xl overflow-hidden p-5 shadow-2xl flex-1 min-h-[600px] justify-between">
        
        {/* Chat window upper bar */}
        <div className="flex items-center justify-between border-b border-bento-border pb-3 mb-4">
          <div className="flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-blue-500" />
            <div>
              <h3 className="text-xs font-bold text-zinc-200 uppercase font-mono tracking-wider">
                Conversational Intelligence Portal
              </h3>
              <p className="text-[10px] text-zinc-500 font-sans">
                Interrogate State FIR records, banks, and telemetry links with secure Gemini models.
              </p>
            </div>
          </div>

          {/* Multi-language and Voice status panel */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => setCopilotLanguage(copilotLanguage === "en" ? "kn" : "en")}
              className="bg-bento-bg hover:bg-zinc-800 border border-bento-border text-xs px-3 py-1 rounded-lg font-mono text-blue-400 flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <Layers className="h-3.5 w-3.5" /> LANGUAGE: {copilotLanguage === "en" ? "ENGLISH" : "ಕನ್ನಡ"}
            </button>
          </div>
        </div>

        {/* Copilot conversational feed */}
        <div className="flex-1 min-h-[400px]">
          <AICopilot
            chatHistory={chatHistory}
            onSendMessage={sendChatMessage}
            chatLoading={chatLoading}
            activeCaseId={activeCaseId}
          />
        </div>

        {/* Secure notification badge */}
        <div className="border-t border-bento-border pt-4 text-center text-[9px] font-mono text-zinc-600 uppercase tracking-widest mt-4">
          🔐 COGNITIVE INFERENCE PIPELINE SECURED BY KSP INTELLIGENT ROUTER
        </div>
      </div>

      {/* Side Context & Evidence Ledger Panel (4 cols) */}
      <div className="xl:col-span-4 flex flex-col gap-4">
        
        {/* Sandbox suggestion prompts list */}
        <div className="bg-bento-card border border-bento-border rounded-xl p-5 shadow-2xl">
          <div className="flex items-center gap-1.5 text-xs font-bold font-mono uppercase text-zinc-400 border-b border-bento-border pb-2.5 mb-3">
            <Terminal className="h-4 w-4 text-blue-500" /> Quick Action Prompts
          </div>
          <p className="text-[11px] text-zinc-500 mb-4">Click any preset prompt to automatically launch context audits on the active Sandalwood case:</p>
          
          <div className="space-y-2">
            {[
              { label: "Compile Sandalwood summary", text: "Please compile a full bulleted case briefing on Operation Sandalwood Syndicate, outlining suspects, evidence and lead IPS officer." },
              { label: "Audit Shetty's financial ties", text: "Audit the cash transaction records for HDFC bank account. Is there a financial linkage between Vijay Shetty and Ramesh Gowda?" },
              { label: "Draft immediate police action plan", text: "Draft an immediate tactical raid and search warrant deployment protocol to shut down the JP Nagar warehouse." },
              { label: "ಕನ್ನಡದಲ್ಲಿ ಪ್ರಕರಣದ ಸಾರಾಂಶ", text: "ದಯವಿಟ್ಟು ಈ ಪ್ರಕರಣದ ಸಾರಾಂಶವನ್ನು ಮತ್ತು ಪ್ರಮುಖ ಸಾಕ್ಷ್ಯಗಳನ್ನು ಕನ್ನಡದಲ್ಲಿ ನೀಡಿ." }
            ].map((p, i) => (
              <button
                key={i}
                onClick={() => sendChatMessage(p.text)}
                className="w-full text-left bg-bento-bg hover:bg-bento-bg/85 border border-bento-border rounded-lg p-3 text-xs text-zinc-300 hover:text-white hover:border-blue-500/30 transition-all font-mono truncate cursor-pointer"
              >
                ⚡ {p.label}
              </button>
            ))}
          </div>
        </div>

        {/* Related Active Case Metadata */}
        <div className="bg-bento-card border border-bento-border rounded-xl p-5 shadow-2xl flex-1 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-1.5 text-xs font-bold font-mono uppercase text-zinc-400 border-b border-bento-border pb-2.5 mb-3.5">
              <Briefcase className="h-4 w-4 text-blue-500" /> Case File Dossier Metadata
            </div>
            <div className="space-y-3 text-xs">
              <div>
                <span className="text-zinc-500 font-mono block uppercase text-[9px]">Scope Target</span>
                <span className="font-bold text-zinc-200">{activeCase.title} ({activeCase.id})</span>
              </div>
              <div>
                <span className="text-zinc-500 font-mono block uppercase text-[9px]">Investigator</span>
                <span className="text-zinc-300">{activeCase.leadInvestigator}</span>
              </div>
              <div>
                <span className="text-zinc-500 font-mono block uppercase text-[9px]">Sections Block</span>
                <span className="text-zinc-400 leading-normal block bg-bento-bg/60 p-2 rounded border border-bento-border/70 text-[11px] font-mono mt-1">
                  {activeCase.actsSections || "Sec 379 IPC (Theft), Sec 80/82 Karnataka Forest Act (Illegal Sandalwood transit), Sec 66D IT Act (Computer-related fraud for invoice manipulation), Sec 3/4 Prevention of Money Laundering Act (PMLA)."}
                </span>
              </div>
            </div>
          </div>

          <div className="border-t border-bento-border/50 pt-3 text-[10px] font-mono text-zinc-500 text-center uppercase">
            Level 5 Authorized • KSP Intelligence Unit
          </div>
        </div>

      </div>

    </div>
  );
};
export default AICopilotPortal;
