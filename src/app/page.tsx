"use client";

import { useState, useEffect } from "react";
import SuggestionCard from "@/components/SuggestionCard";
import ResumePreview from "@/components/ResumePreview";
import { formatMarkdown } from "@/utils/formatMarkdown";

interface Suggestion {
  original_bullet: string;
  suggested_bullet: string;
  alignment_reason: string;
  matched_keywords: string[];
  fidelity_flag: "high" | "medium" | "low";
  isAccepted?: boolean;
}

export default function Home() {
  const [resume, setResume] = useState("");
  const [jd, setJd] = useState("");
  const [analyzing, setAnalyzing] = useState(false);
  const [isFinalized, setIsFinalized] = useState(false);
  const [suggestions, setSuggestions] = useState<Suggestion[]>([]);
  const [keywords, setKeywords] = useState<string[]>([]);
  const [showCopied, setShowCopied] = useState(false);

  // Load from localStorage on mount
  useEffect(() => {
    const savedResume = localStorage.getItem("ra_resume_text");
    const savedJd = localStorage.getItem("ra_jd_text");
    const savedSuggestions = localStorage.getItem("ra_suggestions_v1");
    
    if (savedResume) setResume(savedResume);
    if (savedJd) setJd(savedJd);
    if (savedSuggestions) {
      try {
        setSuggestions(JSON.parse(savedSuggestions));
      } catch (e) {
        console.error("Failed to restore suggestions", e);
      }
    }
  }, []);

  // Sync to localStorage
  useEffect(() => {
    if (suggestions.length > 0) {
      localStorage.setItem("ra_suggestions_v1", JSON.stringify(suggestions));
    }
  }, [suggestions]);

  const handleResumeChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const value = e.target.value;
    setResume(value);
    localStorage.setItem("ra_resume_text", value);
  };

  const handleJdChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const value = e.target.value;
    setJd(value);
    localStorage.setItem("ra_jd_text", value);
  };

  const handleAnalyze = async () => {
    try {
      setAnalyzing(true);
      const res = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ resume, jd }),
      });

      if (!res.ok) throw new Error("Failed to analyze resume.");

      const data = await res.json();
      setSuggestions(data.rewrites || []);
      setKeywords(data.analysis?.keywords || []);
    } catch (error: any) {
      console.error(error);
      alert("Error: " + error.message);
    } finally {
      setAnalyzing(false);
    }
  };

  const handleAcceptSuggestion = (index: number, updatedText: string) => {
    setSuggestions((prev) => {
      const next = [...prev];
      next[index] = { ...next[index], suggested_bullet: updatedText, isAccepted: true };
      return next;
    });
  };

  const handleDismissSuggestion = (index: number) => {
    setSuggestions((prev) => {
      const next = [...prev];
      next[index] = { ...next[index], isAccepted: false };
      return next;
    });
  };

  const getFinalText = () => {
    const lines = resume.split("\n");
    const finalLines = lines.map((line) => {
      const trimmedLine = line.trim();
      const match = suggestions.find(
        (s) => s.isAccepted && (s.original_bullet.trim() === trimmedLine || trimmedLine.includes(s.original_bullet.trim()))
      );
      return match ? match.suggested_bullet : line;
    });
    return formatMarkdown(finalLines.join("\n"));
  };

  const handleDownload = () => {
    const text = getFinalText();
    const blob = new Blob([text], { type: "text/markdown" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "tailored-resume.md";
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleCopy = () => {
    const text = getFinalText();
    navigator.clipboard.writeText(text);
    setShowCopied(true);
    setTimeout(() => setShowCopied(false), 2000);
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900 border-t-4 border-indigo-600">
      <header className="border-b bg-white py-4 shadow-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 flex items-center justify-between">
          <div className="flex items-center gap-2 group cursor-pointer" onClick={() => setIsFinalized(false)}>
            <div className="bg-indigo-600 p-1.5 rounded-lg group-hover:rotate-12 transition-transform">
              <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h1 className="text-xl font-black tracking-tighter text-slate-800">RESUME ALIGNER</h1>
          </div>
          
          {suggestions.length > 0 && !isFinalized && (
             <button
              onClick={() => setIsFinalized(true)}
              className="px-6 py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-full shadow-lg transition-all"
             >
              Finalize & Export
             </button>
          )}

          {isFinalized && (
             <button
              onClick={() => setIsFinalized(false)}
              className="px-6 py-2 bg-white border border-slate-200 text-indigo-600 hover:bg-indigo-50 font-bold rounded-full transition-all"
             >
              Back to Edits
             </button>
          )}
        </div>
      </header>

      <main className="container mx-auto py-8 lg:py-12 px-4 max-w-[1400px]">
        {!isFinalized ? (
          suggestions.length === 0 ? (
            /* Input Phase Layout */
            <div className="max-w-6xl mx-auto flex flex-col gap-8 animate-in fade-in duration-700">
              <div className="text-center">
                <h2 className="text-4xl font-extrabold text-slate-800 tracking-tight leading-none mb-3">Optimize for Impact.</h2>
                <p className="text-lg text-slate-500 font-medium">Align your career story with any job description instantly.</p>
              </div>
              
              <div className="flex flex-col md:flex-row gap-8 min-h-[500px]">
                <div className="flex-1 flex flex-col group">
                  <label className="text-xs font-bold text-slate-400 uppercase mb-2 tracking-widest px-1">Original Resume</label>
                  <textarea
                    className="flex-1 p-6 border-2 border-slate-200 rounded-3xl shadow-lg shadow-slate-100 focus:ring-4 focus:ring-indigo-100 focus:border-indigo-500 outline-none resize-none font-mono text-sm leading-8 bg-white transition-all group-hover:border-slate-300"
                    placeholder="Paste your original resume bullets or full text here..."
                    value={resume}
                    onChange={handleResumeChange}
                  />
                </div>

                <div className="flex-1 flex flex-col group">
                  <label className="text-xs font-bold text-slate-400 uppercase mb-2 tracking-widest px-1">Job Description</label>
                  <textarea
                    className="flex-1 p-6 border-2 border-slate-200 rounded-3xl shadow-lg shadow-slate-100 focus:ring-4 focus:ring-indigo-100 focus:border-indigo-500 outline-none resize-none font-mono text-sm leading-8 bg-white transition-all group-hover:border-slate-300"
                    placeholder="Paste the Job Description to target..."
                    value={jd}
                    onChange={handleJdChange}
                  />
                </div>
              </div>

              <div className="flex justify-center pt-4">
                 <button
                  className={`px-16 py-5 bg-indigo-600 hover:bg-indigo-700 text-white font-black text-xl rounded-full shadow-2xl shadow-indigo-100 transform active:scale-95 transition-all flex items-center gap-4 disabled:opacity-50`}
                  disabled={!resume || !jd || analyzing}
                  onClick={handleAnalyze}
                >
                  {analyzing ? (
                    <>
                      <svg className="animate-spin h-6 w-6 text-white" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      CRUNCHING...
                    </>
                  ) : (
                    "TAILOR RESUME"
                  )}
                </button>
              </div>
            </div>
          ) : (
            /* Alignment Review Phase Layout */
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start animate-in zoom-in-95 duration-500">
              <div className="space-y-8 pb-32">
                <div className="flex justify-between items-center bg-white p-6 border-b border-indigo-100 rounded-2xl shadow-sm">
                  <div>
                    <h2 className="text-2xl font-black text-slate-800 tracking-tighter">Alignment Flow</h2>
                    <p className="text-sm font-medium text-slate-400">Review AI-driven improvements.</p>
                  </div>
                   <button
                    onClick={() => { if(confirm("Discard suggestions and return to inputs?")) setSuggestions([]) }}
                    className="px-4 py-2 text-xs font-bold text-rose-500 bg-rose-50 rounded-lg hover:bg-rose-100 transition-colors uppercase border border-rose-100"
                  >
                    Reset Flow
                  </button>
                </div>

                {keywords.length > 0 && (
                  <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
                     <h3 className="text-[10px] uppercase font-bold text-slate-400 tracking-[.2em] mb-4">Focus Keywords</h3>
                     <div className="flex gap-2 flex-wrap">
                        {keywords.slice(0, 10).map((kw) => (
                          <span key={kw} className="px-3 py-1 bg-indigo-50 text-indigo-600 rounded-lg text-xs font-bold font-mono">
                            {kw}
                          </span>
                        ))}
                     </div>
                  </div>
                )}

                <div className="space-y-6">
                  {suggestions.map((item, i) => (
                    <SuggestionCard
                      key={i}
                      suggestion={item}
                      onAccept={(updated) => handleAcceptSuggestion(i, updated)}
                      onDismiss={() => handleDismissSuggestion(i)}
                    />
                  ))}
                </div>
              </div>

              <div className="sticky top-24">
                 <ResumePreview 
                  resumeText={resume} 
                  acceptedSuggestions={suggestions} 
                />
              </div>
            </div>
          )
        ) : (
          /* Final Export View */
          <div className="max-w-4xl mx-auto flex flex-col gap-8 animate-in slide-in-from-bottom-8 duration-700">
             <div className="text-center">
                <h2 className="text-4xl font-black tracking-tight text-slate-900 mb-2">Ready to Impress.</h2>
                <p className="text-slate-500 font-medium">Your tailored resume is finalized and ready for export.</p>
             </div>

             <div className="flex justify-center gap-4">
                <button 
                  onClick={handleDownload}
                  className="px-8 py-3 bg-indigo-600 text-white font-bold rounded-xl shadow-xl hover:bg-indigo-700 active:scale-95 transition-all flex items-center gap-2"
                >
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                  </svg>
                  Download .md
                </button>
                <button 
                   onClick={handleCopy}
                   className={`px-8 py-3 font-bold rounded-xl shadow-xl transition-all flex items-center gap-2 ${
                     showCopied ? "bg-emerald-500 text-white shadow-emerald-200" : "bg-white border border-slate-200 text-slate-700 hover:bg-slate-50"
                   }`}
                >
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2m-3 8h3m-3 4h3m-6-4h.01M9 16h.01" />
                  </svg>
                  {showCopied ? "Copied!" : "Copy Markdown"}
                </button>
             </div>

             <div className="max-w-3xl mx-auto w-full">
                <ResumePreview 
                  resumeText={resume} 
                  acceptedSuggestions={suggestions} 
                />
             </div>
          </div>
        )}
      </main>
      
      {/* Success Toast */}
      {showCopied && (
        <div className="fixed bottom-12 left-1/2 -translate-x-1/2 bg-slate-900 shadow-2xl text-white px-8 py-3 rounded-full font-bold animate-in fade-in slide-in-from-bottom-8">
           Markdown copied to clipboard! 📋
        </div>
      )}
    </div>
  );
}
