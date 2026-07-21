import type { Course, CourseCategory, CourseLevel } from "@/data/courseTypes"

export interface CourseFilters {
  query: string
  level: CourseLevel | "all"
  category: CourseCategory | "all"
}

export const DEFAULT_FILTERS: CourseFilters = {
  query: "",
  level: "all",
  category: "all",
}

export function filterCourses(courses: Course[], filters: CourseFilters): Course[] {
  const q = filters.query.trim().toLowerCase()

  return courses.filter((c) => {
    const matchesQuery =
      !q ||
      [c.title, c.category, c.level, c.description].some((field) =>
        field.toLowerCase().includes(q),
      )
    const matchesLevel = filters.level === "all" || c.level === filters.level
    const matchesCategory = filters.category === "all" || c.category === filters.category
    return matchesQuery && matchesLevel && matchesCategory
  })
}
