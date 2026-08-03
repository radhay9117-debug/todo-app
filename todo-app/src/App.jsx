import { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState(() => {
    const savedTasks = localStorage.getItem("tasks");
    return savedTasks ? JSON.parse(savedTasks) : [];
  });

  const [search, setSearch] = useState("");
  const [filter, setFilter] =useState("All");
  const [editIndex, setEditIndex] = useState(null);
  const [editTask, setEditTask] = useState("");
  const [priority, setPriority] = useState("Medium");
  const [dueDate, setDueDate] = useState("");
  const [category, setCategory] = useState("Study");
  const [darkMode, setDarkMode] = useState(false);
  const [categoryFilter, setCategoryFilter] = useState("All");



  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  const addTask = () => {
    if (task.trim() === "") return;

    setTasks([
      ...tasks,
{
  text: task,
  completed: false,
  priority: priority,
  dueDate: dueDate,
  category: category,
}


    ]);

    setTask("");
    setPriority("Medium");
    setDueDate("");
    setCategory("Study");
  };

  const deleteTask = (index) => {
    const updatedTasks = [...tasks];
    updatedTasks.splice(index, 1);
    setTasks(updatedTasks);
  };

  const toggleComplete = (index) => {
    const updatedTasks = [...tasks];
    updatedTasks[index].completed = !updatedTasks[index].completed;
    setTasks(updatedTasks);
  };

  const saveEdit = () => {
    if (editTask.trim() === "") return;

    const updatedTasks = [...tasks];
    updatedTasks[editIndex].text = editTask;

    setTasks(updatedTasks);
    setEditIndex(null);
    setEditTask("");
  };
const completedTasks = tasks.filter((task) => task.completed).length;

const progress =
  tasks.length === 0
    ? 0
    : Math.round((completedTasks / tasks.length) * 100);
  return (
<div className={`container ${darkMode ? "dark" : ""}`}>
      <h1>My Todo App</h1>
      <button
  className="dark-btn"
  onClick={() => setDarkMode(!darkMode)}
>
  {darkMode ? "☀️ Light Mode" : "🌙 Dark Mode"}
</button>

      <p>Total Tasks: {tasks.length}</p>

      <div className="input-section">

        <p>
  Completed: {completedTasks} / {tasks.length}
</p>

<div className="progress-bar">
  <div
    className="progress-fill"
    style={{ width: `${progress}%` }}
  ></div>
</div>

<p>{progress}% Completed</p>
        <input
          type="text"
          placeholder="Enter Task"
          value={editIndex !== null ? editTask : task}
          onChange={(e) =>
            editIndex !== null
              ? setEditTask(e.target.value)
              : setTask(e.target.value)
          }
        />

        <input
          type="date"
          value={dueDate}
          onChange={(e) => setDueDate(e.target.value)}
        />

        <select
          value={priority}
          onChange={(e) => setPriority(e.target.value)}
        >
          <option value="High">High</option>
          <option value="Medium">Medium</option>
          <option value="Low">Low</option>
        </select>
        <select
  value={category}
  onChange={(e) => setCategory(e.target.value)}
>
  <option value="Study">📚 Study</option>
  <option value="Work">💼 Work</option>
  <option value="Personal">🏠 Personal</option>
</select>

        <button onClick={editIndex !== null ? saveEdit : addTask}>
          {editIndex !== null ? "Save" : "Add Task"}
        </button>
      </div>

      <input
        className="search-input"
        type="text"
        placeholder="Search Task..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
      <select
  value={categoryFilter}
  onChange={(e) => setCategoryFilter(e.target.value)}
>
  <option value="All">All Categories</option>
  <option value="Study">📚 Study</option>
  <option value="Work">💼 Work</option>
  <option value="Personal">🏠 Personal</option>
</select>
    <select
    value={filter}
    onChange={(e) => setFilter(e.target.value)}
    >
      <option value="All">All Tasks</option>
      <option value="Completed">Completed</option>
      <option value="Pending">Pending</option>
            
    
    
    
    </select>



      <ul>
{tasks
  .filter((item) =>
    item.text.toLowerCase().includes(search.toLowerCase())
  )
  .filter((item) => {
    if (filter === "Completed") return item.completed;
    if (filter === "Pending") return !item.completed;
    return true;
  })


  .filter((item) => {
  if (categoryFilter === "All") return true;
  return item.category === categoryFilter;
})
  .sort((a, b) => {
    const order = {
      High: 1,
      Medium: 2,
      Low: 3,
    };

    return order[a.priority] - order[b.priority];
  })
  .map((item, index) => (

<li
  key={index}
  className={`${
    item.completed
      ? "completed"
      : item.dueDate &&
        new Date(item.dueDate) < new Date().setHours(0, 0, 0, 0)
      ? "overdue"
      : ""
  }`}
>
            
              <div>
                <strong>{item.text}</strong>
                <p>Priority: {item.priority}</p>
                <p>Due Date: {item.dueDate || "Not Set"}</p>
               <p>Category: {item.category}</p>
                {item.dueDate &&
 !item.completed &&
 new Date(item.dueDate) < new Date() && (
   <p style={{ color: "red", fontWeight: "bold" }}>
     ⚠️ Overdue
   </p>
)}
              </div>

              <div className="task-buttons">
                <button onClick={() => toggleComplete(index)}>
                  {item.completed ? "Undo" : "Done"}
                </button>

                <button
                  onClick={() => {
                    setEditIndex(index);
                    setEditTask(item.text);
                  }}
                >
                  Edit
                </button>

                <button onClick={() => deleteTask(index)}>
                  Delete
                </button>
              </div>
            </li>
          ))}
      </ul>
    </div>
  );
}

export default App;