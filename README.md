# todo-app
To do App


This is a simple To-Do Task web application that allows users to create, view, and complete tasks. The most recent 5 tasks are displayed on the UI, and completed tasks are removed from the list.

## Table of Contents
- [Features](#features)
- [Tech Stack](#tech-stack)
- [System Architecture](#system-architecture)
- [Database Design](#database-design)
- [Setup & Installation](#setup--installation)
- [Running the Project](#running-the-project)
- [Testing](#testing)

---

## Features
- Create new tasks with a title and description.
- Display the most recent 5 tasks.
- Mark tasks as completed; completed tasks are removed from the UI.
- Fully Dockerized setup for frontend, backend, and database.

---

## Tech Stack
- **Frontend:** React (or your chosen framework)
- **Backend:** Node.js with Express (or your chosen backend language/framework)
- **Database:** PostgreSQL
- **Containerization:** Docker & Docker Compose

---

## System Architecture


- **Frontend:** Single Page Application (SPA) allowing users to add and complete tasks.
- **Backend API:** REST API with endpoints to create tasks, list tasks, and mark tasks as completed.
- **Database:** Stores tasks in a table named `task`.

---

## Database Design
Table: `task`

| Column      | Type         | Description                  |
|------------|-------------|------------------------------|
| id         | SERIAL      | Primary key                  |
| title      | VARCHAR     | Task title                   |
| description| TEXT        | Task description             |
| completed  | BOOLEAN     | Task completion status       |
| created_at | TIMESTAMP   | Timestamp of task creation   |

---

## Setup & Installation

### Prerequisites
- Docker & Docker Compose installed
- Linux environment (or WSL on Windows)

### Steps
1. Clone the repository:
```bash
git clone [REPO_URL]
cd [PROJECT_FOLDER]

2. Build

docker-compose up --build

Access frontend : http://localhost:3000
Access backend : http://localhost:5000

Testing 

backend : docker exec -it [backend_container_name] npm test

frontend : docker exec -it [frontend_container_name] npm test



