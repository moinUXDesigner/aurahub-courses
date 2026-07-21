import { Link } from "react-router-dom"

import { AppShell } from "@/components/layout/AppShell"
import { Button } from "@/components/ui/button"

export function NotFound() {
  return (
    <AppShell>
      <div className="flex flex-col items-center gap-4 py-16 text-center">
        <h1 className="font-heading text-2xl font-medium">Page not found</h1>
        <p className="text-sm text-muted-foreground">
          The page you're looking for doesn't exist.
        </p>
        <Button render={<Link to="/" />}>Back to catalog</Button>
      </div>
    </AppShell>
  )
}
