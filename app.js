const express = require("express");
const app = express();

app.use(express.urlencoded({ extended: true }));

let todos = [];

app.get("/", (req, res) => {
  let taskList = "";

  todos.forEach((task, index) => {
    taskList += `
      <li>
        ${task}
        <a href="/delete/${index}">Delete</a>
      </li>
    `;
  });

  res.send(`
<h1>To-Do Application</h1>

<form action="/add" method="POST">
  <input type="text" name="task" placeholder="Enter Task" required>
  <button type="submit">Add Task</button>
</form>

<br>

<button onclick="toggleTasks()">View Tasks</button>

<div id="taskSection" style="display:none;">
  <h2>Task List</h2>
  <ul>
    ${taskList}
  </ul>
</div>

<script>
function toggleTasks() {
  const section = document.getElementById('taskSection');

  if(section.style.display === 'none'){
    section.style.display = 'block';
  } else {
    section.style.display = 'none';
  }
}
</script>
`);
});

app.post("/add", (req, res) => {
  todos.push(req.body.task);
  res.redirect("/");
});

app.get("/delete/:id", (req, res) => {
  todos.splice(req.params.id, 1);
  res.redirect("/");
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});