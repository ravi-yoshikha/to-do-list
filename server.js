const express = require("express");
const bodyParser = require("body-parser");

const app = express();
const port = 3000;
app.set("view engine", "ejs");
app.use(bodyParser.urlencoded({ extended: true }));
// serve static assets from the frontend public folder
app.use(express.static("frontend/public"));

let tasks = [];

app.get("/", (req, res) => {
  res.render("index", { tasks: tasks });
});

app.post("/add", (req, res) => {
  const task = req.body.task;
  if (task) {
    tasks.push(task);
  }
  res.redirect("/");
});

app.post("/delete", (req, res) => {
  // body-parser returns strings so convert to a number
  const index = parseInt(req.body.index, 10);
  if (!isNaN(index) && index >= 0 && index < tasks.length) {
    tasks.splice(index, 1);
  }
  res.redirect("/");
});

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});
