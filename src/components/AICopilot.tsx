import React, { useState, useRef, useEffect } from "react";
import { ChatMessage } from "../types";
import { Send, Sparkles, Languages, MessageSquare, Terminal, FileText, CheckCircle } from "lucide-react";

interface AICopilotProps {
  chatHistory: ChatMessage[];
  onSendMessage: (content: string) => Promise<void>;
  chatLoading: boolean;
  activeCaseId: string;
}

// Preset prompts for Karnataka Police scenarios
const suggestionPrompts = [
  { label: "Summarize active case", text: "Please summarize the current active case, highlighting key suspects, status, and lead investigators." },
  { label: "Kannada Briefing (ಕನ್ನಡ)", text: "ದಯವಿಟ್ಟು ಈ ಪ್ರಕರಣದ ಸಾರಾಂಶವನ್ನು ಮತ್ತು ಪ್ರಮುಖ ಸಾಕ್ಷ್ಯಗಳನ್ನು ಕನ್ನಡದಲ್ಲಿ ನೀಡಿ." },
  { label: "Analyze Shetty's finances", text: "Look closely at Vijay Shetty's assets and corporate transactions. Does he fund Ramesh Gowda?" },
  { label: "Action plan for border lockdown", text: "Recommend immediate tactical actions, border lockdowns, and bank freeze operations to capture Ramesh Gowda." }
];

