import { AppShell } from "@/components/layout/AppShell"
import { CourseGrid } from "@/components/dashboard/CourseGrid"
import { FilterControls } from "@/components/dashboard/FilterControls"
import { FilterSheet } from "@/components/dashboard/FilterSheet"
import { SearchBar } from "@/components/dashboard/SearchBar"
import { StatsOverview } from "@/components/dashboard/StatsOverview"
import { courses } from "@/data/courses"
import { useCourseFilters } from "@/hooks/useCourseFilters"

export function Dashboard() {
  const {
    query,
    level,
    category,
    setQuery,
    setLevel,
    setCategory,
    clearFilters,
    filteredCourses,
    activeFilterCount,
  } = useCourseFilters()

  return (
    <AppShell>
      <div className="flex flex-col gap-6">
        <div>
          <h1 className="font-heading text-2xl font-medium md:text-3xl">Course Catalog</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Browse and search every curriculum in the catalog — certificates, diplomas, and
            master training programs.
          </p>
        </div>

        <StatsOverview />

        <div className="flex flex-col gap-3">
          <div className="flex items-center gap-2">
            <SearchBar value={query} onChange={setQuery} />
            <div className="md:hidden">
              <FilterSheet
                level={level}
                category={category}
                onLevelChange={setLevel}
                onCategoryChange={setCategory}
                onClear={clearFilters}
                activeFilterCount={activeFilterCount}
              />
            </div>
          </div>
          <FilterControls
            level={level}
            category={category}
            onLevelChange={setLevel}
            onCategoryChange={setCategory}
            onClear={clearFilters}
            activeFilterCount={activeFilterCount}
            className="hidden items-center gap-2 md:flex"
          />
        </div>

        <div className="flex items-center justify-between">
          <p className="text-sm text-muted-foreground">
            Showing {filteredCourses.length} of {courses.length} courses
          </p>
        </div>

        <CourseGrid courses={filteredCourses} />
      </div>
    </AppShell>
  )
}
