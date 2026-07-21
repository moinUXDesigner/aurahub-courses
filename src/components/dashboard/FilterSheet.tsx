import { SlidersHorizontal } from "lucide-react"

import { FilterControls } from "@/components/dashboard/FilterControls"
import { Button } from "@/components/ui/button"
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import type { CourseCategory, CourseLevel } from "@/data/courseTypes"

interface FilterSheetProps {
  level: CourseLevel | "all"
  category: CourseCategory | "all"
  onLevelChange: (value: CourseLevel | "all") => void
  onCategoryChange: (value: CourseCategory | "all") => void
  onClear: () => void
  activeFilterCount: number
}

export function FilterSheet(props: FilterSheetProps) {
  return (
    <Sheet>
      <SheetTrigger
        render={
          <Button variant="outline" size="default" className="gap-1.5">
            <SlidersHorizontal />
            Filters
            {props.activeFilterCount > 0 && (
              <span className="ml-0.5 flex size-4 items-center justify-center rounded-full bg-primary text-[0.65rem] text-primary-foreground">
                {props.activeFilterCount}
              </span>
            )}
          </Button>
        }
      />
      <SheetContent side="bottom">
        <SheetHeader>
          <SheetTitle>Filter Courses</SheetTitle>
        </SheetHeader>
        <FilterControls {...props} className="flex flex-col gap-3 px-4 pb-4" />
      </SheetContent>
    </Sheet>
  )
}
