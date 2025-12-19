import { useEffect, useState } from "react";
import axios from "axios";

interface Task {
  id: string;
  title: string;
  description: string;
  dueDate: string;
  priority: string;
  status: string;
}

const OverdueTasks = () => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const token = localStorage.getItem("token");

  useEffect(() => {
    const fetchOverdueTasks = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/tasks/overdue", {
          headers: { Authorization: `Bearer ${token}` },
        });
        setTasks(res.data);
      } catch (err) {
        console.error("Error fetching overdue tasks:", err);
      }
    };

    fetchOverdueTasks();
  }, []);

  return (
    <div>
      <h2>Overdue Tasks</h2>
      {tasks.length === 0 ? (
        <p>No overdue tasks.</p>
      ) : (
        <ul>
          {tasks.map((task) => (
            <li key={task.id}>
              {task.title} - {task.status} - {task.priority} - Due:{" "}
              {new Date(task.dueDate).toLocaleDateString()}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default OverdueTasks;
