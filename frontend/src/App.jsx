import { Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import CourseDetails from './pages/CourseDetails'
import Dashboard from './pages/Dashboard'
import Courses from './pages/Courses'
import About from './pages/About'
import Contact from './pages/Contact'
import Educator from './pages/Educator'
import Navbar from './components/Navbar'
import Footer from './components/Footer'

const App = () => {
  return (
    <div className='min-h-screen bg-white flex flex-col'>
      <Navbar />
      <div className='flex-1'>
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/course/:id' element={<CourseDetails />} />
          <Route path='/dashboard' element={<Dashboard />} />
          <Route path='/courses' element={<Courses />} />
          <Route path='/about' element={<About />} />
          <Route path='/contact' element={<Contact />} />
          <Route path='/educator' element={<Educator />} />
        </Routes>
      </div>
      <Footer />
    </div>
  )
}

export default App