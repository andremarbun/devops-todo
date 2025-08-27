const express = require("express");
const app = express();

app.use(express.json());

let todos = [
  { id: 1, task: "Belajar Docker", done: false },
  { id: 2, task: "Setup CI/CD", done: false },
];

// GET semua todo
app.get("/todos", (req, res) => {
  res.json(todos);
});

// POST tambah todo
app.post("/todos", (req, res) => {
  const newTodo = { id: todos.length + 1, ...req.body, done: false };
  todos.push(newTodo);
  res.status(201).json(newTodo);
});

// PATCH update todo
app.patch("/todos/:id", (req, res) => {
  const todo = todos.find(t => t.id == req.params.id);
  if (!todo) return res.status(404).send("Todo not found");
  Object.assign(todo, req.body);
  res.json(todo);
});

// DELETE todo
app.delete("/todos/:id", (req, res) => {
  todos = todos.filter(t => t.id != req.params.id);
  res.sendStatus(204);
});

app.listen(3000, () => {
  console.log("App running on port 3000 🚀");
});
