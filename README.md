# Task Manager App

## Backend Setup
1. cd backend
2. npm install
3. npm start (runs on port 4000)

## Frontend Setup
1. cd frontend
2. npm install
3. npm start (runs on port 3000)

## API Endpoints
- GET /api/tasks – get all tasks
- POST /api/tasks – create a new task
- PUT /api/tasks/:id – update an existing task
- DELETE /api/tasks/:id – delete a task
- PATCH /api/tasks/:id/toggle – toggle task completion

## Assumptions and Design Decisions
- Tasks are duplicated in the frontend to implement an endless animated carousel
- Filtering (all / completed / pending) is handled on the frontend
- Add and Edit task actions are handled using a modal for better user experience

## Time Spent
- Backend API: ~70 minutes
- Frontend logic and components design: ~120 minutes
- Testing & Debugging: ~30 minutes
