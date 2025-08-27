import Task from "./components/Task";

function App() {
  const tasks = [
    { id: 1, title: "Buy groceries", completed: false },
    { id: 2, title: "Learn React", completed: false },
    { id: 3, title: "Build Task Manager", completed: false },
  ];
  
  return (
    <div>
      <h1>Task Manager</h1>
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
