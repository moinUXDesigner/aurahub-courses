import { BrowserRouter, Route, Routes } from "react-router-dom"

import { CourseDetail } from "@/pages/CourseDetail"
import { Dashboard } from "@/pages/Dashboard"
import { NotFound } from "@/pages/NotFound"

function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/course/:id" element={<CourseDetail />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
