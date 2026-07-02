import { course } from "@/lib/mock-data";
import { Card, Pill, CTA, PageHeader } from "@/components/ui";

// Screen 7: Course Generator.

export default function CourseGenerator() {
  return (
    <div>
      <PageHeader title="Prep Course" subtitle={course.title} />

      <Card className="mb-4">
        <div className="mb-2 flex items-center justify-between">
          <Pill tone="slate">{course.duration}</Pill>
          <span className="text-xs font-medium text-slate-500">{course.progress}% complete</span>
        </div>
        <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100">
          <div className="h-full rounded-full bg-brand" style={{ width: `${course.progress}%` }} />
        </div>
      </Card>

      <div className="space-y-3">
        {course.phases.map((phase, i) => (
          <Card key={phase.name}>
            <div className="mb-2 flex items-center gap-2">
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-brand text-xs font-bold text-white">
                {i + 1}
              </span>
              <h2 className="text-sm font-semibold text-slate-800">{phase.name}</h2>
            </div>
            <ul className="space-y-1.5 pl-1">
              {phase.items.map((item) => (
                <li key={item} className="flex items-start gap-2 text-sm text-slate-600">
                  <span className="mt-0.5 text-slate-300">○</span>
                  {item}
                </li>
              ))}
            </ul>
          </Card>
        ))}
      </div>

      <div className="mt-6">
        <CTA href="/interview">Continue to Mock Interview</CTA>
      </div>
    </div>
  );
}
