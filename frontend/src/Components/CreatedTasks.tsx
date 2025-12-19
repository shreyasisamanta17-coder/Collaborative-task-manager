import { useEffect, useState } from "react";
import axios from "../api/axios";

type Task = {
  id: string;
  title: string;
  description: string;
  priority: string;
  status: string;
  dueDate: string;
};

const TaskList = () => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTasks = async () => {
      try {
        const token = localStorage.getItem("token");

        const res = await axios.get("/tasks/created", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        setTasks(res.data);
      } catch (err) {
        console.error("Failed to load tasks", err);
      } finally {
        setLoading(false);
      }
    };

    fetchTasks();
  }, []);

  if (loading) return <p>Loading tasks...</p>;

  if (tasks.length === 0)
    return <p>No tasks created yet.</p>;

  return (
    <div>
      {tasks.map((task) => (
        <div key={task.id} style={{ border: "1px solid #ccc", margin: "10px", padding: "10px" }}>
          <h4>{task.title}</h4>
          <p>{task.description}</p>
          <p>Priority: {task.priority}</p>
          <p>Status: {task.status}</p>
          <p>Due: {new Date(task.dueDate).toLocaleDateString()}</p>
        </div>
      ))}
    </div>
  );
};

export default TaskList;
