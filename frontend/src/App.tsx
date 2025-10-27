// import { useEffect, useState } from "react";
// import { createTask, getTasks, markDone, Task } from "./api";
// import TaskForm from "./components/TaskForm";
// import TaskList from "./components/TaskList";

// export default function App() {
//   const [tasks, setTasks] = useState<Task[]>([]);

//   const loadTasks = async () => setTasks(await getTasks());

//   useEffect(() => { loadTasks(); }, []);

//   const handleAdd = async (title: string, description: string) => {
//     await createTask(title, description);
//     loadTasks();
//   };

//   const handleDone = async (id: number) => {
//     await markDone(id);
//     loadTasks();
//   };

//   return (
//     <div className="min-h-screen flex flex-col items-center p-6 bg-gray-100">
//       <h1 className="text-3xl font-bold mb-4">To-Do Tasks</h1>
//       <TaskForm onAdd={handleAdd} />
//       <TaskList tasks={tasks} onDone={handleDone} />
//     </div>
//   );
// }



import { useEffect, useState } from "react";
import { createTask, getTasks, markDone, Task } from "./api";
import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";


export default function App() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [showForm, setShowForm] = useState(false);

  const loadTasks = async () => setTasks(await getTasks());

  useEffect(() => { loadTasks(); }, []);

  const handleAdd = async (title: string, description: string) => {
    await createTask(title, description);
    loadTasks();
    setShowForm(false);
  };

  const handleDone = async (id: number) => {
    await markDone(id);
    loadTasks();
  };

  return (
    <div className="app">
      <h1>📝 My To-Do List</h1>

      <div className="card-container">
        <div className="card-header">
          <button className="add-btn" onClick={() => setShowForm(true)}>+ Add Task</button>
        </div>
        <TaskList tasks={tasks} onDone={handleDone} />
      </div>

      {showForm && (
        <div className="modal">
          <div className="overlay" onClick={() => setShowForm(false)}></div>
          <div className="modal-content">
            <h2>Add New Task</h2>
            <TaskForm onAdd={handleAdd} buttonText="Save" />
            <button className="close-btn" onClick={() => setShowForm(false)}>&times;</button>
          </div>
        </div>
      )}
    </div>
  );
}
