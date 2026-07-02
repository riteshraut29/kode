import { student } from "@/lib/mock-data";
import { Card, ScoreRing, Pill, CTA, PageHeader } from "@/components/ui";

// Screen 2: Profile Analysis. Shows what the AI "understood" (mock).

export default function ProfileAnalysis() {
  return (
    <div>
      <PageHeader
        title="Profile Analysis"
        subtitle={`${student.name} · ${student.college} · ${student.year}`}
      />

      <Card className="mb-4 flex items-center gap-4">
        <ScoreRing value={student.careerReadiness} label="Career readiness" />
        <div>
          <p className="text-xs text-slate-500">Best-fit role</p>
          <p className="text-base font-semibold text-slate-900">{student.bestFitRole}</p>
          <p className="mt-2 text-xs text-slate-500">Goal</p>
          <p className="text-sm text-slate-700">{student.goal}</p>
        </div>
      </Card>

      <Card className="mb-4">
        <h2 className="mb-2 text-sm font-semibold text-slate-800">Strong skills</h2>
        <div className="flex flex-wrap gap-2">
          {student.strongSkills.map((s) => (
            <Pill key={s} tone="green">
              {s}
            </Pill>
          ))}
        </div>
      </Card>

      <Card className="mb-4">
        <h2 className="mb-2 text-sm font-semibold text-slate-800">Weak areas</h2>
        <div className="flex flex-wrap gap-2">
          {student.weakAreas.map((s) => (
            <Pill key={s} tone="red">
              {s}
            </Pill>
          ))}
        </div>
      </Card>

      <Card className="mb-4">
        <h2 className="mb-2 text-sm font-semibold text-slate-800">Project analysis</h2>
        <ul className="space-y-2">
          {student.projects.map((p) => (
            <li key={p.name} className="text-sm">
              <span className="font-medium text-slate-800">{p.name}</span>
              <span className="text-slate-500"> — {p.summary}</span>
            </li>
          ))}
        </ul>
      </Card>

      <Card className="mb-4">
        <h2 className="mb-2 text-sm font-semibold text-slate-800">Suitable roles</h2>
        <div className="flex flex-wrap gap-2">
          {student.suitableRoles.map((r) => (
            <Pill key={r}>{r}</Pill>
          ))}
        </div>
      </Card>

      <Card className="mb-4">
        <h2 className="mb-2 text-sm font-semibold text-slate-800">Gap analysis</h2>
        <p className="text-sm text-slate-600">{student.gapAnalysis}</p>
      </Card>

      <Card className="mb-6 bg-brand text-white">
        <p className="text-xs uppercase tracking-wide opacity-80">Shareable career card</p>
        <p className="mt-1 text-lg font-bold">{student.name}</p>
        <p className="text-sm opacity-90">
          {student.bestFitRole} · {student.careerReadiness}% ready
        </p>
      </Card>

      <CTA href="/dashboard">Go to Dashboard</CTA>
    </div>
  );
}
