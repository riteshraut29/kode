import Link from "next/link";
import { opportunities } from "@/lib/mock-data";
import { Card, Pill, PageHeader } from "@/components/ui";

// Screen 4: Opportunity Finder. Lists matched opportunities.

export default function OpportunityFinder() {
  return (
    <div>
      <PageHeader title="Opportunities" subtitle="Internships, jobs and freelance gigs matched to you." />

      <div className="space-y-3">
        {opportunities.map((o) => (
          <Link key={o.id} href={`/opportunities/${o.id}`}>
            <Card className="mb-3">
              <div className="flex items-start justify-between">
                <div>
                  <h2 className="text-base font-semibold text-slate-900">{o.title}</h2>
                  <p className="text-xs text-slate-500">
                    {o.company} · {o.location}
                  </p>
                </div>
                <span className="rounded-lg bg-brand-light px-2 py-1 text-sm font-bold text-brand-dark">
                  {o.matchScore}%
                </span>
              </div>

              <div className="mt-2 flex flex-wrap items-center gap-2">
                <Pill tone="slate">{o.type}</Pill>
                <Pill tone="green">{o.pay}</Pill>
              </div>

              <div className="mt-3">
                <p className="text-xs text-slate-400">Required skills</p>
                <div className="mt-1 flex flex-wrap gap-1.5">
                  {o.requiredSkills.map((s) => (
                    <span key={s} className="rounded-md bg-slate-100 px-2 py-0.5 text-xs text-slate-600">
                      {s}
                    </span>
                  ))}
                </div>
              </div>

              <p className="mt-3 text-right text-sm font-semibold text-brand">View Fit →</p>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
