import type { ReactNode } from "react"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export function StatCard({
  title,
  value,
  icon,
  children,
}: {
  title: string
  value?: ReactNode
  icon?: ReactNode
  children?: ReactNode
}) {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between gap-2 space-y-0">
        <CardTitle className="text-sm font-medium text-muted-foreground">{title}</CardTitle>
        {icon}
      </CardHeader>
      <CardContent>
        {value !== undefined && <div className="text-2xl font-semibold">{value}</div>}
        {children}
      </CardContent>
    </Card>
  )
}
