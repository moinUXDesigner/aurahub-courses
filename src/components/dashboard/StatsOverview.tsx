import { BookOpen, GraduationCap, Layers, Sparkles } from "lucide-react"

import { StatCard } from "@/components/dashboard/StatCard"
import { courses } from "@/data/courses"
import { computeCourseStats } from "@/lib/courseStats"

export function StatsOverview() {
  const stats = computeCourseStats(courses)
  const topLevels = [...stats.byLevel].sort((a, b) => b.count - a.count).slice(0, 4)
  const topCategories = [...stats.byCategory].sort((a, b) => b.count - a.count)

  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
      <StatCard title="Total Courses" value={stats.total} icon={<BookOpen className="size-4 text-muted-foreground" />} />
      <StatCard title="Live Curricula" value={stats.live} icon={<GraduationCap className="size-4 text-muted-foreground" />} />
      <StatCard title="Proposed Ideas" value={stats.proposed} icon={<Sparkles className="size-4 text-muted-foreground" />} />
      <StatCard title="Categories" value={topCategories.length} icon={<Layers className="size-4 text-muted-foreground" />} />

      <div className="col-span-full grid grid-cols-1 gap-3 sm:grid-cols-2">
        <StatCard title="Courses by Level">
          <ul className="flex flex-col gap-1.5 text-sm">
            {topLevels.map(({ level, count }) => (
              <li key={level} className="flex items-center justify-between gap-2">
                <span className="text-muted-foreground">{level}</span>
                <span className="font-medium">{count}</span>
              </li>
            ))}
          </ul>
        </StatCard>
        <StatCard title="Courses by Category">
          <ul className="flex flex-col gap-1.5 text-sm">
            {topCategories.map(({ category, count }) => (
              <li key={category} className="flex items-center justify-between gap-2">
                <span className="text-muted-foreground">{category}</span>
                <span className="font-medium">{count}</span>
              </li>
            ))}
          </ul>
        </StatCard>
      </div>
    </div>
  )
}
