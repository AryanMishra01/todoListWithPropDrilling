import { useSelector } from "react-redux"; // Importing useSelector to access the Redux store
import NewTodoForm from "./NewTodoForm";
import TodoListItem from "./TodoListItem";

// export default function TodoList({
//   completedTodos,
//   incompleteTodos,
//   onCompletedClicked,
//   onDeleteClicked,
//   onCreateClicked
// )}
export default function TodoList() {
  const todos = useSelector((state) => state.todos.value); // Accessing the todos from the Redux store
  return (
    <div>
      <h1>Todo List</h1>
     {/* <NewTodoForm onCreateClicked={onCreateClicked}/> */}
       <NewTodoForm />
      <h2>Completed:</h2>
      {/* {completedTodos.map((todo, index) => ( */}
      {todos.map((todo, index) => (
        <TodoListItem
          todo={todo}
          key={index}
          //onDeleteClicked={onDeleteClicked}
        />
      ))}
      <h2>Incomplete:</h2>
      {/* {incompleteTodos.map((todo, index) => ( */}
      {todos.map((todo, index) => (
        <TodoListItem
          todo={todo}
          key={index}
          //onCompletedClicked={onCompletedClicked}
        />
      ))}
    </div>
  );
}
