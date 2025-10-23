import React, { useMemo, useState } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { deleteTask, setEditingTask, toggleComplete } from '../taskSlice'
import { useNavigate } from 'react-router-dom'
import { FaEdit, FaTrash, FaCheckCircle, FaClock } from 'react-icons/fa'


const TaskList = () => {
  const { tasks } = useSelector((state) => state.tasks)
  const dispatch = useDispatch()
  const navigate = useNavigate();

  // 1) selected category state
  const [selectedCategory, setSelectedCategory] = useState('all')

  // 2) derive unique categories from tasks (normalize by trimming & lowercasing if you want)
  const categories = useMemo(() => {
    const set = new Set()
    tasks.forEach(t => {
      const cat = (t.category || '').toString().trim()
      if (cat) set.add(cat)
    })
    return ['all', ...Array.from(set)]
  }, [tasks])

  // 3) filtered tasks
  const filteredTasks = useMemo(() => {
    if (selectedCategory === 'all') return tasks
    // If you want case-insensitive matching, normalize both sides
    return tasks.filter(t => (t.category || '').toString().trim().toLowerCase() === selectedCategory.toLowerCase())
  }, [tasks, selectedCategory])

  return (
    <div>
      {/* Category Filter */}
      <div className="max-w-3xl mx-auto p-4 flex items-center gap-4">
        <label className="text-white/80 text-sm">Filter:</label>
        <div className="max-w-xs relative">
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="block w-full h-9 px-3 pr-8 rounded bg-[#474747] text-white appearance-none focus:outline-none"
          >
            {categories.map(cat => (
              <option key={cat} value={cat}>
                {cat === 'all' ? 'All' : cat}
              </option>
            ))}
          </select>

          <div className="pointer-events-none absolute inset-y-0 right-2 flex items-center">
            {/* white arrow */}
            <svg className="w-4 h-4 text-white" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
              <path fillRule="evenodd" d="M5.23 7.21a.75.75 0 011.06.02L10 10.94l3.71-3.71a.75.75 0 111.06 1.06l-4.24 4.24a.75.75 0 01-1.06 0L5.21 8.29a.75.75 0 01.02-1.08z" clipRule="evenodd" />
            </svg>
          </div>
        </div>

        {/* optional: a clear button */}
        <button
          onClick={() => setSelectedCategory('all')}
          className="ml-auto h-9 px-3 rounded bg-indigo-600 text-white"
        >
          Clear
        </button>
      </div>

      {
        filteredTasks.length === 0 ? (
          <div className="text-center text-white/80 mt-8">No tasks available</div>
        ) : (
          filteredTasks.map((t) => {
            return (
              <div key={t.id} className="flex flex-col gap-6 p-6 max-w-3xl mx-auto">
              {/* Task Card */}
              <div className="bg-white/10 backdrop-blur-md rounded-xl p-4 shadow-md hover:scale-[1.01] transition-transform">

                {/* Title + Completed Badge */}
                <div className="flex justify-between items-center">
                  <h3 className="text-lg font-semibold text-white">{t.title}</h3>
                  <button
                    className={`px-3 py-1 rounded-lg text-white text-xs font-medium flex items-center gap-2 transition-all duration-300
                  ${t.completed ? "bg-green-600 hover:bg-green-700" : "bg-blue-600 hover:bg-blue-700"}`}
                    onClick={() => dispatch(toggleComplete(t.id))}
                  >
                    {t.completed ? <FaCheckCircle /> : <FaClock />}
                    {t.completed ? "Completed" : "Pending"}
                  </button>


                </div>

                {/* Task Info */}
                <p className="text-sm text-white/80 mt-1">Category: <span
                  className={`p-1 rounded text-white text-xs font-semibold
                  ${  t.category === 'personal' ? 'bg-purple-800' :
                      t.category === 'work' ? 'bg-blue-800' :
                      t.category === 'urgent' ? 'bg-red-800' :
                          'bg-gray-600'}`}
                >
                  {t.category}
                </span>
                </p>
                <p className="text-sm text-white/70 mt-2">
                  Description: {t.description}
                </p>
                <p className="text-xs text-white/50 mt-2">Due: {t.dueDate}</p>

                {/* Action Buttons */}
                <div className="flex justify-end gap-3 mt-4">
                  <button
                    className="px-4 py-1 rounded-full bg-yellow-500 text-white text-sm font-medium flex items-center gap-2 hover:opacity-90"
                    onClick={() => {
                      dispatch(setEditingTask(t))
                      navigate('/');
                    }}
                  >
                    <FaEdit /> Edit
                  </button>

                  <button
                    className="px-4 py-1 rounded-full bg-red-500 text-white text-sm font-medium flex items-center gap-2 hover:opacity-90"
                    onClick={() => {
                      dispatch(deleteTask(t.id))
                    }}
                  >
                    <FaTrash /> Delete
                  </button>

                </div>
              </div>
            </div>
          )
        })
      )
      }
    </div>

  )
}

export default TaskList