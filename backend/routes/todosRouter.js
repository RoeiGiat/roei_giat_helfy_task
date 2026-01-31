const express = require("express");
const crypto = require("crypto");
const fs = require("fs");

const router = express.Router();
const dbPath = "db.json";

// Helper functions to read the JSON file (DB for this task)
const read = () => {
  try {
    if (!fs.existsSync(dbPath)) {
      fs.writeFileSync(dbPath, JSON.stringify([]));
      return [];
    }
    let rawData = fs.readFileSync(dbPath);
    return JSON.parse(rawData);
  } catch (err) {
    throw new Error();
  }
};

// Helper functions to write the JSON file (DB for this task)
const write = (data) => {
  try {
    fs.writeFileSync(dbPath, JSON.stringify(data, null, 2));
  } catch (err) {
    throw new Error();
  }
};

// Helper function to find task index by ID
const findById = (id) => {
  data = read();
  return data.findIndex((task) => task.id == id);
};

// Routes
router.get("/", (req, res, next) => {
  try {
    res.status(200).json(read());
  } catch (err) {
    next(err);
  }
});

router.post("/", (req, res, next) => {
  try {
    let data = read();
    const { title, description, priority } = req.body;
    const newTask = {
      id: crypto.randomBytes(16).toString("hex"), // generate id of the new task
      title,
      description: description || "",
      priority: priority || "low", // default priority
      completed: false,
      createdAt: new Date().toISOString(),
    };
    data.push(newTask);
    write(data);
    res.status(201).json(newTask);
  } catch (err) {
    next(err);
  }
});

router.patch("/:id/toggle", (req, res, next) => {
  try {
    let taskIndex = findById(req.params.id);
    let data = read();
    data[taskIndex].completed = !data[taskIndex].completed;
    write(data);
    res.status(200).json(data[taskIndex]);
  } catch (err) {
    next(err);
  }
});

router.delete("/:id", (req, res, next) => {
  try {
    let taskIndex = findById(req.params.id);
    let data = read();
    data.splice(taskIndex, 1);
    write(data);
    res.status(204).send();
  } catch (err) {
    next(err);
  }
});

router.put("/:id", (req, res, next) => {
  try {
    let taskIndex = findById(req.params.id);
    let data = read();
    const { title, description, priority, completed } = req.body;
    data[taskIndex] = {
      ...data[taskIndex], // cant change id or createdAt
      title: title ?? data[taskIndex].title,
      description: description ?? data[taskIndex].description,
      priority: priority ?? data[taskIndex].priority,
      completed: completed ?? data[taskIndex].completed,
    };
    write(data);
    res.status(200).json(data[taskIndex]);
  } catch (err) {
    next(err);
  }
});

module.exports = router;
