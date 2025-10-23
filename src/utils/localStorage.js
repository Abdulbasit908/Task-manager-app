export const loadTasks = () =>{
  try {
    const data = localStorage.getItem("taskItems")
    return data ? JSON.parse(data) : []
  } catch (error) {
    console.error("Failed to load tasks:", error);
    return []
  }
}

export const saveTasks = (tasks) => {
  try {
    localStorage.setItem("taskItems", JSON.stringify(tasks));
  } catch (error) {
    console.error("Failed to save tasks:", error);
  }
};