import Link from "next/link";
import { dashboard, student } from "@/lib/mock-data";
import { Card, Pill, PageHeader } from "@/components/ui";

// Screen 3: Dashboard. Main home after profile analysis.

const stats = [
  { label: "Profile score", value: `${dashboard.profileScore}%`, href: "/profile-analysis" },
  { label: "Matched jobs", value: dashboard.matchedOpportunities, href: "/opportunities" },
  { label: "Resume score", value: `${dashboard.latestResumeScore}%`, href: "/resume" },
  { label: "Interview score", value: `${dashboard.mockInterviewScore}%`, href: "/interview" },
];

export default function Dashboard() {
  return (
    <div>
      <PageHeader title={`Hi, ${student.name.split(" ")[0]} 👋`} subtitle="Here's your career at a glance." />

      <div className="mb-4 grid grid-cols-2 gap-3">
        {stats.map((s) => (
          <Link key={s.label} href={s.href}>
            <Card className="h-full">
              <p className="text-2xl font-bold text-slate-900">{s.value}</p>
              <p className="text-xs text-slate-500">{s.label}</p>
            </Card>
          </Link>
        ))}
      </div>

      <Card className="mb-4 border-l-4 border-brand">
        <p className="text-xs font-semibold uppercase tracking-wide text-brand">Best next action</p>
        <p className="mt-1 text-sm text-slate-700">{dashboard.bestNextAction}</p>
        <Link href="/course" className="mt-2 inline-block text-sm font-semibold text-brand">
          Start the prep course →
        </Link>
      </Card>

      <Card className="mb-4">
        <h2 className="mb-2 text-sm font-semibold text-slate-800">Active course</h2>
        <p className="text-sm text-slate-600">{dashboard.activeCourse}</p>
      </Card>

      <Card className="mb-4">
        <h2 className="mb-2 text-sm font-semibold text-slate-800">Saved opportunities</h2>
        <div className="flex flex-wrap gap-2">
          {dashboard.savedOpportunities.map((o) => (
            <Pill key={o} tone="slate">
              {o}
            </Pill>
          ))}
        </div>
      </Card>

      <Card>
        <h2 className="mb-2 text-sm font-semibold text-slate-800">Progress summary</h2>
        <Link href="/progress" className="text-sm font-semibold text-brand">
          View full progress →
        </Link>
      </Card>
    </div>
  );
}
