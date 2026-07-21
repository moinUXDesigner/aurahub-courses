import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export function CourseModuleList({ modules }: { modules: string[] }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Curriculum</CardTitle>
      </CardHeader>
      <CardContent>
        {modules.length === 0 ? (
          <p className="text-sm text-muted-foreground">
            No modules have been published for this course yet.
          </p>
        ) : (
          <ol className="flex flex-col gap-3">
            {modules.map((module, index) => (
              <li key={module} className="flex gap-3">
                <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-muted text-xs font-medium text-muted-foreground">
                  {index + 1}
                </span>
                <span className="pt-0.5 text-sm">{module}</span>
              </li>
            ))}
          </ol>
        )}
      </CardContent>
    </Card>
  )
}
