function Task({ title, completed }) {
    return (
        <li>
            <input type="checkbox" checked={completed} readOnly />
            <span>{title}</span>
        </li>
    )
}

export default Task;