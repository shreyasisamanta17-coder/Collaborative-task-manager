import { useState, useEffect } from "react";

import axios from "../api/axios";


const TaskForm = ({ editingTask }: { editingTask?: any }) => {
  useEffect(() => {
  if (editingTask) {
    setTitle(editingTask.title);
    setDescription(editingTask.description);
    setPriority(editingTask.priority);
    setDueDate(editingTask.dueDate.split("T")[0]);
  }
}, [editingTask]);

  const user = JSON.parse(localStorage.getItem("user") || "{}");
const assignedToId = user.id; // current logged-in user
const status = "TODO"; // default for new tasks
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [priority, setPriority] = useState("LOW");

  const token = localStorage.getItem("token");

 
  const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();

  const dueDateObj = new Date(dueDate);
  if (isNaN(dueDateObj.getTime())) {
    alert("Invalid due date!");
    return;
  }

 console.log({
  title,
  description,
  dueDate: new Date(dueDate).toISOString(),
  priority,
  status,
  assignedToId
});
console.log("TOKEN FROM LOCALSTORAGE:", token);

  try {
    await axios.post("/tasks", {
  title,
  description,
  dueDate: new Date(dueDate).toISOString(),
  priority,
  status
});

    alert("Task created successfully!");
    window.location.reload();

    setTitle("");
    setDescription("");
    setDueDate("");
    setPriority("LOW");
  } catch (err) {
    console.error("Error creating task:", err);
    alert("Failed to create task");
  }
};


  return (
    <form onSubmit={handleSubmit}>
      <h2>Create New Task</h2>

      <input
        type="text"
        placeholder="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        required
      />

      <br />

      <textarea
        placeholder="Description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />

      <br />

      <input
        type="date"
        value={dueDate}
        onChange={(e) => setDueDate(e.target.value)}
        required
      />

      <br />

      <select value={priority} onChange={(e) => setPriority(e.target.value)}>
        <option value="LOW">LOW</option>
        <option value="MEDIUM">MEDIUM</option>
        <option value="HIGH">HIGH</option>
        <option value="URGENT">URGENT</option>
      </select>

      <br />

      <button type="submit">Create Task</button>
    </form>
  );
};

export default TaskForm;
