import { useState } from 'react'
import { Route, Routes } from 'react-router-dom'
import TaskList from './pages/TaskList'
import Home from './pages/Home'
import Navbar from './components/Navbar'



function App() {

  return (
    <>
    <Navbar/>
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/AllTaskes" element={<TaskList />} />
    </Routes>
    </>
    
  )
}

export default App
