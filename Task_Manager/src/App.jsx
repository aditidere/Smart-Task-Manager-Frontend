import TaskList from "./TaskList";
import TaskForm from "./TaskForm";
import { useState, useEffect } from "react";
import "./App.css";

const API_BASE = "https://task-manager-backend-2-xrai.onrender.com";


function App() {
  const [tasks, setTasks] = useState([]);
  const [filter, setFilter] = useState("all");
  const [loading, setLoading] = useState(true);

  
  useEffect(() => {
    fetch(`${API_BASE}/tasks`)
      .then(res => res.json())
      .then(data => {
        setTasks(data);
        setLoading(false);
      })
      .catch(err => {
        console.error("Failed to load tasks", err);
        setLoading(false);
      });
  }, []);


  function handleTaskSubmit(title) {
    fetch(`${API_BASE}/tasks`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        title: title,
        completed: false
      })
    })
      .then(res => res.json())
      .then(newTask => {
        setTasks(prev => [...prev, newTask]);
      })
      .catch(err => console.error("Create failed", err));
  }

 
  function deleteTask(id) {
    fetch(`${API_BASE}/tasks/${id}`, {
      method: "DELETE"
    })
      .then(() => {
        setTasks(prev => prev.filter(task => task.id !== id));
      })
      .catch(err => console.error("Delete failed", err));
  }

  
  function toggleTask(id) {
    fetch(`${API_BASE}/tasks/${id}/toggle`, {
      method: "PUT"
    })
      .then(res => res.json())
      .then(updatedTask => {
        setTasks(prev =>
          prev.map(task =>
            task.id === updatedTask.id ? updatedTask : task
          )
        );
      })
      .catch(err => console.error("Toggle failed", err));
  }

  const filteredTasks = tasks.filter(task => {
    if (filter === "completed") return task.completed;
    if (filter === "pending") return !task.completed;
    return true;
  });

  const completedCount = tasks.filter(t => t.completed).length;

  if (loading) {
    return <h2 style={{ textAlign: "center" }}>Loading tasks...</h2>;
  }

  return (
    <div className="app">
      <div className="container">
        <h1>Smart Task Manager</h1>

        <TaskForm handleTaskSubmit={handleTaskSubmit} />

        <div className="filter-buttons" style={{ margin: "10px 0" }}>
          <button onClick={() => setFilter("all")}>All</button>
          <button onClick={() => setFilter("completed")}>Completed</button>
          <button onClick={() => setFilter("pending")}>Pending</button>
        </div>

        <p>
          Total: {tasks.length} | Completed: {completedCount}
        </p>

        <TaskList
          tasks={filteredTasks}
          onDelete={deleteTask}
          onToggle={toggleTask}
        />
      </div>
      

    </div>
  );
}

export default App;
