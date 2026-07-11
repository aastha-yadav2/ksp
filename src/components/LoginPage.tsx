import React, { useState } from "react";
import { Shield, Lock, User, AlertCircle, ArrowLeft } from "lucide-react";

interface LoginPageProps {
  onLoginSuccess: (email: string) => void;
  onBackToLanding: () => void;
}

export default function LoginPage({ onLoginSuccess, onBackToLanding }: LoginPageProps) {
  const [email, setEmail] = useState("yadavaastha00@gmail.com");
  const [password, setPassword] = useState("••••••••");
  const [districtCode, setDistrictCode] = useState("KSP-HQ-BLR");
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) {
      setError("Please provide a valid intelligence email credential.");
      return;
    }
    setError("");
    setIsSubmitting(true);

    // Simulate secure government JWT handshake
    setTimeout(() => {
      setIsSubmitting(false);
      onLoginSuccess(email);
    }, 800);
  };

  return (
    <div className="min-h-screen bg-[#050709] text-zinc-300 font-sans flex flex-col justify-center items-center px-4 relative selection:bg-blue-600 selection:text-white" id="login-page-root">
      
      {/* Background glow effects */}
      <div className="absolute top-1/4 left-1/3 w-[300px] h-[300px] bg-blue-950/20 rounded-full blur-[100px] pointer-events-none"></div>

      {/* Back to landing */}
      <button 
        onClick={onBackToLanding}
        className="absolute top-6 left-6 text-xs text-zinc-500 hover:text-zinc-200 transition-colors flex items-center gap-1.5 font-mono cursor-pointer"
      >
        <ArrowLeft className="h-3.5 w-3.5" /> BACK TO DIRECTORY
      </button>

      {/* Login Card */}
      <div className="w-full max-w-md bg-bento-card border border-bento-border rounded-xl p-8 shadow-2xl relative overflow-hidden" id="login-card-container">
        
        {/* State/Govt watermark effect */}
        <div className="absolute -right-16 -top-16 opacity-[0.02] pointer-events-none">
          <Shield className="w-48 h-48 text-zinc-100" />
        </div>

        {/* Branding header */}
        <div className="text-center mb-8">
          <div className="inline-flex bg-gradient-to-br from-blue-700 to-indigo-800 p-3 rounded-xl border border-blue-500/20 shadow-[0_0_20px_rgba(37,99,235,0.15)] mb-3">
            <Shield className="h-6 w-6 text-zinc-100" />
          </div>
          <h2 className="text-base font-bold tracking-widest text-zinc-100 uppercase font-mono">
            KSP IntelliCrime AI
          </h2>
          <p className="text-[10px] text-zinc-500 uppercase tracking-widest font-mono mt-1">
            Government Secure Access Gateway
          </p>
        </div>

        {error && (
          <div className="mb-4 p-3 bg-red-950/25 border border-red-500/35 rounded-lg flex items-start gap-2 text-xs text-red-400">
            <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
            <span>{error}</span>
          </div>
        )}

        {/* Input Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          
          <div>
            <label className="block text-[10px] font-mono uppercase text-zinc-500 mb-1.5 tracking-wider">
              Investigator Credential ID
            </label>
            <div className="relative">
              <span className="absolute left-3 top-3.5 text-zinc-500">
                <User className="h-3.5 w-3.5" />
              </span>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="officer@ksp.gov.in"
                className="w-full bg-bento-bg border border-bento-border focus:border-blue-500/50 rounded-lg p-3 pl-9 text-xs text-zinc-100 outline-none transition-colors"
                required
              />
            </div>
            <p className="text-[9px] text-zinc-600 font-mono mt-1">
              Authorized supervisor or case analyst email.
            </p>
          </div>

          <div>
            <label className="block text-[10px] font-mono uppercase text-zinc-500 mb-1.5 tracking-wider">
              Security Token / Passcode
            </label>
            <div className="relative">
              <span className="absolute left-3 top-3.5 text-zinc-500">
                <Lock className="h-3.5 w-3.5" />
              </span>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter secure passcode"
                className="w-full bg-bento-bg border border-bento-border focus:border-blue-500/50 rounded-lg p-3 pl-9 text-xs text-zinc-100 outline-none transition-colors"
                required
              />
            </div>
          </div>

          <div>
            <label className="block text-[10px] font-mono uppercase text-zinc-500 mb-1.5 tracking-wider">
              Operational Division Code
            </label>
            <select
              value={districtCode}
              onChange={(e) => setDistrictCode(e.target.value)}
              className="w-full bg-bento-bg border border-bento-border focus:border-blue-500/50 rounded-lg p-3 text-xs text-zinc-300 outline-none transition-colors"
            >
              <option value="KSP-HQ-BLR">KSP Headquarters - Bengaluru</option>
              <option value="CCB-CYBER-BLR">Central Crime Branch - Cyber Division</option>
              <option value="ISD-STATE-HQ">Internal Security Division (ISD)</option>
              <option value="COASTAL-SEC-MNG">Coastal Security Police - Mangaluru</option>
              <option value="MYS-DIST-OPERATIONS">Mysuru District Operations Command</option>
            </select>
          </div>

          <div className="pt-2">
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-blue-600 hover:bg-blue-500 text-white font-semibold py-3 px-4 rounded-lg text-xs transition-all shadow-[0_4px_12px_rgba(37,99,235,0.2)] disabled:opacity-50 flex items-center justify-center gap-2 border border-blue-400/20"
              id="login-submit-btn"
            >
              {isSubmitting ? (
                <>
                  <span className="w-3.5 h-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
                  Verifying Credentials...
                </>
              ) : (
                "Authorize Operational Session"
              )}
            </button>
          </div>

        </form>

        <div className="mt-6 border-t border-bento-border/50 pt-4 text-center">
          <span className="text-[9px] text-zinc-500 font-mono tracking-wide uppercase">
            SECURE HANDSHAKE: TLS 1.3 // AES-256
          </span>
        </div>

      </div>

      {/* Safety Notice */}
      <p className="text-[10px] text-zinc-600 max-w-sm text-center mt-6 leading-relaxed font-sans">
        This platform logs user IP, session ID, and telemetry, in compliance with government surveillance mandates. Unauthorized access is criminalized under KSA and IT Acts.
      </p>

    </div>
  );
}
