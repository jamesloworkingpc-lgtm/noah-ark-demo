import { useParams } from 'react-router-dom'
import courses from '../data/courses.json'
import CourseArticle from '../components/CourseArticle.jsx'
import { LocaleNavigate } from '../locale.jsx'

export default function Course() {
  const { id } = useParams()
  const course = courses.find((item) => item.id === id)
  if (!course) return <LocaleNavigate to="/courses" replace />

  return (
    <div className="studio">
      <CourseArticle course={course} heading="h1" />
    </div>
  )
}
