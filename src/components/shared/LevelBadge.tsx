import { Badge } from "@/components/ui/badge"
import type { CourseLevel } from "@/data/courseTypes"
import { levelColorMap } from "@/lib/badgeVariants"
import { cn } from "@/lib/utils"

export function LevelBadge({ level, className }: { level: CourseLevel; className?: string }) {
  return (
    <Badge variant="outline" className={cn(levelColorMap[level], className)}>
      {level}
    </Badge>
  )
}
