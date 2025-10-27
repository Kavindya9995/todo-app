// import express from "express";
// import cors from "cors";
// import { pool } from "./db";
// import taskRoutes from "./routes/taskRoutes";

// const app = express();
// app.use(cors());
// app.use(express.json());

// const createTable = async () => {
//   await pool.query(`
//     CREATE TABLE IF NOT EXISTS task (
//       id SERIAL PRIMARY KEY,
//       title VARCHAR(255),
//       description TEXT,
//       completed BOOLEAN DEFAULT false,
//       created_at TIMESTAMP DEFAULT NOW()
//     )
//   `);
// };
// createTable();

// app.use("/api/tasks", taskRoutes);

// const PORT = process.env.PORT || 5000;
// app.listen(PORT, () => console.log(`🚀 Backend running on port ${PORT}`));

// export default app;

import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { pool } from "./db";
import taskRoutes from "./routes/taskRoutes";

dotenv.config(); // Load environment variables

const app = express();

// Enable CORS properly using .env
app.use(
  cors({
    origin: process.env.CORS_ORIGIN || "http://localhost:3000",
    credentials: true,
  })
);

app.use(express.json());

// ✅ Function to create the table with retry logic (waits until DB is ready)
const createTable = async () => {
  let connected = false;
  for (let i = 1; i <= 10; i++) {
    try {
      await pool.query(`
        CREATE TABLE IF NOT EXISTS task (
          id SERIAL PRIMARY KEY,
          title VARCHAR(255),
          description TEXT,
          completed BOOLEAN DEFAULT false,
          created_at TIMESTAMP DEFAULT NOW()
        );
      `);
      console.log("✅ Task table is ready.");
      connected = true;
      break;
    } catch (err: any) {
      console.log(`⏳ DB not ready (attempt ${i})... retrying in 3s`);
      await new Promise((res) => setTimeout(res, 3000));
    }
  }
  if (!connected) {
    console.error("❌ Could not connect to PostgreSQL after 10 attempts.");
    process.exit(1);
  }
};

// Run table creation when the app starts
createTable();

app.use("/api/tasks", taskRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Backend running on port ${PORT}`));

export default app;

