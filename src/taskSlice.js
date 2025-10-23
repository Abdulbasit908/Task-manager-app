import { createSlice } from '@reduxjs/toolkit';
import { loadTasks, saveTasks } from "./utils/localStorage";
import { toast } from 'react-hot-toast';

const initialState = {
  tasks: loadTasks(),
  editingTask: null,
};

const taskSlice = createSlice({
  name: 'tasks',
  initialState,
  reducers: {
    addTask: (state, action) => {
      const task = action.payload;
      state.tasks.push(task);
      saveTasks(state.tasks);
      toast.success("Task added successfully!");
    },

    deleteTask: (state, action) => {
      const id = action.payload
      const index = state.tasks.findIndex((i) => String(i.id) === String(id));
      if (index >= 0) {
        state.tasks.splice(index, 1);
        saveTasks(state.tasks);
        toast.success("Task Deleted")
      } else {
        console.warn("deleteTask: id not found:", id, "existing ids:", state.tasks.map(t=>t.id));
        toast.error(`Delete failed: task id not found (${id})`);
      }

    },
    setEditingTask: (state, action) => {
      state.editingTask = action.payload;
    },
    editTask: (state, action) => {
      const updated = action.payload;
      console.log("Trying to update:", updated.id);
      const index = state.tasks.findIndex(t => String(t.id) === String(updated.id));
      console.log("Found index:", index);
      if (index >= 0) {
        state.tasks[index] = updated;
        saveTasks(state.tasks);
        toast.success("Task updated successfully")
      } else {
        console.warn("Task not found for update", updated.id, "existing ids:", state.tasks.map(t=>t.id));
      }
    },
    toggleComplete: (state, action) => {
      const id = action.payload;
      const index = state.tasks.findIndex(t => String(t.id) === String(id));
      if (index >= 0) {
        state.tasks[index].completed = !state.tasks[index].completed;
        saveTasks(state.tasks);
      } else {
        console.warn("toggleComplete: id not found:", id, "existing ids:", state.tasks.map(t=>t.id));
      }
    }
  },
});

export const { addTask, deleteTask, editTask, toggleComplete, setEditingTask } = taskSlice.actions;
export default taskSlice.reducer;
