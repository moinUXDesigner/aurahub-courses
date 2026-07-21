import { Navigate, useParams } from "react-router-dom"

import { CourseHeader } from "@/components/course-detail/CourseHeader"
import { CourseModuleList } from "@/components/course-detail/CourseModuleList"
import { ProposedNotice } from "@/components/course-detail/ProposedNotice"
import { AppShell } from "@/components/layout/AppShell"
import { courses } from "@/data/courses"

export function CourseDetail() {
  const { id } = useParams<{ id: string }>()
  const course = courses.find((c) => c.id === id)

  if (!course) {
    return <Navigate to="/" replace />
  }

  return (
    <AppShell>
      <div className="mx-auto flex max-w-3xl flex-col gap-6 py-2 md:py-4">
        <CourseHeader course={course} />
        {course.isProposed && <ProposedNotice />}
        <CourseModuleList modules={course.modules} />
      </div>
    </AppShell>
  )
}
