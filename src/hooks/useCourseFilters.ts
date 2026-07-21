import { useCallback, useMemo } from "react"
import { useSearchParams } from "react-router-dom"

import { courses } from "@/data/courses"
import type { CourseCategory, CourseLevel } from "@/data/courseTypes"
import { filterCourses, type CourseFilters } from "@/lib/filterCourses"

export function useCourseFilters() {
  const [searchParams, setSearchParams] = useSearchParams()

  const query = searchParams.get("q") ?? ""
  const level: CourseLevel | "all" = (searchParams.get("level") as CourseLevel | null) ?? "all"
  const category: CourseCategory | "all" =
    (searchParams.get("category") as CourseCategory | null) ?? "all"

  const setQuery = useCallback(
    (value: string) => {
      setSearchParams(
        (prev) => {
          const next = new URLSearchParams(prev)
          if (value) next.set("q", value)
          else next.delete("q")
          return next
        },
        { replace: true },
      )
    },
    [setSearchParams],
  )

  const setLevel = useCallback(
    (value: CourseLevel | "all") => {
      setSearchParams(
        (prev) => {
          const next = new URLSearchParams(prev)
          if (value !== "all") next.set("level", value)
          else next.delete("level")
          return next
        },
        { replace: true },
      )
    },
    [setSearchParams],
  )

  const setCategory = useCallback(
    (value: CourseCategory | "all") => {
      setSearchParams(
        (prev) => {
          const next = new URLSearchParams(prev)
          if (value !== "all") next.set("category", value)
          else next.delete("category")
          return next
        },
        { replace: true },
      )
    },
    [setSearchParams],
  )

  const clearFilters = useCallback(() => {
    setSearchParams(new URLSearchParams(), { replace: true })
  }, [setSearchParams])

  const filters = useMemo<CourseFilters>(
    () => ({ query, level, category }),
    [query, level, category],
  )

  const filteredCourses = useMemo(() => filterCourses(courses, filters), [filters])

  const activeFilterCount = (level !== "all" ? 1 : 0) + (category !== "all" ? 1 : 0)

  return {
    query,
    level,
    category,
    setQuery,
    setLevel,
    setCategory,
    clearFilters,
    filteredCourses,
    activeFilterCount,
  }
}
