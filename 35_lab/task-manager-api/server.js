const express = require("express");
const bodyParser = require("body-parser");
const { v4: uuidv4 } = require("uuid");

const app = express();
const PORT = 3000;

// Middleware
app.use(bodyParser.json());

// In-memory database
let tasks = [];

/*
Task Structure:
{
    id: string,
    title: string,
    status: "pending" | "completed"
}
*/

//////////////////////////////////////////////////
// 1. CREATE TASK (POST)
//////////////////////////////////////////////////
app.post("/tasks", (req, res) => {
    const { title } = req.body;

    if (!title) {
        return res.status(400).json({ message: "Title is required" });
    }

    const newTask = {
        id: uuidv4(),
        title,
        status: "pending"
    };

    tasks.push(newTask);

    res.status(201).json({
        message: "Task created successfully",
        task: newTask
    });
});

//////////////////////////////////////////////////
// 2. GET ALL TASKS (GET)
//////////////////////////////////////////////////
app.get("/tasks", (req, res) => {
    res.json({
        count: tasks.length,
        tasks: tasks
    });
});

//////////////////////////////////////////////////
// 3. UPDATE TASK STATUS (PUT)
//////////////////////////////////////////////////
app.put("/tasks/:id", (req, res) => {
    const { id } = req.params;
    const { status } = req.body;

    if (!["pending", "completed"].includes(status)) {
        return res.status(400).json({
            message: "Status must be 'pending' or 'completed'"
        });
    }

    const task = tasks.find(t => t.id === id);

    if (!task) {
        return res.status(404).json({ message: "Task not found" });
    }

    task.status = status;

    res.json({
        message: "Task updated successfully",
        task
    });
});

//////////////////////////////////////////////////
// 4. DELETE COMPLETED TASK (DELETE)
//////////////////////////////////////////////////
app.delete("/tasks/:id", (req, res) => {
    const { id } = req.params;

    const taskIndex = tasks.findIndex(t => t.id === id);

    if (taskIndex === -1) {
        return res.status(404).json({ message: "Task not found" });
    }

    if (tasks[taskIndex].status !== "completed") {
        return res.status(400).json({
            message: "Only completed tasks can be deleted"
        });
    }

    const deletedTask = tasks.splice(taskIndex, 1);

    res.json({
        message: "Task deleted successfully",
        task: deletedTask[0]
    });
});

//////////////////////////////////////////////////
// START SERVER
//////////////////////////////////////////////////
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});