const express = require("express");
const cors = require("cors");
const todosRouter = require("./routes/todosRouter");
const errorHandler = require("./middleware/errorHandler");

let app = express();
app.use(cors());
app.use(express.json());

app.use("/api/tasks", todosRouter);

// Bad URL error handler (no /api/tasks/...)
app.use((req, res) => {
  res.status(404).json({ message: "Route not found, please check the URL" });
});

// Global error handler
app.use(errorHandler);

app.listen(4000, () => {
  console.log("Server running...");
});