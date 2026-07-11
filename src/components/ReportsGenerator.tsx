import React, { useState } from "react";
import { 
  FileText, Printer, Download, Sparkles, Shield, 
  CheckCircle, RefreshCw, Calendar, Eye, Send
} from "lucide-react";
import { Case, IntelligenceAlert, DistrictAnalytic } from "../types";

interface ReportsGeneratorProps {
  cases: Case[];
  alerts: IntelligenceAlert[];
  analytics: DistrictAnalytic[];
  activeCaseId: string;
}

type ReportType = "case_summary" | "district_intelligence" | "crime_trend" | "ai_investigation";

export default function ReportsGenerator({
  cases,
  alerts,
  analytics,
  activeCaseId
}: ReportsGeneratorProps) {
  const [reportType, setReportType] = useState<ReportType>("ai_investigation");
  const [selectedCaseId, setSelectedCaseId] = useState<string>(activeCaseId);
  const [isCompiling, setIsCompiling] = useState(false);
  const [isCompiled, setIsCompiled] = useState(true);
  const [customDirectives, setCustomDirectives] = useState("");

  const activeCase = cases.find(c => c.id === selectedCaseId) || cases[0] || {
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
  };

  const handleCompile = () => {
    setIsCompiling(true);
    setIsCompiled(false);
    setTimeout(() => {
      setIsCompiling(false);
      setIsCompiled(true);
    }, 1200);
  };

  const handlePrint = () => {
    window.print();
  };

  const handleDownload = () => {
    const element = document.createElement("a");
    const fileContent = document.getElementById("printable-report-canvas")?.innerText || "";
    const file = new Blob([fileContent], {type: 'text/plain'});
    element.href = URL.createObjectURL(file);
    element.download = `KSP_Intelligence_Report_${activeCase.id || "HQ"}.txt`;
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  return (
    <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 h-full" id="reports-generator-root">
      
      {/* LEFT COLUMN: Report Config Panel (4 cols) */}
      <div className="xl:col-span-4 flex flex-col gap-4">
        <div className="bg-bento-card border border-bento-border rounded-xl p-5 shadow-2xl relative overflow-hidden">
          <div className="flex items-center gap-2 mb-4 pb-2 border-b border-bento-border">
            <FileText className="h-4.5 w-4.5 text-blue-500" />
            <h2 className="text-xs font-bold tracking-wider text-zinc-400 uppercase font-mono">
              Report Compiler Config
            </h2>
          </div>

          <div className="space-y-4">
            
            {/* Template type */}
            <div>
              <label className="block text-[10px] font-mono uppercase text-zinc-500 mb-1.5 tracking-wider">
                Select Intelligence Template
              </label>
              <div className="space-y-2">
                {[
                  { id: "ai_investigation", label: "AI Investigation Report", desc: "Correlates communications and bank trails using Gemini" },
                  { id: "case_summary", label: "Case File Summary", desc: "General investigation overview and dossier audit log" },
                  { id: "district_intelligence", label: "District Intelligence Triage", desc: "Synthesizes real-time warnings and local indicators" },
                  { id: "crime_trend", label: "Strategic Trend Analysis", desc: "Long-term forecasting and seasonal crime distributions" }
                ].map((t) => (
                  <label 
                    key={t.id}
                    onClick={() => setReportType(t.id as ReportType)}
                    className={`p-3 rounded-lg border transition-all cursor-pointer block ${
                      reportType === t.id 
                        ? "bg-blue-950/20 border-blue-500/40 shadow-md"
                        : "bg-bento-bg/50 border-bento-border hover:border-slate-800"
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <input 
                        type="radio" 
                        name="report-template" 
                        checked={reportType === t.id}
                        onChange={() => {}}
                        className="text-blue-600 focus:ring-0 cursor-pointer"
                      />
                      <span className="text-xs font-bold text-zinc-200">{t.label}</span>
                    </div>
                    <p className="text-[10px] text-zinc-500 mt-1 pl-5">{t.desc}</p>
                  </label>
                ))}
              </div>
            </div>

            {/* Target Case Dossier */}
            <div>
              <label className="block text-[10px] font-mono uppercase text-zinc-500 mb-1.5 tracking-wider">
                Scope: Target Case Dossier
              </label>
              <select
                value={selectedCaseId}
                onChange={(e) => setSelectedCaseId(e.target.value)}
                className="w-full bg-bento-bg border border-bento-border focus:border-blue-500/50 rounded-lg p-2.5 text-xs text-zinc-300 outline-none transition-colors"
              >
                {cases.map((c) => (
                  <option key={c.id} value={c.id}>{c.id} - {c.title}</option>
                ))}
              </select>
            </div>

            {/* Directives */}
            <div>
              <label className="block text-[10px] font-mono uppercase text-zinc-500 mb-1.5 tracking-wider">
                Custom Compilation Directives
              </label>
              <textarea
                value={customDirectives}
                onChange={(e) => setCustomDirectives(e.target.value)}
                placeholder="Include specific focus fields, e.g. 'Concentrate on JP Nagar safehouse lease and HDFC transaction details'..."
                className="w-full h-24 bg-bento-bg border border-bento-border focus:border-blue-500/50 rounded-lg p-2.5 text-xs text-zinc-200 placeholder:text-zinc-600 outline-none resize-none transition-colors"
              />
              <p className="text-[9px] text-zinc-600 font-mono mt-1">
                Instruction parameters parsed during report generation.
              </p>
            </div>

            <button
              onClick={handleCompile}
              disabled={isCompiling}
              className="w-full bg-blue-600 hover:bg-blue-500 text-white font-semibold py-3 px-4 rounded-lg text-xs transition-all shadow-[0_4px_12px_rgba(37,99,235,0.2)] disabled:opacity-50 flex items-center justify-center gap-2 border border-blue-400/20"
            >
              {isCompiling ? (
                <>
                  <RefreshCw className="h-3.5 w-3.5 animate-spin" />
                  Generating Dossier Logs...
                </>
              ) : (
                <>
                  <Sparkles className="h-3.5 w-3.5" />
                  Compile Intelligence Report
                </>
              )}
            </button>

          </div>
        </div>
      </div>

      {/* RIGHT COLUMN: Print-grade Preview Canvas (8 cols) */}
      <div className="xl:col-span-8 flex flex-col gap-4">
        <div className="bg-bento-card border border-bento-border rounded-xl p-5 shadow-2xl flex-1 flex flex-col justify-between">
          <div className="flex items-center justify-between border-b border-bento-border pb-3 mb-4">
            <span className="text-[10px] font-mono uppercase text-zinc-500 flex items-center gap-1.5">
              <Eye className="h-3.5 w-3.5 text-blue-500" />
              Intelligence Document Preview
            </span>

            <div className="flex items-center gap-2">
              <button
                onClick={handlePrint}
                className="bg-bento-bg hover:bg-zinc-800 border border-bento-border text-zinc-300 hover:text-white px-3 py-1.5 rounded-lg text-xs font-mono flex items-center gap-1.5 transition-colors"
                title="Print Report"
              >
                <Printer className="h-3.5 w-3.5" /> Print
              </button>
              <button
                onClick={handleDownload}
                className="bg-bento-bg hover:bg-zinc-800 border border-bento-border text-zinc-300 hover:text-white px-3 py-1.5 rounded-lg text-xs font-mono flex items-center gap-1.5 transition-colors"
                title="Download Plaintext file"
              >
                <Download className="h-3.5 w-3.5" /> Download
              </button>
            </div>
          </div>

          {/* Paper Document Body */}
          <div 
            id="printable-report-canvas" 
            className="bg-white text-zinc-900 rounded-lg p-8 shadow-inner overflow-y-auto font-sans text-xs border border-zinc-300 leading-relaxed max-h-[520px]"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            
            {/* Header government emblem */}
            <div className="text-center border-b-2 border-zinc-900 pb-4 mb-6">
              <div className="flex justify-center mb-1">
                <Shield className="h-10 w-10 text-zinc-800" />
              </div>
              <h1 className="text-sm font-bold uppercase tracking-widest text-zinc-900">
                Government of Karnataka
              </h1>
              <h2 className="text-xs font-bold tracking-wider text-zinc-800">
                STATE INTELLIGENCE DIVISION — INTERNAL SECURITY BRANCH
              </h2>
              <p className="text-[9px] font-mono text-zinc-600 uppercase mt-1">
                SECURE TRANSIT FILE // CLASSIFIED CATEGORY - L5 CLEARANCE REQUIRED
              </p>
            </div>

            {/* Meta statistics strip */}
            <div className="grid grid-cols-2 gap-4 border-b border-zinc-300 pb-4 mb-4 font-mono text-[10px]">
              <div>
                <div><strong>REPORT NO:</strong> KSP/SID/INTEL/{activeCase.id || "HQ"}/2026</div>
                <div><strong>DATE ISSUED:</strong> {new Date().toLocaleDateString("en-IN")}</div>
                <div><strong>DIVISION:</strong> Cyber & Forest Crime Analytics Branch</div>
              </div>
              <div className="text-right">
                <div><strong>CASE FILE:</strong> {activeCase.id || "KSP-HQ"}</div>
                <div><strong>AUTHORITY:</strong> Director General & Inspector General of Police (DG&IGP)</div>
                <div><strong>SECURITY STATUS:</strong> SECRET // AUDITED HANDSHAKE</div>
              </div>
            </div>

            {/* Compilation directives block */}
            {customDirectives && (
              <div className="bg-zinc-100 border-l-4 border-zinc-700 p-2.5 mb-4 text-[10px] italic font-mono text-zinc-700">
                <strong>COMPILER DIRECTIVES:</strong> "{customDirectives}"
              </div>
            )}

            {/* Document body templates */}
            {reportType === "ai_investigation" && (
              <div className="space-y-4">
                <h3 className="text-sm font-bold text-zinc-950 uppercase border-b border-zinc-300 pb-1">
                  1. Executive AI-Assisted Intelligence Summary
                </h3>
                <p>
                  This formal intelligence assessment addresses <strong>{activeCase.title}</strong> ({activeCase.id}), focused on organized cross-district syndicate rings operating under District surveillance parameters. Analysis is driven by Karnataka Police's Secure Intelligence Link, leveraging advanced correlation modeling to cross-reference financial registers and logistics telemetry.
                </p>

                <h3 className="text-sm font-bold text-zinc-950 uppercase border-b border-zinc-300 pb-1 mt-4">
                  2. Network Suspect Inter-Relationships & Bank Logs
                </h3>
                <p>
                  Electronic intelligence confirms transaction routing of highly anomalous timber sales proceeds. Funds of ₹24,50,000 deposits have been logged under <strong>HDFC-992102-MYS</strong> (Bank Account) in Mysuru, followed immediately by ATM withdrawals inside JP Nagar, Bengaluru vicinity.
                </p>
                <p>
                  These financial correlations directly coordinate with physical location tracking of suspect transport trucks (including <strong>KA-09-MC-8821</strong> Mahindra Bolero pickup) which regularly bypassed standard highway checkpost scanning during midnight hours.
                </p>

                <h3 className="text-sm font-bold text-zinc-950 uppercase border-b border-zinc-300 pb-1 mt-4">
                  3. Actionable Tactical Recommendations
                </h3>
                <ul className="list-disc ml-5 space-y-1.5">
                  <li><strong>KYC Verification:</strong> Immediate freeze orders under section 102 CrPC on HDFC bank account and connected Vriksha Export accounts.</li>
                  <li><strong>Search Warrant:</strong> Dispatch SWAT and ISD field units to the JP Nagar Safehouse warehouse based on GPS transit intersections.</li>
                  <li><strong>Border Checkpost Lockdown:</strong> Fortify and enforce strict physical felling checks along Mysuru-Hunsur-Chamarajanagar highways.</li>
                </ul>
              </div>
            )}

            {reportType === "case_summary" && (
              <div className="space-y-4">
                <h3 className="text-sm font-bold text-zinc-950 uppercase border-b border-zinc-300 pb-1">
                  Case Dossier Audit Briefing
                </h3>
                <table className="w-full border border-zinc-300 text-[10px] mt-2 mb-4 font-mono">
                  <thead>
                    <tr className="bg-zinc-100 border-b border-zinc-300">
                      <th className="p-2 border-r border-zinc-300 text-left">FIELD ID</th>
                      <th className="p-2 text-left">VALUE DATA</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-b border-zinc-300">
                      <td className="p-2 border-r border-zinc-300 font-bold">CASE TITLE</td>
                      <td className="p-2 font-sans">{activeCase.title}</td>
                    </tr>
                    <tr className="border-b border-zinc-300">
                      <td className="p-2 border-r border-zinc-300 font-bold">LEAD OFFICER</td>
                      <td className="p-2 font-sans">{activeCase.leadInvestigator}</td>
                    </tr>
                    <tr className="border-b border-zinc-300">
                      <td className="p-2 border-r border-zinc-300 font-bold">OPENED ON</td>
                      <td className="p-2">{activeCase.dateOpened}</td>
                    </tr>
                    <tr className="border-b border-zinc-300">
                      <td className="p-2 border-r border-zinc-300 font-bold">PRIORITY STATUS</td>
                      <td className="p-2 text-red-600 font-bold">{activeCase.priority}</td>
                    </tr>
                    <tr>
                      <td className="p-2 border-r border-zinc-300 font-bold">EVIDENCE RECORDED</td>
                      <td className="p-2 font-sans">{activeCase.evidenceCount} registered documents</td>
                    </tr>
                  </tbody>
                </table>
                <p>
                  <strong>CASE OVERVIEW:</strong> {activeCase.summary}
                </p>
              </div>
            )}

            {reportType === "district_intelligence" && (
              <div className="space-y-4">
                <h3 className="text-sm font-bold text-zinc-950 uppercase border-b border-zinc-300 pb-1">
                  District Warning and Intercept Log
                </h3>
                <p>
                  This spatial report details active intercepts across state border posts and major metropolis jurisdictions.
                </p>
                <div className="space-y-2 mt-2">
                  {alerts.map(a => (
                    <div key={a.id} className="border border-zinc-300 p-2.5 rounded">
                      <div className="flex justify-between font-mono font-bold text-[9px]">
                        <span>DISTRICT: {a.district.toUpperCase()}</span>
                        <span>{a.timestamp}</span>
                      </div>
                      <div className="font-bold text-xs text-zinc-900 mt-1">{a.title}</div>
                      <p className="text-[10px] text-zinc-700 mt-0.5">{a.message}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {reportType === "crime_trend" && (
              <div className="space-y-4">
                <h3 className="text-sm font-bold text-zinc-950 uppercase border-b border-zinc-300 pb-1">
                  Crime Trend & Local Risk Indicators
                </h3>
                <p>
                  Synthesized forecast analysis across Karnataka state divisions. Risk indicators focus on seasonal, structural theft, forestry crime, and cyber fraud.
                </p>
                <div className="space-y-3 mt-3">
                  {analytics.map((an, i) => (
                    <div key={i} className="border-b border-zinc-200 pb-2">
                      <div className="flex justify-between font-bold text-[11px]">
                        <span>{an.district}</span>
                        <span className={an.riskIndex === "HIGH" ? "text-red-600" : "text-amber-600"}>{an.riskIndex} RISK INDEX</span>
                      </div>
                      <div className="flex justify-between text-[10px] text-zinc-600 font-mono mt-0.5">
                        <span>Dominant Crime: {an.dominantCrime}</span>
                        <span>Active Cases: {an.activeCases}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Document signatures */}
            <div className="mt-12 pt-8 border-t border-zinc-300 flex justify-between font-mono text-[9px] text-zinc-700">
              <div>
                <div>SIGNED BY: ______________________</div>
                <div className="mt-1">DCP Operations Command Wing</div>
                <div>Karnataka State Police</div>
              </div>
              <div className="text-right">
                <div>AUDIT SEAL: [CRYPTOGRAPHIC HANDSHAKE SECURE]</div>
                <div>LOGGED OFFICER ID: {selectedCaseId}</div>
                <div>VERIFIED ON: {new Date().toLocaleTimeString()}</div>
              </div>
            </div>

          </div>

          {/* Secure disclaimer */}
          <div className="text-[10px] font-mono text-zinc-500 mt-4 text-center">
            🔒 THIS DOCUMENT REMANS INTEL CONTRACT CLASSIFIED. EXPORT ACTIONS ARE REGISTERED.
          </div>

        </div>
      </div>

    </div>
  );
}
