const BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

export interface Task {
  id?: number;
  title: string;
  description?: string;
  completed?: boolean;
  created_at?: string;
}

export async function getTasks(): Promise<Task[]> {
  const res = await fetch(`${BASE_URL}/api/tasks`);
  return res.json();
}

export async function createTask(title: string, description: string): Promise<Task> {
  const res = await fetch(`${BASE_URL}/api/tasks`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title, description }),
  });
  return res.json();
}

export async function markDone(id: number): Promise<void> {
  await fetch(`${BASE_URL}/api/tasks/${id}/done`, { method: "PUT" });
}
