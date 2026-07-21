import { Badge } from "@/components/ui/badge"
import type { CourseCategory } from "@/data/courseTypes"
import { categoryColorMap } from "@/lib/badgeVariants"
import { cn } from "@/lib/utils"

export function CategoryBadge({
  category,
  className,
}: {
  category: CourseCategory
  className?: string
}) {
  return (
    <Badge variant="outline" className={cn(categoryColorMap[category], className)}>
      {category}
    </Badge>
  )
}
