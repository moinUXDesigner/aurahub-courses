import { Sparkles } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { proposedBadgeClass } from "@/lib/badgeVariants"
import { cn } from "@/lib/utils"

export function ProposedBadge({ className }: { className?: string }) {
  return (
    <Badge variant="outline" className={cn(proposedBadgeClass, className)}>
      <Sparkles data-icon="inline-start" />
      Proposed
    </Badge>
  )
}
