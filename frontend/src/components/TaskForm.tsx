// import { useState } from "react";

// export default function TaskForm({ onAdd }: { onAdd: (t: string, d: string) => void }) {
//   const [title, setTitle] = useState("");
//   const [desc, setDesc] = useState("");

//   const handleSubmit = (e: React.FormEvent) => {
//     e.preventDefault();
//     if (!title) return;
//     onAdd(title, desc);
//     setTitle(""); setDesc("");
//   };

//   return (
//     <form onSubmit={handleSubmit} className="flex flex-col gap-2 mb-6 w-96">
//       <input className="border p-2 rounded" placeholder="Title" value={title} onChange={e => setTitle(e.target.value)} />
//       <textarea className="border p-2 rounded" placeholder="Description" value={desc} onChange={e => setDesc(e.target.value)} />
//       <button className="bg-blue-600 text-white rounded p-2">Add</button>
//     </form>
//   );
// }


import { useState } from "react";

interface TaskFormProps {
  onAdd: (title: string, desc: string) => void;
  buttonText?: string;
}

export default function TaskForm({ onAdd, buttonText = "Add Task" }: TaskFormProps) {
  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    onAdd(title, desc);
    setTitle(""); setDesc("");
  };

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <input 
        type="text" 
        placeholder="Task Title" 
        value={title} 
        onChange={(e) => setTitle(e.target.value)} 
      />
      <textarea 
        placeholder="Task Description" 
        value={desc} 
        onChange={(e) => setDesc(e.target.value)}
        rows={3}
      />
      <button type="submit">{buttonText}</button>
    </form>
  );
}
