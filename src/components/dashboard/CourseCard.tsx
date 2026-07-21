import { Clock } from "lucide-react"
import { Link } from "react-router-dom"

import { CategoryBadge } from "@/components/shared/CategoryBadge"
import { LevelBadge } from "@/components/shared/LevelBadge"
import { ProposedBadge } from "@/components/shared/ProposedBadge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import type { Course } from "@/data/courseTypes"

export function CourseCard({ course }: { course: Course }) {
  return (
    <Link to={`/course/${course.id}`} className="group block">
      <Card className="relative h-full transition-shadow group-hover:shadow-md group-focus-visible:ring-2 group-focus-visible:ring-ring">
        {course.isProposed && (
          <ProposedBadge className="absolute top-3 right-3" />
        )}
        <CardHeader>
          <div className="flex flex-wrap items-center gap-1.5 pr-16">
            <LevelBadge level={course.level} />
            <CategoryBadge category={course.category} />
          </div>
          <CardTitle className="text-base leading-snug">{course.title}</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col gap-2">
          <p className="line-clamp-2 text-sm text-muted-foreground">{course.description}</p>
          {course.duration && (
            <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
              <Clock className="size-3.5" />
              {course.duration}
            </div>
          )}
        </CardContent>
      </Card>
    </Link>
  )
}
