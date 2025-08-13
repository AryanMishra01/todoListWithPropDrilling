import NewTodoForm from "./NewTodoForm";
import TodoListItem from "./TodoListItem";

export default function TodoList({
  completedTodos,
  incompleteTodos,
  onCompletedClicked,
  onDeleteClicked,
  onCreateClicked
}) {
  return (
    <div>
      <h1>Todo List</h1>
      <NewTodoForm onCreateClicked={onCreateClicked}/>
      <h2>Completed:</h2>
      {completedTodos.map((todo, index) => (
        <TodoListItem
          todo={todo}
          key={index}
          onDeleteClicked={onDeleteClicked}
        />
      ))}
      <h2>Incomplete:</h2>
      {incompleteTodos.map((todo, index) => (
        <TodoListItem
          todo={todo}
          key={index}
          onCompletedClicked={onCompletedClicked}
        />
      ))}
    </div>
  );
}
