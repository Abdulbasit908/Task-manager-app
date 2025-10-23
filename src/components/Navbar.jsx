import React from 'react'
import { FaTasks, FaHome } from 'react-icons/fa';
import { NavLink } from 'react-router-dom'

const Navbar = () => {
  return (
    <div className="flex gap-4 justify-center items-center p-4 bg-white/10 backdrop-blur-md shadow-md">
      <NavLink
        to="/"
        className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium text-white bg-gradient-to-r from-indigo-500 to-purple-500 hover:scale-105 transition-transform duration-200"
      >
        <FaHome /> Assign Task
      </NavLink>
      <NavLink
        to="/AllTaskes"
        className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium text-white bg-gradient-to-r from-teal-500 to-cyan-500 hover:scale-105 transition-transform duration-200"
      >
        <FaTasks /> View Tasks
      </NavLink>
    </div>
  )
}

export default Navbar