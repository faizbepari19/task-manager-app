import Task from "./components/Task";
import TaskForm from "./components/TaskForm";
import { useState } from "react";

function App() {
  const [tasks, setTasks] = useState([
    { id: 1, title: "Buy groceries", completed: false },
    { id: 2, title: "Learn React", completed: false },
    { id: 3, title: "Build Task Manager", completed: false },
  ]);

  const addTask = (title) => {
    const newTask = {
      id: tasks.length + 1, // simple id for now
      title,
      completed: false,
    };
    setTasks([...tasks, newTask]);
  };

  return (
    <div>
      <h1>Task Manager</h1>
      <TaskForm onAddTask={addTask} />
      <ul>
        {tasks.map((task) => {
          return (
            <Task
              key={task.id}
              title={task.title}
              completed={task.completed}
            />
          );
        })}
      </ul>
    </div>
  );
}

export default App;
