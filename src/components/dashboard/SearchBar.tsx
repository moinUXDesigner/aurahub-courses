import { Search } from "lucide-react"

import { Input } from "@/components/ui/input"

export function SearchBar({
  value,
  onChange,
}: {
  value: string
  onChange: (value: string) => void
}) {
  return (
    <div className="relative flex-1">
      <Search className="pointer-events-none absolute top-1/2 left-2.5 size-4 -translate-y-1/2 text-muted-foreground" />
      <Input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Search courses by title, level, or category…"
        className="h-9 pl-8"
        aria-label="Search courses"
      />
    </div>
  )
}
