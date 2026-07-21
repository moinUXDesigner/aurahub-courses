import { Button } from "@/components/ui/button"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { CATEGORIES, LEVELS, type CourseCategory, type CourseLevel } from "@/data/courseTypes"

const levelItems = [
  { label: "All Levels", value: "all" },
  ...LEVELS.map((l) => ({ label: l, value: l })),
]

const categoryItems = [
  { label: "All Categories", value: "all" },
  ...CATEGORIES.map((c) => ({ label: c, value: c })),
]

interface FilterControlsProps {
  level: CourseLevel | "all"
  category: CourseCategory | "all"
  onLevelChange: (value: CourseLevel | "all") => void
  onCategoryChange: (value: CourseCategory | "all") => void
  onClear: () => void
  activeFilterCount: number
  className?: string
}

export function FilterControls({
  level,
  category,
  onLevelChange,
  onCategoryChange,
  onClear,
  activeFilterCount,
  className,
}: FilterControlsProps) {
  return (
    <div className={className}>
      <Select
        items={levelItems}
        value={level}
        onValueChange={(v) => onLevelChange(v as CourseLevel | "all")}
      >
        <SelectTrigger className="w-full sm:w-44">
          <SelectValue placeholder="Level" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">All Levels</SelectItem>
          {LEVELS.map((l) => (
            <SelectItem key={l} value={l}>
              {l}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      <Select
        items={categoryItems}
        value={category}
        onValueChange={(v) => onCategoryChange(v as CourseCategory | "all")}
      >
        <SelectTrigger className="w-full sm:w-48">
          <SelectValue placeholder="Category" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">All Categories</SelectItem>
          {CATEGORIES.map((c) => (
            <SelectItem key={c} value={c}>
              {c}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      {activeFilterCount > 0 && (
        <Button variant="ghost" size="sm" onClick={onClear}>
          Clear filters
        </Button>
      )}
    </div>
  )
}
