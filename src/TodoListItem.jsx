export default function TodoListItem({ todo, onCompletedClicked, onDeleteClicked }) {
  return (
    <div>
      <h3>{todo.text}</h3>
      {todo.isCompleted ? <span>❌</span> : <span>✔️</span>}
      {todo.isCompleted ? 
      <button onClick={() => onDeleteClicked(todo.text)}>Delete Item</button>
      : <button onClick={() => onCompletedClicked(todo.text)}>Mark as Complete</button> }
    </div>
  );
}