import { Lightbulb } from "lucide-react"

import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"

export function ProposedNotice() {
  return (
    <Alert>
      <Lightbulb />
      <AlertTitle>This is a proposed course idea</AlertTitle>
      <AlertDescription>
        A full module-by-module curriculum hasn&apos;t been developed for this course yet — only
        the title, level, and topic scope have been defined so far.
      </AlertDescription>
    </Alert>
  )
}
