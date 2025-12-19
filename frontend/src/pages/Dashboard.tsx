import { useEffect, useState } from "react";
import axios from "../api/axios";
import TaskForm from "../Components/TaskForm";
import TaskList from "../Components/TaskList";

const Dashboard = () => {
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    const fetchUser = async () => {
      const token = localStorage.getItem("token");
      const res = await axios.get("/users/me", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setUser(res.data);
    };

    fetchUser();
  }, []);

  if (!user) return <div>Loading...</div>;

  return (
    <div>
      <h2>Welcome {user.name}</h2>
      <p>{user.email}</p>

      <TaskForm />

      <h3>Created Tasks</h3>
      <TaskList />
    </div>
  );
};

export default Dashboard;
