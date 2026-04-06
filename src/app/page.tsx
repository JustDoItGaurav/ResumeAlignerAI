"use client";

import { useState, useEffect } from "react";

export default function Home() {
  const [resume, setResume] = useState("");
  const [jd, setJd] = useState("");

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

  return (
    <div className="min-h-screen bg-gray-50 font-sans text-slate-900">
      <header className="border-b bg-white py-4 shadow-sm sticky top-0 z-10">
        <div className="container mx-auto px-4 flex items-center justify-between">
          <h1 className="text-xl font-bold tracking-tight text-indigo-600">Resume Aligner</h1>
          <p className="text-sm text-slate-500 font-medium italic">Expertly tailored, one bullet at a time.</p>
        </div>
      </header>

      <main className="container mx-auto py-8 px-4 h-[calc(100vh-64px)] flex flex-col">
        <div className="text-center mb-8 shrink-0">
          <h2 className="text-3xl font-extrabold text-slate-900 sm:text-4xl">
            Align your experience.
          </h2>
          <p className="mt-2 text-md text-slate-600">
            Paste your resume and the job description below to start.
          </p>
        </div>

        <div className="flex-1 flex gap-6 min-h-0">
          {/* Resume Section */}
          <section className="flex-1 flex flex-col">
            <h3 className="text-lg font-semibold mb-3 flex justify-between items-center">
              Generic Resume
              <span className="text-xs font-normal text-slate-500">{resume.length} characters</span>
            </h3>
            <textarea
              className="flex-1 p-4 border border-slate-200 rounded-xl shadow-inner focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none resize-none font-mono text-sm leading-relaxed"
              placeholder="Paste your original resume text here..."
              value={resume}
              onChange={handleResumeChange}
            />
          </section>

          {/* JD Section */}
          <section className="flex-1 flex flex-col">
            <h3 className="text-lg font-semibold mb-3 flex justify-between items-center">
              Job Description
              <span className="text-xs font-normal text-slate-500">{jd.length} characters</span>
            </h3>
            <textarea
              className="flex-1 p-4 border border-slate-200 rounded-xl shadow-inner focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none resize-none font-mono text-sm leading-relaxed"
              placeholder="Paste the target job description here..."
              value={jd}
              onChange={handleJdChange}
            />
          </section>
        </div>

        <div className="mt-8 flex justify-center shrink-0">
          <button
            className="px-8 py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-lg shadow-lg active:transform active:scale-95 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            disabled={!resume || !jd}
            onClick={() => alert("Analysis flow (Phase 2) coming soon!")}
          >
            Analyze Alignment
          </button>
        </div>
      </main>
    </div>
  );
}
