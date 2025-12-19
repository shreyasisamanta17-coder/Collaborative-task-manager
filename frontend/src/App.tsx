import CreatedTasks from "./Components/CreatedTasks";
import OverdueTasks from "./Components/OverdueTasks";
import TaskForm from "./Components/TaskForm";

function App() {
  return (
    <div>
      <h1>My Task Manager</h1>
      <CreatedTasks />
      <OverdueTasks />
      <TaskForm />
    </div>
  );
}

export default App;