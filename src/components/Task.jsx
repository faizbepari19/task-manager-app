function Task({ id, title, completed, onToggle, onDelete }) {
  return (
    <li>
      <input
        type="checkbox"
        checked={completed}
        onChange={() => onToggle(id)} // call parent when checkbox changes
      />
      <span style={{ textDecoration: completed ? "line-through" : "none" }}>
        {title}
      </span>
      <button onClick={() => onDelete(id)}>❌</button>
    </li>
  );
}

export default Task;