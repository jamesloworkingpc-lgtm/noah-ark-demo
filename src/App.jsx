import { Route, Routes } from 'react-router-dom'
import Layout from './components/Layout.jsx'
import { LocaleProvider } from './locale.jsx'
import About from './pages/About.jsx'
import Bag from './pages/Bag.jsx'
import Care from './pages/Care.jsx'
import Contact from './pages/Contact.jsx'
import Course from './pages/Course.jsx'
import Courses from './pages/Courses.jsx'
import Family from './pages/Family.jsx'
import Home from './pages/Home.jsx'
import Kids from './pages/Kids.jsx'
import KidsLesson from './pages/KidsLesson.jsx'
import Learn from './pages/Learn.jsx'
import Lesson from './pages/Lesson.jsx'
import NotFound from './pages/NotFound.jsx'
import Organizations from './pages/Organizations.jsx'
import Plan from './pages/Plan.jsx'
import ResourcePrint from './pages/ResourcePrint.jsx'
import Resources from './pages/Resources.jsx'

const PAGES = [
  ['/', Home],
  ['/about', About],
  ['/learn', Learn],
  ['/learn/:id', Lesson],
  ['/courses', Courses],
  ['/courses/:id', Course],
  ['/plan', Plan],
  ['/bag', Bag],
  ['/family', Family],
  ['/organizations', Organizations],
  ['/contact', Contact],
  ['/resources', Resources],
  ['/resources/:id', ResourcePrint],
  ['/kids', Kids],
  ['/kids/:id', KidsLesson],
  ['/care', Care],
]

function localizedRoutes(prefix) {
  return PAGES.map(([path, Page]) => {
    const full = path === '/' ? (prefix || '/') : `${prefix}${path}`
    return <Route key={full} path={full} element={<Page />} />
  })
}

export default function App() {
  return (
    <LocaleProvider>
      <Routes>
        <Route element={<Layout />}>
          {localizedRoutes('')}
          {localizedRoutes('/en')}
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </LocaleProvider>
  )
}
