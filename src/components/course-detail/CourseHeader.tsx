import { ArrowLeft, Clock } from "lucide-react"
import { Link } from "react-router-dom"

import { CategoryBadge } from "@/components/shared/CategoryBadge"
import { LevelBadge } from "@/components/shared/LevelBadge"
import { ProposedBadge } from "@/components/shared/ProposedBadge"
import type { Course } from "@/data/courseTypes"

export function CourseHeader({ course }: { course: Course }) {
  return (
    <div className="flex flex-col gap-4">
      <Link
        to="/"
        className="flex w-fit items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground"
      >
        <ArrowLeft className="size-4" />
        Back to catalog
      </Link>

      <div className="flex flex-wrap items-center gap-1.5">
        <LevelBadge level={course.level} />
        <CategoryBadge category={course.category} />
        {course.isProposed && <ProposedBadge />}
      </div>

      <h1 className="font-heading text-2xl font-medium md:text-3xl">{course.title}</h1>

      {course.duration && (
        <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
          <Clock className="size-4" />
          {course.duration}
        </div>
      )}

      <p className="text-base text-muted-foreground">{course.description}</p>
    </div>
  )
}
