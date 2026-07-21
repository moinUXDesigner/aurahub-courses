export const LEVELS = [
  "Certificate",
  "Advanced Certificate",
  "Diploma",
  "PG Diploma",
  "Professional Diploma",
  "Professional Certificate",
  "Master Training",
  "Certification Track",
  "Short Course",
  "Masterclass",
  "Workshop",
  "Degree Program",
] as const

export type CourseLevel = (typeof LEVELS)[number]

export const CATEGORIES = [
  "Wellness & Coaching",
  "Mental Health & Therapy",
  "Healthcare & Nutrition",
  "Technology",
  "Business & Communication",
  "Self-Development",
] as const

export type CourseCategory = (typeof CATEGORIES)[number]

export interface Course {
  id: string
  title: string
  level: CourseLevel
  category: CourseCategory
  duration?: string
  description: string
  modules: string[]
  isProposed: boolean
}
