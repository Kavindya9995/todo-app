// import { Task } from "../api";

// export default function TaskList({ tasks, onDone }: { tasks: Task[], onDone: (id: number) => void }) {
//   return (
//     <div className="grid gap-3 w-96">
//       {tasks.map(task => (
//         <div key={task.id} className="bg-white p-3 rounded shadow flex justify-between items-center">
//           <div>
//             <h2 className="font-semibold">{task.title}</h2>
//             <p className="text-sm text-gray-600">{task.description}</p>
//           </div>
//           <button className="bg-green-500 text-white px-3 py-1 rounded" onClick={() => onDone(task.id!)}>Done</button>
//         </div>
//       ))}
//     </div>
//   );
// }




import { Task } from "../api";

export default function TaskList({ tasks, onDone }: { tasks: Task[], onDone: (id: number) => void }) {
  if (tasks.length === 0) {
    return <div className="no-tasks">No tasks yet! Click "Add Task" to create one.</div>;
  }

  return (
    <div className="task-list">
      {tasks.map(task => (
        <div key={task.id} className="task-card">
          <div className="task-info">
            <h3>{task.title}</h3>
            <p>{task.description}</p>
          </div>
          <button className="done-btn" onClick={() => onDone(task.id!)}>Done</button>
        </div>
      ))}
    </div>
  );
}
