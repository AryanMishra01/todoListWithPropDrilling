import { useDispatch } from "react-redux"; //custom hook that lets redux know action has been occuring.
import { markTodoAsCompleted, deleteTodo } from "./todoSlice"; // importing the actions from the todoSlice
export default function TodoListItem({
  todo,
  //onCompletedClicked,
  //onDeleteClicked,
}) {
  const dispatch = useDispatch(); //using the dispatch function to send actions to the store

  return (
    <div>
      <h3>{todo.text}</h3>
      {todo.isCompleted ? <span>❌</span> : <span>✔️</span>}
      {todo.isCompleted ? (
        //<button onClick={() => onDeleteClicked(todo.text)}>Delete Item</button> : <button onClick={() => onCompletedClicked(todo.text)}>Mark as Complete</button> }
        <button onClick={() => dispatch(deleteTodo(todo.text))}>Delete Item</button>
      ) : (
        <button onClick={() => dispatch(markTodoAsCompleted(todo.text))}>
          Mark as Complete
        </button>
      )}
    </div>
  );
}
