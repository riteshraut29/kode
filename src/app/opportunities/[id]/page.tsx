import { notFound } from "next/navigation";
import { opportunities } from "@/lib/mock-data";
import { Card, Pill, CTA, PageHeader, ScoreRing } from "@/components/ui";

// Screen 5: Opportunity Detail / Fit Analysis.

export function generateStaticParams() {
  return opportunities.map((o) => ({ id: o.id }));
}

export default function OpportunityDetail({ params }: { params: { id: string } }) {
  const opp = opportunities.find((o) => o.id === params.id);
  if (!opp) notFound();

  return (
    <div>
      <PageHeader title={opp.title} subtitle={`${opp.company} · ${opp.location}`} />

      <Card className="mb-4 flex items-center gap-4">
        <ScoreRing value={opp.matchScore} label="Match score" />
        <div className="space-y-1">
          <Pill tone="slate">{opp.type}</Pill>
          <p className="text-sm font-medium text-slate-800">{opp.pay}</p>
          <p className="text-xs text-slate-500">Difficulty: {opp.difficulty}</p>
        </div>
      </Card>

      <Card className="mb-4">
        <h2 className="mb-2 text-sm font-semibold text-slate-800">Required skills</h2>
        <div className="flex flex-wrap gap-2">
          {opp.requiredSkills.map((s) => (
            <Pill key={s} tone="slate">
              {s}
            </Pill>
          ))}
        </div>
      </Card>

      <Card className="mb-4">
        <h2 className="mb-2 text-sm font-semibold text-slate-800">Your matching skills</h2>
        <div className="flex flex-wrap gap-2">
          {opp.matchingSkills.map((s) => (
            <Pill key={s} tone="green">
              ✓ {s}
            </Pill>
          ))}
        </div>
      </Card>

      <Card className="mb-4">
        <h2 className="mb-2 text-sm font-semibold text-slate-800">Missing skills</h2>
        <div className="flex flex-wrap gap-2">
          {opp.missingSkills.map((s) => (
            <Pill key={s} tone="red">
              {s}
            </Pill>
          ))}
        </div>
      </Card>

      <Card className="mb-6">
        <h2 className="mb-2 text-sm font-semibold text-slate-800">Why this fits you</h2>
        <p className="text-sm text-slate-600">{opp.explanation}</p>
      </Card>

      <div className="space-y-3">
        <CTA href="/resume">Build Resume</CTA>
        <CTA href="/course" variant="outline">
          Prepare
        </CTA>
        <CTA href="/interview" variant="outline">
          Mock Interview
        </CTA>
      </div>
    </div>
  );
}
