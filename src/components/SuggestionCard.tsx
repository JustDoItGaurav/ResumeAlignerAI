"use client";

import { useState, useEffect } from "react";

interface Suggestion {
  original_bullet: string;
  suggested_bullet: string;
  alignment_reason: string;
  matched_keywords: string[];
  fidelity_flag: "high" | "medium" | "low";
  isAccepted?: boolean;
}

interface SuggestionCardProps {
  suggestion: Suggestion;
  onAccept: (updatedText: string) => void;
  onDismiss: () => void;
}

export default function SuggestionCard({
  suggestion,
  onAccept,
  onDismiss,
}: SuggestionCardProps) {
  const [editText, setEditText] = useState(suggestion.suggested_bullet);
  const [isEditing, setIsEditing] = useState(false);

  // Sync edits if the parent suggestion changes (rare but possible)
  useEffect(() => {
    setEditText(suggestion.suggested_bullet);
  }, [suggestion.suggested_bullet]);

  const fidelityColors = {
    high: "bg-emerald-100 text-emerald-700 border-emerald-200",
    medium: "bg-amber-100 text-amber-700 border-amber-200",
    low: "bg-rose-100 text-rose-700 border-rose-200",
  };

  return (
    <div
      className={`p-5 rounded-2xl border bg-white shadow-sm transition-all duration-300 ${
        suggestion.isAccepted ? "border-indigo-500 ring-2 ring-indigo-50" : "border-slate-200 hover:border-indigo-200"
      }`}
    >
      <div className="flex justify-between items-start mb-4">
        <div className="flex gap-2 flex-wrap">
          <span
            className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider border ${
              fidelityColors[suggestion.fidelity_flag]
            }`}
          >
            Fidelity: {suggestion.fidelity_flag}
          </span>
          {suggestion.matched_keywords.map((kw) => (
            <span
              key={kw}
              className="px-2 py-0.5 bg-slate-50 text-slate-500 border border-slate-100 rounded-full text-[10px] font-mono"
            >
              #{kw}
            </span>
          ))}
        </div>
        
        <div className="flex gap-2">
           <button 
            onClick={onDismiss}
            className="text-slate-400 hover:text-rose-500 transition-colors"
            title="Dismiss Suggestion"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
      </div>

      <div className="space-y-4">
        {/* Original Bullet */}
        <div className="bg-slate-50 p-3 rounded-lg border border-slate-100 italic relative overflow-hidden group">
          <div className="absolute top-0 right-0 px-2 py-0.5 bg-slate-200 text-[8px] font-bold text-slate-500 uppercase rounded-bl-lg">Original</div>
          <p className="text-xs text-slate-500 pr-8">{suggestion.original_bullet}</p>
        </div>

        {/* Suggested Bullet */}
        <div className="relative group">
           <div className="absolute top-0 right-0 px-2 py-0.5 bg-indigo-100 text-[8px] font-bold text-indigo-600 uppercase rounded-bl-lg">Tailored</div>
           <textarea
            className={`w-full p-3 pr-8 rounded-lg border focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none text-sm leading-relaxed min-h-[80px] bg-white transition-all ${
              isEditing ? "border-indigo-300" : "border-slate-200"
            }`}
             value={editText}
             onChange={(e) => {
               setEditText(e.target.value);
               setIsEditing(true);
             }}
             onBlur={() => setIsEditing(false)}
             placeholder="Suggested bullet text..."
           />
        </div>

        <p className="text-[11px] text-slate-400 leading-normal bg-blue-50/50 p-2 rounded border border-blue-50">
          <span className="font-bold text-blue-600 uppercase text-[9px] mr-1">Coach Insight:</span>
          {suggestion.alignment_reason}
        </p>

        <div className="flex justify-end gap-3 pt-2">
          <button
            onClick={() => onAccept(editText)}
            className={`px-4 py-2 rounded-lg text-xs font-bold transition-all ${
              suggestion.isAccepted 
                ? "bg-indigo-50 text-indigo-600 border border-indigo-200 hover:bg-white" 
                : "bg-indigo-600 text-white shadow-lg shadow-indigo-100 hover:bg-indigo-700 active:transform active:scale-95"
            }`}
          >
            {suggestion.isAccepted ? "Update Alignment" : "Accept Suggestion"}
          </button>
        </div>
      </div>
    </div>
  );
}
