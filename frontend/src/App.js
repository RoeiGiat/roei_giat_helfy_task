import { useState, useEffect } from "react";
import {
  getTasks,
  createTask,
  updateTask,
  deleteTask,
  toggleTaskCompletion,
} from "./services/tasks";
import TaskForm from "./components/TaskForm.js";
import TaskFilter from "./components/TaskFilter.js";
import TaskList from "./components/TaskList.js";
import SearchInput from "./components/SearchInput.js";
import "./styles/tasks.css";

function App() {
  const [tasks, setTasks] = useState([]);
  const [filter, setFilter] = useState("all");
  const [modalOpen, setModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [search, setSearch] = useState("");

  // Open modal for adding a new task
  const openAddModal = () => {
    setEditingTask(null);
    setModalOpen(true);
  };

  // Open modal for editing an existing task
  const openEditModal = (task) => {
    setEditingTask(task);
    setModalOpen(true);
  };

  const fetchTasks = async () => {
    try {
      const tasks = await getTasks();
      setTasks(tasks);
    } catch (err) {
      console.error(err);
    }
  };

  let toggle = async (id) => {
    try {
      await toggleTaskCompletion(id);
      fetchTasks();
    } catch (err) {
      console.log(err);
      alert("Failed to toggle task completion");
    }
  };

  let updateById = async (task) => {
    try {
      await updateTask(task.id, task);
      fetchTasks();
    } catch (err) {
      console.log(err);
      alert("Failed to update task");
    }
  };

  let deleteById = async (id) => {
    try {
      await deleteTask(id);
      fetchTasks();
    } catch (err) {
      console.log(err);
      alert("Failed to delete task");
    }
  };

  let create = async (task) => {
    try {
      await createTask(task);
      fetchTasks();
    } catch (err) {
      console.log(err);
      alert("Failed to add task");
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  return (
    <div style={{ padding: 20, maxWidth: 600, margin: "0 auto" }}>
      <h2>Task Manager</h2>

      <button className="add-task-btn" onClick={openAddModal}>
        Add Task
      </button>

      {modalOpen && (
        <TaskForm
          onSubmit={editingTask ? updateById : create}
          onClose={() => setModalOpen(false)}
          prevData={editingTask}
        />
      )}

      <SearchInput value={search} onChange={setSearch} />

      <TaskFilter value={filter} onChange={setFilter} />

      <TaskList
        tasks={tasks}
        filter={filter}
        search={search}
        onToggle={(id, completed) => toggle(id, { completed })}
        onDelete={deleteById}
        onUpdate={openEditModal}
      />
    </div>
  );
}

export default App;
