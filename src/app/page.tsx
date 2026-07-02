import { CTA } from "@/components/ui";

// Screen 1: Quick Start (landing). No forced onboarding.

export default function QuickStart() {
  return (
    <div className="flex min-h-[80vh] flex-col justify-center">
      <div className="mb-8 text-center">
        <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-brand text-2xl">
          🎯
        </div>
        <h1 className="text-2xl font-bold text-slate-900">Career Companion</h1>
        <p className="mt-2 text-sm text-slate-500">
          Your AI elder-brother for internships, resumes, and interviews.
        </p>
      </div>

      <div className="space-y-3">
        <button className="flex w-full items-center gap-3 rounded-xl border border-slate-200 bg-white p-4 text-left text-sm font-medium text-slate-700">
          <span className="text-xl">📄</span> Upload your resume
        </button>
        <button className="flex w-full items-center gap-3 rounded-xl border border-slate-200 bg-white p-4 text-left text-sm font-medium text-slate-700">
          <span className="text-xl">🔗</span> Add LinkedIn URL
        </button>
        <button className="flex w-full items-center gap-3 rounded-xl border border-slate-200 bg-white p-4 text-left text-sm font-medium text-slate-700">
          <span className="text-xl">🐙</span> Add GitHub URL
        </button>
        <button className="flex w-full items-center gap-3 rounded-xl border border-slate-200 bg-white p-4 text-left text-sm font-medium text-slate-700">
          <span className="text-xl">✍️</span> Answer 5 quick questions
        </button>
      </div>

      <div className="mt-8">
        <CTA href="/profile-analysis">Analyze My Profile</CTA>
        <p className="mt-3 text-center text-xs text-slate-400">
          Takes under a minute. No account needed to explore.
        </p>
      </div>
    </div>
  );
}
