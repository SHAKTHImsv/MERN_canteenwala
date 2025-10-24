import React from 'react'
import Login from './pages/Login'
import Navbar from './components/Navbar'
import { BrowserRouter as Router,Routes,Route } from 'react-router-dom'
import Dashboard from './pages/Dashboard'
import Order from './pages/Order'
import Queries from './pages/Queries'
import Menu from './pages/Menu'
import MainC from './pages/MainC'
import HostelC from './pages/HostelC'
import FoodC from './pages/FoodC'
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
    <div>
      <Navbar/>
      
      <Dashboard/>
      <Routes>
        <Route path='/order' element={<Order/>} />
        <Route path='/queries' element={<Queries/>} />
        <Route path='/menu' element={<Menu/>} />
        <Route path='/mainc' element={<MainC/>} />
        <Route path='/hostelc' element={<HostelC/>} />
        <Route path='/foodc' element={<FoodC/>} />
        <Route path='/CucumberCafe' element={<Cucumber/>} />
          <Route path='/MustardCafe' element={<Mustard/>} />
          <Route path='/CinnamonCafe' element={<Cinnamon/>} />
          <Route path='/SaffronCafe' element={<Saffron/>} />
          <Route path='/DepartmentStore' element={<Department/>} />
          <Route path='/FoodCourt' element={<FoodCourt/>} />
           <Route path='/HimalayanHostelMess' element={<Himalayan/>} />
          <Route path='/MarinaHostelMess' element={<Marina/>} />
          <Route path='/NeelagiriHostelMess' element={<Neelagiri/>} />
          <Route path='/VivekanandhaHostelMess' element={<Vivekanandha/>} />
      </Routes>
      
    </div>
    
    </Router>
  
  )
}

export default App