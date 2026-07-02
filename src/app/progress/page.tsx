import { progress } from "@/lib/mock-data";
import { Card, ScoreRing, PageHeader } from "@/components/ui";

// Screen 9: Progress. Tracks the student journey.

const metrics = [
  { label: "Applications tracked", value: progress.applicationsTracked },
  { label: "Prep streak", value: `${progress.prepStreakDays} days` },
  { label: "Completed modules", value: `${progress.completedModules}/${progress.totalModules}` },
  { label: "Mock interview", value: `${progress.mockInterviewScore}%` },
];

export default function Progress() {
  return (
    <div>
      <PageHeader title="Your Progress" subtitle="Keep the streak going." />

      <Card className="mb-4 flex flex-col items-center py-6">
        <ScoreRing value={progress.applicationReadiness} label="Application readiness" />
      </Card>

      <div className="mb-4 grid grid-cols-2 gap-3">
        {metrics.map((m) => (
          <Card key={m.label} className="text-center">
            <p className="text-2xl font-bold text-slate-900">{m.value}</p>
            <p className="text-xs text-slate-500">{m.label}</p>
          </Card>
        ))}
      </div>

      <Card className="bg-brand text-white">
        <p className="text-xs uppercase tracking-wide opacity-80">Shareable progress card</p>
        <p className="mt-1 text-lg font-bold">
          {progress.applicationReadiness}% ready to apply 🚀
        </p>
        <p className="text-sm opacity-90">
          {progress.completedModules} modules done · {progress.prepStreakDays}-day streak
        </p>
      </Card>
    </div>
  );
}
