import express, { Request, Response } from "express";
import { pool } from "../db";
import { Task } from "../types/Task";

const router = express.Router();

router.get("/", async (_req: Request, res: Response) => {
  const result = await pool.query("SELECT * FROM task WHERE completed = false ORDER BY id DESC LIMIT 5");
  res.json(result.rows);
});

router.post("/", async (req: Request, res: Response) => {
  const { title, description } = req.body as Task;
  if (!title) return res.status(400).json({ error: "Title is required" });

  const result = await pool.query(
    "INSERT INTO task (title, description, completed) VALUES ($1, $2, false) RETURNING *",
    [title, description]
  );
  res.json(result.rows[0]);
});

router.put("/:id/done", async (req: Request, res: Response) => {
  const { id } = req.params;
  await pool.query("UPDATE task SET completed = true WHERE id = $1", [id]);
  res.json({ message: "Task marked as done" });
});

export default router;
