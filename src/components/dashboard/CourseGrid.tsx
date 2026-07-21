import { SearchX } from "lucide-react"

import { CourseCard } from "@/components/dashboard/CourseCard"
import type { Course } from "@/data/courseTypes"

export function CourseGrid({ courses }: { courses: Course[] }) {
  if (courses.length === 0) {
    return (
      <div className="flex flex-col items-center gap-2 rounded-xl border border-dashed py-16 text-center text-muted-foreground">
        <SearchX className="size-8" />
        <p className="text-sm">No courses match your search or filters.</p>
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {courses.map((course) => (
        <CourseCard key={course.id} course={course} />
      ))}
    </div>
  )
}
