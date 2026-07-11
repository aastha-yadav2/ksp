import React, { useState } from "react";
import { CaseNote } from "../types";
import { FileText, Plus, User, Clock, ShieldCheck } from "lucide-react";

interface CaseNotesProps {
  notes: CaseNote[];
  onAddNote: (content: string) => void;
  activeCaseId: string;
}

export default function CaseNotes({
  notes,
  onAddNote,
  activeCaseId
}: CaseNotesProps) {
  const [newNoteText, setNewNoteText] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newNoteText.trim()) return;
    onAddNote(newNoteText);
    setNewNoteText("");
  };

  const filteredNotes = notes.filter((n) => n.caseId === activeCaseId);

  return (
    <div className="bg-bento-card border border-bento-border rounded-xl p-4 shadow-2xl flex flex-col h-full relative overflow-hidden" id="case-notes-container">
      {/* Header section */}
      <div className="flex items-center justify-between mb-4 pb-2 border-b border-bento-border" id="notes-header">
        <div className="flex items-center gap-2">
          <FileText className="h-5 w-5 text-zinc-400" />
          <h2 className="text-sm font-semibold tracking-wider text-zinc-100 uppercase">
            Investigator Logs & Dossier Notes
          </h2>
        </div>
        <span className="text-[10px] bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 rounded text-emerald-400 font-mono flex items-center gap-1">
          <ShieldCheck className="h-3 w-3" /> VERIFIED LOGS
        </span>
      </div>

      {/* Timeline notes stream */}
      <div className="flex-1 overflow-y-auto space-y-4 pr-1 mb-4" style={{ maxHeight: "300px" }}>
        {filteredNotes.length === 0 ? (
          <div className="text-center py-8 text-zinc-600 text-xs font-mono">
            No notes logged yet for this dossier.
          </div>
        ) : (
          filteredNotes.map((note) => (
            <div key={note.id} className="relative pl-6 pb-2 border-l border-bento-border last:border-0 last:pb-0 group">
              {/* Timeline marker */}
              <div className="absolute left-[-4.5px] top-1 w-2 h-2 rounded-full bg-slate-700 group-hover:bg-amber-400 transition-colors"></div>

              {/* Note card */}
              <div className="bg-bento-bg/40 border border-bento-border/60 rounded-lg p-3 text-xs text-zinc-300">
                <div className="flex items-center justify-between mb-1 text-[10px] text-zinc-500 font-mono">
                  <span className="flex items-center gap-1">
                    <User className="h-3 w-3" /> {note.author}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock className="h-3 w-3" /> {new Date(note.date).toLocaleString()}
                  </span>
                </div>
                <p className="leading-relaxed font-sans">{note.content}</p>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Log Note Form */}
      <form onSubmit={handleSubmit} className="mt-auto border-t border-bento-border pt-3">
        <div className="flex flex-col gap-2">
          <textarea
            value={newNoteText}
            onChange={(e) => setNewNoteText(e.target.value)}
            placeholder="Log details of highway sighting, satellite pings, or financial trace..."
            rows={2}
            className="w-full bg-bento-bg border border-bento-border p-2.5 rounded-lg text-xs text-zinc-200 outline-none focus:border-slate-700 font-sans"
            id="note-textarea"
          ></textarea>
          <button
            type="submit"
            disabled={!newNoteText.trim()}
            className="self-end flex items-center gap-1 bg-bento-bg border border-bento-border hover:bg-bento-bg/80 disabled:bg-bento-card disabled:border-bento-border disabled:text-zinc-700 text-zinc-200 font-semibold px-3 py-1.5 rounded-lg text-xs transition-colors"
            id="log-note-btn"
          >
            <Plus className="h-3.5 w-3.5" /> Log Note
          </button>
        </div>
      </form>
    </div>
  );
}
