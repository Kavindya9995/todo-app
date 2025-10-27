import request from "supertest";
import app from "../app";
import { pool } from "../db";

beforeAll(async () => {
  await pool.query("DELETE FROM task");
});

afterAll(async () => {
  await pool.end();
});

describe("Task API", () => {
  it("creates a new task", async () => {
    const res = await request(app).post("/api/tasks").send({ title: "Test task", description: "testing" });
    expect(res.status).toBe(200);
    expect(res.body.title).toBe("Test task");
  });

  it("returns at most 5 tasks", async () => {
    for (let i = 0; i < 6; i++) {
      await request(app).post("/api/tasks").send({ title: `Task ${i}` });
    }
    const res = await request(app).get("/api/tasks");
    expect(res.body.length).toBeLessThanOrEqual(5);
  });
});
