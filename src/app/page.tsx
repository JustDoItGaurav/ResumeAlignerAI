export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50 font-sans text-slate-900">
      <header className="border-b bg-white py-4 shadow-sm">
        <div className="container mx-auto px-4 flex items-center justify-between">
          <h1 className="text-xl font-bold tracking-tight text-indigo-600">Resume Aligner</h1>
          <p className="text-sm text-slate-500 font-medium italic">Expertly tailored, one bullet at a time.</p>
        </div>
      </header>

      <main className="container mx-auto py-8 px-4">
        <div className="max-w-4xl mx-auto text-center mb-12">
          <h2 className="text-3xl font-extrabold text-slate-900 sm:text-4xl">
            Align your experience with the job of your dreams.
          </h2>
          <p className="mt-4 text-lg text-slate-600">
            Paste your resume and the job description below to start the transformation.
          </p>
        </div>

        {/* Content will go here in Plan 1.2 */}
        <div className="bg-white rounded-xl shadow-md p-12 text-center border-2 border-dashed border-slate-200">
          <p className="text-slate-400">Loading editor...</p>
        </div>
      </main>
    </div>
  );
}
