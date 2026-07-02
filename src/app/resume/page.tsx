import { resume } from "@/lib/mock-data";
import { Card, Pill, CTA, PageHeader } from "@/components/ui";

// Screen 6: ATS Resume Builder.

export default function ResumeBuilder() {
  return (
    <div>
      <PageHeader title="ATS Resume Builder" subtitle="Tailored for: Frontend Developer Intern @ NovaLearn" />

      <div className="mb-4 grid grid-cols-2 gap-3">
        <Card className="text-center">
          <p className="text-xs text-slate-500">ATS score before</p>
          <p className="text-3xl font-bold text-rose-500">{resume.atsScoreBefore}</p>
        </Card>
        <Card className="text-center">
          <p className="text-xs text-slate-500">ATS score after</p>
          <p className="text-3xl font-bold text-emerald-500">{resume.atsScoreAfter}</p>
        </Card>
      </div>

      <Card className="mb-4">
        <h2 className="mb-2 text-sm font-semibold text-slate-800">Keywords added</h2>
        <div className="flex flex-wrap gap-2">
          {resume.keywordsAdded.map((k) => (
            <Pill key={k} tone="green">
              + {k}
            </Pill>
          ))}
        </div>
      </Card>

      <Card className="mb-4">
        <h2 className="mb-2 text-sm font-semibold text-slate-800">AI edits made</h2>
        <ul className="list-disc space-y-1 pl-5 text-sm text-slate-600">
          {resume.editsMade.map((e) => (
            <li key={e}>{e}</li>
          ))}
        </ul>
      </Card>

      <Card className="mb-6">
        <h2 className="mb-2 text-sm font-semibold text-slate-800">Resume preview</h2>
        <pre className="overflow-x-auto whitespace-pre-wrap rounded-lg bg-slate-50 p-3 text-xs leading-relaxed text-slate-700">
          {resume.preview}
        </pre>
      </Card>

      <div className="space-y-3">
        <CTA href="/dashboard">Download Resume</CTA>
        <CTA href="/progress" variant="outline">
          Share Improvement Card
        </CTA>
      </div>
    </div>
  );
}
