import { interview } from "@/lib/mock-data";
import { Card, Pill, CTA, PageHeader, ScoreRing } from "@/components/ui";

// Screen 8: Mock Interview. Static preview of a Q + feedback cycle.

export default function MockInterview() {
  return (
    <div>
      <PageHeader title="Mock Interview" subtitle={`Role: ${interview.role}`} />

      <Card className="mb-4">
        <p className="text-xs font-semibold uppercase tracking-wide text-brand">Question</p>
        <p className="mt-1 text-sm text-slate-700">{interview.question}</p>
      </Card>

      <Card className="mb-4">
        <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-500">Your answer</p>
        <textarea
          className="h-28 w-full resize-none rounded-lg border border-slate-200 bg-slate-50 p-3 text-sm text-slate-700 outline-none focus:border-brand"
          placeholder="Type your answer here..."
          defaultValue={interview.sampleAnswer}
        />
      </Card>

      <Card className="mb-4 flex items-center gap-4">
        <ScoreRing value={interview.score} label="Interview score" />
        <p className="text-sm text-slate-600">
          Good structure. Tighten your answer around edge cases to score higher.
        </p>
      </Card>

      <Card className="mb-4">
        <h2 className="mb-2 text-sm font-semibold text-slate-800">Strengths</h2>
        <ul className="space-y-1">
          {interview.strengths.map((s) => (
            <li key={s} className="text-sm text-emerald-700">
              ✓ {s}
            </li>
          ))}
        </ul>
      </Card>

      <Card className="mb-4">
        <h2 className="mb-2 text-sm font-semibold text-slate-800">Weaknesses</h2>
        <ul className="space-y-1">
          {interview.weaknesses.map((w) => (
            <li key={w} className="text-sm text-rose-700">
              ✗ {w}
            </li>
          ))}
        </ul>
      </Card>

      <Card className="mb-6">
        <div className="mb-2 flex items-center gap-2">
          <Pill tone="brand">Improved answer</Pill>
        </div>
        <p className="text-sm text-slate-600">{interview.improvedAnswer}</p>
      </Card>

      <CTA href="/progress">See My Progress</CTA>
    </div>
  );
}