export default function AICopilot({
  chatHistory,
  onSendMessage,
  chatLoading,
  activeCaseId
}: AICopilotProps) {
  const [userInput, setUserInput] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Auto scroll
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [chatHistory, chatLoading]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!userInput.trim() || chatLoading) return;
    onSendMessage(userInput);
    setUserInput("");
  };

  // Simple, bulletproof markdown-like formatter for bullet points, bold tags, and paragraphs
  const renderMessageContent = (text: string) => {
    const lines = text.split("\n");
    return lines.map((line, idx) => {
      // Bold tags
      let renderedLine = line;
      const boldRegex = /\*\*(.*?)\*\*/g;
      
      // Header matching
      if (line.startsWith("### ")) {
        return (
          <h5 key={idx} className="text-xs font-bold text-zinc-200 mt-3 uppercase tracking-wider font-mono">
            {line.replace("### ", "")}
          </h5>
        );
      }
      if (line.startsWith("## ")) {
        return (
          <h4 key={idx} className="text-sm font-bold text-amber-400 mt-4 uppercase tracking-wider font-mono">
            {line.replace("## ", "")}
          </h4>
        );
      }
      if (line.startsWith("# ")) {
        return (
          <h3 key={idx} className="text-base font-bold text-zinc-100 mt-5 tracking-tight border-b border-zinc-800 pb-1">
            {line.replace("# ", "")}
          </h3>
        );
      }

      // Check for bullet lists
      if (line.startsWith("- ") || line.startsWith("* ")) {
        const cleanContent = line.substring(2);
        return (
          <li key={idx} className="text-xs text-zinc-300 ml-4 list-disc mt-1 leading-relaxed">
            {parseBoldText(cleanContent)}
          </li>
        );
      }

      // Number list
      const numMatch = line.match(/^(\d+)\.\s(.*)/);
      if (numMatch) {
        return (
          <li key={idx} className="text-xs text-zinc-300 ml-4 list-decimal mt-1 leading-relaxed">
            {parseBoldText(numMatch[2])}
          </li>
        );
      }

      return (
        <p key={idx} className="text-xs text-zinc-300 mt-1.5 leading-relaxed">
          {parseBoldText(renderedLine)}
        </p>
      );
    });
  };

  // Parse bold strings
  const parseBoldText = (text: string) => {
    const parts = text.split(/(\*\*.*?\*\*)/g);
    return parts.map((part, i) => {
      if (part.startsWith("**") && part.endsWith("**")) {
        return <strong key={i} className="text-amber-400 font-bold">{part.slice(2, -2)}</strong>;
      }
      return part;
    });
  };

  return (
    <div className="bg-bento-card border border-bento-border rounded-xl p-4 shadow-2xl flex flex-col h-full relative overflow-hidden" id="ai-copilot-container">
      {/* Header operations section */}
      <div className="flex items-center justify-between mb-3 pb-2 border-b border-bento-border" id="copilot-header">
        <div className="flex items-center gap-2">
          <Terminal className="h-5 w-5 text-amber-500 animate-pulse" />
          <h2 className="text-sm font-semibold tracking-wider text-zinc-100 uppercase">
            Investigator AI Copilot (ಮಲ್ಟಿಲಿಂಗ್ಯುಯಲ್)
          </h2>
        </div>
        <div className="flex items-center gap-1.5 bg-bento-bg/80 px-2 py-0.5 border border-bento-border rounded text-[10px] text-zinc-400 font-mono">
          <Languages className="h-3 w-3 text-cyan-400" />
          <span>EN / ಕನ್ನಡ</span>
        </div>
      </div>

      {/* Messages Stream */}
      <div className="flex-1 overflow-y-auto pr-1 space-y-4 mb-4" style={{ maxHeight: "350px", minHeight: "220px" }}>
        {chatHistory.length === 0 && (
          <div className="flex flex-col items-center justify-center text-center h-full py-10 px-4 text-zinc-500">
            <MessageSquare className="h-10 w-10 text-zinc-800 mb-2" />
            <div className="text-xs font-semibold uppercase tracking-wider text-zinc-400">Tactical Intelligence Session</div>
            <p className="text-[11px] text-zinc-600 mt-1 max-w-[280px]">
              Query the system using English or Kannada. AI will instantly audit current dossiers, financial flows, and checkpost logs.
            </p>
          </div>
        )}

        {chatHistory.map((msg) => {
          const isUser = msg.role === "user";
          return (
            <div
              key={msg.id}
              className={`flex flex-col ${isUser ? "items-end" : "items-start"} animate-fadeIn`}
            >
              <div className="flex items-center gap-1 text-[10px] text-zinc-500 font-mono mb-1">
                <span>{isUser ? "Investigator ID-26" : "KSP Copilot"}</span>
                <span>•</span>
                <span>{msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
              </div>
              <div
                className={`p-3 rounded-lg max-w-[90%] border ${
                  isUser
                    ? "bg-bento-bg border-bento-border text-zinc-100 rounded-tr-none"
                    : "bg-bento-bg/40 border-bento-border text-zinc-300 rounded-tl-none relative"
                }`}
              >
                {!isUser && (
                  <div className="absolute top-2 right-2 flex items-center gap-1 text-[8px] text-zinc-600 font-mono">
                    <Sparkles className="h-2 w-2 text-amber-500" /> GEMINI SECURE
                  </div>
                )}
                <div className="space-y-1">
                  {renderMessageContent(msg.content)}
                </div>
              </div>
            </div>
          );
        })}

        {chatLoading && (
          <div className="flex flex-col items-start animate-pulse">
            <div className="text-[10px] text-zinc-500 font-mono mb-1">KSP Copilot</div>
            <div className="bg-bento-bg border border-bento-border p-3 rounded-lg rounded-tl-none text-xs text-zinc-500 flex items-center gap-2">
              <span className="w-1.5 h-1.5 bg-amber-500 rounded-full animate-ping"></span>
              <span>Auditing financial trails and forest logs...</span>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Suggestion Prompts */}
      {chatHistory.length === 0 && (
        <div className="mb-3">
          <span className="text-[10px] text-zinc-500 font-mono uppercase tracking-wider block mb-1.5">Suggested Action Prompts</span>
          <div className="grid grid-cols-2 gap-1.5">
            {suggestionPrompts.map((prompt, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => {
                  setUserInput(prompt.text);
                  onSendMessage(prompt.text);
                }}
                className="text-left text-[10px] bg-bento-bg hover:bg-bento-bg/80 text-zinc-300 border border-bento-border p-2.5 rounded-lg transition-colors truncate"
              >
                {prompt.label}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Input Form */}
      <form onSubmit={handleSubmit} className="mt-auto">
        <div className="flex items-center bg-bento-bg border border-bento-border rounded-lg overflow-hidden p-1 focus-within:border-slate-700">
          <input
            type="text"
            value={userInput}
            onChange={(e) => setUserInput(e.target.value)}
            disabled={chatLoading}
            placeholder="Ask AI Copilot (e.g., 'Summarize JP Nagar safehouse sightings'...)"
            className="flex-1 bg-transparent px-3 py-2 text-xs text-zinc-200 outline-none placeholder-zinc-600"
            id="ai-chat-input"
          />
          <button
            type="submit"
            disabled={chatLoading || !userInput.trim()}
            className="bg-amber-500 hover:bg-amber-600 disabled:bg-zinc-800 disabled:text-zinc-600 text-zinc-950 p-2 rounded-lg transition-all"
            id="ai-send-btn"
          >
            <Send className="h-3.5 w-3.5" />
          </button>
        </div>
      </form>
    </div>
  );
}
