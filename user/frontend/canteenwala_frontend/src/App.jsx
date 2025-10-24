import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import Menu from './pages/Menu'
import About from './pages/About'
import Contact from './pages/Contact'
import MainC from './pages/MainC'
import FoodC from './pages/FoodC'
import HostelC from './pages/HostelC'
import Register from './pages/Register'
import Login from './pages/Login'
import Cinnamon from './Renderers/Main Renderer/Cinnamon'
import Mustard from './Renderers/Main Renderer/Mustard'
import Saffron from './Renderers/Main Renderer/Saffron'
import Cucumber from './Renderers/Main Renderer/Cucumber'
import Department from './Renderers/Food Renderer/Department'
import FoodCourt from './Renderers/Food Renderer/FoodCourt'
import Himalayan from './Renderers/Hostel Renderer/Himalayan'
import Marina from './Renderers/Hostel Renderer/Marina'
import Neelagiri from './Renderers/Hostel Renderer/Neelagiri'
import Vivekanandha from './Renderers/Hostel Renderer/Vivekanandha'

function App() {
  return (
    <Router>
      <div className='p-4 bg-gradient-to-r from-yellow-300 to-orange-300 min-h-screen'>
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/menu" element={<Menu />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path='/mainc' element={<MainC/>} />
          <Route path='/hostelc' element={<HostelC/>} />
          <Route path='/foodc' element={<FoodC/>} />
          <Route path='/register' element={<Register/>} />
          <Route path='/login' element={<Login/>} />
          <Route path='/CucumberCafe' element={<Cucumber/>} />
          <Route path='/MustardCafe' element={<Mustard/>} />
          <Route path='/CucumberCafe' element={<Cinnamon/>} />
          <Route path='/SaffronCafe' element={<Saffron/>} />
          <Route path='/DepartmentStore' element={<Department/>} />
          <Route path='/FoodCourt' element={<FoodCourt/>} />
           <Route path='/HimalayanHostelMess' element={<Himalayan/>} />
          <Route path='/MainaHostelMess' element={<Marina/>} />
          <Route path='/NeelagiriHostelMess' element={<Neelagiri/>} />
          <Route path='/VivekanandhaHostelMess' element={<Vivekanandha/>} />
        </Routes>
      </div>
    </Router>
  )
}

export default App
