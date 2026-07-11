import React from "react";
import { 
  Shield, Sparkles, Activity, Users, FileText, 
  Search, ArrowRight, ShieldCheck, Database, Zap, Lock
} from "lucide-react";

interface LandingPageProps {
  onLaunch: () => void;
  onViewDemo: () => void;
}

export default function LandingPage({ onLaunch, onViewDemo }: LandingPageProps) {
  return (
    <div className="min-h-screen bg-[#050709] text-zinc-300 font-sans antialiased overflow-x-hidden selection:bg-blue-600 selection:text-white" id="landing-page-root">
      
      {/* Background ambient accents */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-blue-900/10 rounded-full blur-[140px] pointer-events-none"></div>
      <div className="absolute bottom-10 right-1/4 w-[400px] h-[400px] bg-indigo-950/15 rounded-full blur-[120px] pointer-events-none"></div>

      {/* Top Header Navigation */}
      <header className="border-b border-bento-border/70 px-6 py-4 backdrop-blur-md bg-bento-bg/85 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-gradient-to-br from-blue-700 to-indigo-800 p-2 rounded-lg border border-blue-500/25 shadow-[0_0_20px_rgba(37,99,235,0.15)]">
              <Shield className="h-5 w-5 text-white" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold font-mono tracking-widest text-zinc-200">KSP INTELLICRIME AI</span>
                <span className="bg-blue-500/10 border border-blue-500/30 text-[9px] font-bold text-blue-400 px-1.5 py-0.2 rounded font-mono">
                  GOVT SECURE
                </span>
              </div>
              <p className="text-[10px] text-zinc-500 font-mono tracking-wide">STATE INTELLIGENCE DIVISION</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <button 
              onClick={onViewDemo}
              className="text-xs text-zinc-400 hover:text-zinc-100 font-medium transition-colors font-mono hidden sm:inline-block"
            >
              Public Audit Feed
            </button>
            <button 
              onClick={onLaunch}
              className="bg-blue-600 hover:bg-blue-500 text-white border border-blue-400/20 px-4 py-2 rounded-lg text-xs font-semibold transition-all shadow-[0_4px_12px_rgba(37,99,235,0.25)] flex items-center gap-1.5"
            >
              Secure Console Login <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative pt-20 pb-16 px-6 max-w-7xl mx-auto text-center">
        <div className="inline-flex items-center gap-2 px-3 py-1 bg-blue-950/35 border border-blue-500/20 rounded-full mb-6 animate-fadeIn">
          <Sparkles className="h-3.5 w-3.5 text-blue-400 animate-pulse" />
          <span className="text-[10px] text-blue-300 font-mono tracking-wider uppercase">Next-Gen AI Policing Suite v4.2</span>
        </div>
        
        <h1 className="text-4xl sm:text-6xl font-bold text-zinc-100 tracking-tight leading-[1.1] max-w-4xl mx-auto mb-6">
          KSP IntelliCrime AI
        </h1>
        
        <p className="text-lg sm:text-xl font-medium text-zinc-400 font-mono mb-4">
          AI-powered Investigation Intelligence Platform
        </p>
        
        <p className="text-sm sm:text-base text-zinc-500 max-w-2xl mx-auto mb-10 leading-relaxed">
          Securely ingest, search, and analyze First Information Reports (FIRs).
          Instantly discover hidden syndicate relationships, plot spatial crime hotspots, 
          and generate audited, intelligence-grade case reports.
        </p>

        {/* Hero CTAs */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
          <button 
            onClick={onLaunch}
            className="w-full sm:w-auto bg-blue-600 hover:bg-blue-500 text-white font-semibold px-8 py-3.5 rounded-lg text-sm transition-all shadow-[0_4px_20px_rgba(37,99,235,0.3)] flex items-center justify-center gap-2 border border-blue-400/20"
          >
            Launch Investigation <ArrowRight className="h-4 w-4" />
          </button>
          <button 
            onClick={onViewDemo}
            className="w-full sm:w-auto bg-bento-card border border-bento-border hover:bg-bento-card/85 text-zinc-200 font-semibold px-8 py-3.5 rounded-lg text-sm transition-all flex items-center justify-center gap-2"
          >
            Access Sandbox Demo
          </button>
        </div>

        {/* Live System Statistics Ticker */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto bg-bento-card/40 border border-bento-border/70 p-6 rounded-xl backdrop-blur-md">
          <div className="text-center">
            <div className="text-2xl font-bold text-zinc-100 font-mono">100%</div>
            <div className="text-[10px] text-zinc-500 uppercase font-mono mt-1">Audit Trail Logging</div>
          </div>
          <div className="text-center border-l border-bento-border/50">
            <div className="text-2xl font-bold text-blue-400 font-mono">&lt; 2.4s</div>
            <div className="text-[10px] text-zinc-500 uppercase font-mono mt-1">AI Inference Speed</div>
          </div>
          <div className="text-center border-l border-bento-border/50">
            <div className="text-2xl font-bold text-zinc-100 font-mono">31 Districts</div>
            <div className="text-[10px] text-zinc-500 uppercase font-mono mt-1">GIS Node Coverage</div>
          </div>
          <div className="text-center border-l border-bento-border/50">
            <div className="text-2xl font-bold text-emerald-400 font-mono">Class L5</div>
            <div className="text-[10px] text-zinc-500 uppercase font-mono mt-1">Military Encryption</div>
          </div>
        </div>
      </section>

      {/* Feature Grids */}
      <section className="py-16 px-6 max-w-7xl mx-auto border-t border-bento-border/50 relative">
        <div className="text-center mb-12">
          <h2 className="text-2xl sm:text-3xl font-bold text-zinc-100 tracking-tight mb-2">
            Strategic Intelligence Capabilities
          </h2>
          <p className="text-xs sm:text-sm text-zinc-500 font-mono max-w-xl mx-auto">
            Engineered for detectives and intelligence analysts who demand absolute accuracy.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          
          {/* Card 1 */}
          <div className="bg-bento-card border border-bento-border rounded-xl p-6 hover:border-blue-500/40 transition-all duration-300 group">
            <div className="bg-blue-950/45 p-3 rounded-lg border border-blue-500/20 text-blue-400 w-fit mb-4">
              <Sparkles className="h-5 w-5" />
            </div>
            <h3 className="text-sm font-bold text-zinc-200 mb-2 font-mono group-hover:text-blue-400 transition-colors">
              AI Investigation Copilot
            </h3>
            <p className="text-xs text-zinc-500 leading-relaxed">
              Bilingual conversational interface support (English & Kannada). Interrogate cases using conversational text or speech prompts to get context summaries.
            </p>
          </div>

          {/* Card 2 */}
          <div className="bg-bento-card border border-bento-border rounded-xl p-6 hover:border-blue-500/40 transition-all duration-300 group">
            <div className="bg-indigo-950/45 p-3 rounded-lg border border-indigo-500/20 text-indigo-400 w-fit mb-4">
              <Activity className="h-5 w-5" />
            </div>
            <h3 className="text-sm font-bold text-zinc-200 mb-2 font-mono group-hover:text-indigo-400 transition-colors">
              Crime Trend Analytics
            </h3>
            <p className="text-xs text-zinc-500 leading-relaxed">
              Live district maps, heat indicators, crime distribution timelines, and risk indexes designed to optimize tactical force deployment.
            </p>
          </div>

          {/* Card 3 */}
          <div className="bg-bento-card border border-bento-border rounded-xl p-6 hover:border-blue-500/40 transition-all duration-300 group">
            <div className="bg-emerald-950/45 p-3 rounded-lg border border-emerald-500/20 text-emerald-400 w-fit mb-4">
              <Users className="h-5 w-5" />
            </div>
            <h3 className="text-sm font-bold text-zinc-200 mb-2 font-mono group-hover:text-emerald-400 transition-colors">
              Criminal Network Discovery
            </h3>
            <p className="text-xs text-zinc-500 leading-relaxed">
              Analyze relationships between suspects, shell bank accounts, transport assets, and safehouses with interactive relationship graphs.
            </p>
          </div>

          {/* Card 4 */}
          <div className="bg-bento-card border border-bento-border rounded-xl p-6 hover:border-blue-500/40 transition-all duration-300 group">
            <div className="bg-zinc-900 p-3 rounded-lg border border-bento-border text-zinc-400 w-fit mb-4">
              <FileText className="h-5 w-5" />
            </div>
            <h3 className="text-sm font-bold text-zinc-200 mb-2 font-mono group-hover:text-zinc-100 transition-colors">
              Offender Intelligence
            </h3>
            <p className="text-xs text-zinc-500 leading-relaxed">
              Interactive surveillance tracking dockets. Detailed dossiers covering background, warrants, suspect locations, and related logs.
            </p>
          </div>

          {/* Card 5 */}
          <div className="bg-bento-card border border-bento-border rounded-xl p-6 hover:border-blue-500/40 transition-all duration-300 group">
            <div className="bg-blue-950/45 p-3 rounded-lg border border-blue-500/20 text-cyan-400 w-fit mb-4">
              <Zap className="h-5 w-5" />
            </div>
            <h3 className="text-sm font-bold text-zinc-200 mb-2 font-mono group-hover:text-cyan-400 transition-colors">
              Explainable AI (XAI)
            </h3>
            <p className="text-xs text-zinc-500 leading-relaxed">
              No black-box guesses. Our platform outlines the exact financial, communication, or spatial trace logic linking suspicious syndicate targets.
            </p>
          </div>

          {/* Card 6 */}
          <div className="bg-bento-card border border-bento-border rounded-xl p-6 hover:border-blue-500/40 transition-all duration-300 group">
            <div className="bg-red-950/45 p-3 rounded-lg border border-red-500/20 text-red-400 w-fit mb-4">
              <Lock className="h-5 w-5" />
            </div>
            <h3 className="text-sm font-bold text-zinc-200 mb-2 font-mono group-hover:text-red-400 transition-colors">
              Role-Based Security
            </h3>
            <p className="text-xs text-zinc-500 leading-relaxed">
              Fully compliant government access. Restrictive L5 clearances prevent unauthorized leaks, with cryptographically secure logging.
            </p>
          </div>

        </div>
      </section>

      {/* Interactive Platform Preview Frame */}
      <section className="py-12 px-6 max-w-7xl mx-auto border-t border-bento-border/50">
        <div className="bg-bento-card border border-bento-border rounded-xl overflow-hidden shadow-2xl relative">
          <div className="bg-bento-card px-4 py-3 border-b border-bento-border flex items-center justify-between">
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-red-500/70 inline-block"></span>
              <span className="w-2.5 h-2.5 rounded-full bg-amber-500/70 inline-block"></span>
              <span className="w-2.5 h-2.5 rounded-full bg-green-500/70 inline-block"></span>
              <span className="text-[10px] text-zinc-500 font-mono ml-2">INTELLICRIME_PREVIEW_SESSION.SH</span>
            </div>
            <span className="bg-blue-500/10 text-blue-400 text-[8px] font-mono px-2 py-0.5 rounded border border-blue-500/20">DEMO ACCESSIBLE</span>
          </div>
          
          <div className="p-8 text-center bg-gradient-to-b from-[#0c1015] to-[#050709] relative min-h-[250px] flex flex-col justify-center items-center">
            <div className="absolute inset-0 bg-grid opacity-10 pointer-events-none"></div>
            <ShieldCheck className="h-12 w-12 text-blue-400 mb-4 animate-bounce" />
            <h3 className="text-lg font-bold text-zinc-100 font-mono mb-2">Experience the Intelligence Console</h3>
            <p className="text-xs text-zinc-500 max-w-lg mb-6 leading-relaxed">
              Explore live sandbox data, trigger AI correlation overlays, and chat with the KSP Copilot in our secure pre-authorized sandbox mode.
            </p>
            <button 
              onClick={onViewDemo}
              className="bg-zinc-800 hover:bg-zinc-700 text-zinc-100 border border-zinc-700 px-6 py-2.5 rounded-lg text-xs font-semibold transition-all font-mono"
            >
              Start Interactive Sandbox
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-bento-card border-t border-bento-border py-8 px-6 text-center text-[10px] text-zinc-600 font-mono uppercase tracking-widest mt-12">
        <p className="mb-2">KARNATAKA STATE POLICE INTELLIGENCE WING • INTERNAL SECURITY DIVISION © 2026</p>
        <p className="text-zinc-700 font-sans normal-case">Authorised personnel only. Unauthorised access attempts are subject to prosecution under the IT Act, 2000.</p>
      </footer>

    </div>
  );
}
