import { Route, Routes } from 'react-router-dom'
import Layout from './components/Layout.jsx'
import About from './pages/About.jsx'
import Bag from './pages/Bag.jsx'
import Care from './pages/Care.jsx'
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

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/learn" element={<Learn />} />
        <Route path="/learn/:id" element={<Lesson />} />
        <Route path="/plan" element={<Plan />} />
        <Route path="/bag" element={<Bag />} />
        <Route path="/family" element={<Family />} />
        <Route path="/organizations" element={<Organizations />} />
        <Route path="/resources" element={<Resources />} />
        <Route path="/resources/:id" element={<ResourcePrint />} />
        <Route path="/kids" element={<Kids />} />
        <Route path="/kids/:id" element={<KidsLesson />} />
        <Route path="/care" element={<Care />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}
