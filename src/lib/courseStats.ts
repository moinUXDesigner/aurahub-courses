import { CATEGORIES, LEVELS, type Course } from "@/data/courseTypes"

export interface CourseStats {
  total: number
  proposed: number
  live: number
  byLevel: { level: string; count: number }[]
  byCategory: { category: string; count: number }[]
}

export function computeCourseStats(courses: Course[]): CourseStats {
  const byLevel = LEVELS.map((level) => ({
    level,
    count: courses.filter((c) => c.level === level).length,
  })).filter((entry) => entry.count > 0)

  const byCategory = CATEGORIES.map((category) => ({
    category,
    count: courses.filter((c) => c.category === category).length,
  })).filter((entry) => entry.count > 0)

  const proposed = courses.filter((c) => c.isProposed).length

  return {
    total: courses.length,
    proposed,
    live: courses.length - proposed,
    byLevel,
    byCategory,
  }
}
