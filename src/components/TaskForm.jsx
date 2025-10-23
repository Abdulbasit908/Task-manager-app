import { useState, useEffect, useId } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { addTask, editTask, setEditingTask } from '../taskSlice';


const TaskForm = () => {
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("");
  const [description, setDescription] = useState("");
  const [dueDate, setDueDate] = useState("");

  const dispatch = useDispatch();
  const { editingTask } = useSelector((state) => state.tasks)
  

  console.log(editingTask);


  useEffect(() => {
    if (editingTask) {
      setTitle(editingTask.title)
      setDescription(editingTask.description)
      setCategory(editingTask.category)
      setDueDate(editingTask.dueDate)
    }

  }, [editingTask])



  const submitHandler = (e) => {
    e.preventDefault()
    const taskId = editingTask ? editingTask.id : Date.now();
    const task = {
      id: taskId,
      title,
      category,
      description,
      dueDate,
      completed: editingTask ? editingTask.completed : false,
      assignedDate: new Date().toDateString()
    }
    if (editingTask) {
      dispatch(editTask(task))
      // clear editing state after update
      dispatch(setEditingTask(null))
    } else {

      dispatch(addTask(task))
    }
    setTitle('')
    setDescription('')
    setCategory('')
    setDueDate('')
  }

  return (
    <form className="max-w-3xl mt-14 mx-auto p-6 bg-white/10 backdrop-blur-md rounded-2xl shadow-lg space-y-5"
      onSubmit={submitHandler}
    >
      {/* Title + Category */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="flex flex-col">
          <label className="mb-1 text-sm font-medium text-white/80">Task Title</label>
          <input
            onChange={(e) => setTitle(e.target.value)}
            value={title}
            type="text"
            placeholder="Enter task title"
            className="w-full h-11 px-4 rounded-lg bg-white/20 text-white/80 placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>

        <div className="flex flex-col">
          <label className="mb-1 text-sm font-medium text-white/80">Category</label>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="w-full h-11 px-4 rounded-lg bg-[#686868] text-white/80 focus:outline-none focus:ring-2 focus:ring-teal-500"
          >
            <option value="" disabled>Select category</option>
            <option value="work" className='bg-white/20'>Work</option>
            <option value="personal" className='bg-white/20'>Personal</option>
            <option value="urgent" className='bg-white/20'>Urgent</option>
          </select>
        </div>
      </div>

      {/* Description */}
      <div className="flex flex-col">
        <label className="mb-1 text-sm font-medium text-white/80">Task Description</label>
        <textarea
          placeholder="Write details here..."
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="w-full h-40 px-4 py-3 rounded-lg bg-white/20 text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-purple-500 resize-none"
        />
      </div>

      {/* Due Date + Submit */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-end">
        <div className="flex flex-col">
          <label className="mb-1 text-sm font-medium text-white/80">Due Date</label>
          <input
            value={dueDate}
            onChange={(e) => setDueDate(e.target.value)}
            type="date"
            className="w-full h-11 px-4 rounded-lg bg-white/20 text-white focus:outline-none focus:ring-2 focus:ring-cyan-500"
          />
        </div>

        <button
          type="submit"
          className="h-11 rounded-full bg-gradient-to-r from-indigo-500 to-fuchsia-500 text-white font-medium tracking-wide hover:scale-105 transition-transform"
        >
          {editingTask ?
            "Update Task" :
            "Submit Task"
          }
        </button>
      </div>
    </form>



  )
}

export default TaskForm