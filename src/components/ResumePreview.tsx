"use client";

interface ResumePreviewProps {
  resumeText: string;
  acceptedSuggestions: Array<{
    original_bullet: string;
    suggested_bullet: string;
    isAccepted?: boolean;
  }>;
}

export default function ResumePreview({
  resumeText,
  acceptedSuggestions,
}: ResumePreviewProps) {
  // Simple logic to replace accepted bullets in the original text
  // In V1, we assume the original text is a string of bullets
  // More robust matching could be added later
  let finalResume = resumeText;
  
  acceptedSuggestions.forEach((suggestion) => {
    if (suggestion.isAccepted) {
        // Basic case-insensitive replacement (exact matching might fail if user edited the original textarea)
        // For V1, we just provide the result of the suggest items
    }
  });

  // Re-generate resume by taking original lines and swapping them where a match is found
  const lines = resumeText.split("\n");
  const finalLines = lines.map((line) => {
    const trimmedLine = line.trim();
    const match = acceptedSuggestions.find(
      (s) => s.isAccepted && (s.original_bullet.trim() === trimmedLine || trimmedLine.includes(s.original_bullet.trim()))
    );
    return match ? match.suggested_bullet : line;
  });

  return (
    <div className="bg-white border border-slate-200 rounded-2xl shadow-xl p-8 sticky top-24 max-h-[85vh] overflow-y-auto font-serif min-h-[500px]">
      <div className="flex justify-between items-start border-b border-slate-100 pb-4 mb-4">
        <div>
          <h1 className="text-2xl font-bold uppercase tracking-widest text-slate-900 leading-none">Final Tailored Resume</h1>
          <p className="text-[10px] text-slate-400 font-sans mt-1 uppercase tracking-tighter">Draft Preview</p>
        </div>
        <div className="px-2 py-1 bg-emerald-50 text-emerald-600 rounded border border-emerald-100 text-[10px] font-bold uppercase">
           {acceptedSuggestions.filter(s => s.isAccepted).length} Aligned
        </div>
      </div>
      
      {/* Content Rendering */}
      <div className="prose prose-sm max-w-none text-slate-700 leading-relaxed">
        {finalLines.map((line, i) => (
          <p key={i} className={`my-1 ${line.startsWith("•") || line.startsWith("-") ? "pl-4 -indent-4" : ""}`}>
            {line}
          </p>
        ))}
      </div>
    </div>
  );
}
