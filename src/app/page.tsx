"use client";

import { useState, useEffect } from "react";

export default function Home() {
  const [resume, setResume] = useState("");
  const [jd, setJd] = useState("");
  const [analyzing, setAnalyzing] = useState(false);
  const [results, setResults] = useState<any>(null);

  // Load from localStorage on mount
  useEffect(() => {
    const savedResume = localStorage.getItem("ra_resume_text");
    const savedJd = localStorage.getItem("ra_jd_text");
    if (savedResume) setResume(savedResume);
    if (savedJd) setJd(savedJd);
  }, []);

  // Sync to localStorage on change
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
      console.log("Analysis Result:", data);
      setResults(data);
      // alert("Analysis complete! (Results logged to console)");
    } catch (error: any) {
      console.error(error);
      alert("Error during analysis: " + error.message + ". Make sure your API key is configured in .env.local.");
    } finally {
      setAnalyzing(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 font-sans text-slate-900">
      <header className="border-b bg-white py-4 shadow-sm sticky top-0 z-10">
        <div className="container mx-auto px-4 flex items-center justify-between">
          <h1 className="text-xl font-bold tracking-tight text-indigo-600">Resume Aligner</h1>
          <p className="text-sm text-slate-500 font-medium italic">Expertly tailored, one bullet at a time.</p>
        </div>
      </header>

      <main className="container mx-auto py-8 px-4 flex flex-col gap-8">
        <div className="text-center shrink-0">
          <h2 className="text-3xl font-extrabold text-slate-900">
            Align your experience.
          </h2>
          <p className="mt-2 text-md text-slate-600">
            Paste your resume and the job description below to start.
          </p>
        </div>

        <div className="flex-1 flex flex-col md:flex-row gap-6 min-h-[400px]">
          {/* Resume Section */}
          <section className="flex-1 flex flex-col">
            <h3 className="text-lg font-semibold mb-3 flex justify-between items-center text-slate-700">
              Generic Resume
              <span className="text-xs font-normal text-slate-400 font-mono">{resume.length} chars</span>
            </h3>
            <textarea
              className="flex-1 p-4 border border-slate-200 rounded-xl shadow-inner focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none resize-none font-mono text-sm leading-relaxed bg-white"
              placeholder="Paste your original resume text here..."
              value={resume}
              onChange={handleResumeChange}
            />
          </section>

          {/* JD Section */}
          <section className="flex-1 flex flex-col">
            <h3 className="text-lg font-semibold mb-3 flex justify-between items-center text-slate-700">
              Job Description
              <span className="text-xs font-normal text-slate-400 font-mono">{jd.length} chars</span>
            </h3>
            <textarea
              className="flex-1 p-4 border border-slate-200 rounded-xl shadow-inner focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none resize-none font-mono text-sm leading-relaxed bg-white"
              placeholder="Paste the target job description here..."
              value={jd}
              onChange={handleJdChange}
            />
          </section>
        </div>

        <div className="flex justify-center shrink-0 pt-4">
          <button
            className={`px-12 py-4 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl shadow-xl transform active:scale-95 transition-all flex items-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed`}
            disabled={!resume || !jd || analyzing}
            onClick={handleAnalyze}
          >
            {analyzing ? (
              <>
                <svg className="animate-spin h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Analyzing Experience...
              </>
            ) : (
              "Tailor My Resume"
            )}
          </button>
        </div>

        {/* Placeholder for Results - To be expanded in Phase 3 */}
        {results && (
          <div className="mt-8 p-6 bg-slate-100 border border-slate-200 rounded-2xl animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-xl font-bold text-slate-800">Alignment Insights</h3>
              <span className="px-3 py-1 bg-indigo-100 text-indigo-700 rounded-full text-xs font-bold uppercase tracking-wider">
                {results.rewrites?.length || 0} Suggestions
              </span>
            </div>
            
            {/* Display first 3 top keywords as a teaser */}
            {results.analysis?.keywords && (
              <div className="flex gap-2 mb-6 flex-wrap">
                {results.analysis.keywords.slice(0, 5).map((kw: string, i: number) => (
                  <span key={kw} className="px-3 py-1 bg-white border border-slate-200 rounded-lg text-sm text-slate-600 font-medium font-mono">
                    #{kw}
                  </span>
                ))}
              </div>
            )}
            
            <p className="text-sm text-slate-500 italic">
              AI brain integration successful. Move to Phase 3 to interactively review and finalize these suggestions.
            </p>
          </div>
        )}
      </main>
    </div>
  );
}
