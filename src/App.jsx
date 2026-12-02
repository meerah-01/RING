import './App.css'
import { useState } from 'react'
import { Routes, Route } from 'react-router'
import { Home } from './pages/Home'
import { Navbar } from './components/Navbar/Navbar'
import { Footer } from './components/Footer/Footer'
import { Cart } from './pages/Cart/Cart'
import { Browse } from './pages/Browse/Browse'
import { Sidebar } from './components/Sidebar/Sidebar'
function App() {
  
  const [ active, setActive ] = useState (false)

  return (
    <>
     <Routes>
      <Route path='/' element={<Home/>}/>
      <Route path='explore' element={<Browse/>}/>
      <Route path="cart" element={<Cart/>}/>
    </Routes>
     <Navbar setActive={setActive}/>
     <Footer setActive={setActive}/>
     <Sidebar active={active} setActive={setActive}/>
    </>
  )
}

export default App
