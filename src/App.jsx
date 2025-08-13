//import { useState } from "react";
import "./App.css";
import TodoList from "./TodoList";

function App() {
  //   function createTodo(text) {
  //   setIncompleteTodos([...incompleteTodos, { text, isCompleted: false }]);
  // }
  // const [completedTodos, setCompletedTodos] = useState([
  //   { text: "Take out the trash", isCompleted: true },
  //   { text: "Do the dishes", isCompleted: true },
  // ]);

  // const [incompleteTodos, setIncompleteTodos] = useState([
  //   { text: "Walk the dog", isCompleted: false },
  //   { text: "Finish homework", isCompleted: false },
  // ]);

  // function markAsCompleted(text) {
  //   setIncompleteTodos(incompleteTodos.filter((todo) => todo.text !== text));
  //   setCompletedTodos([
  //     ...completedTodos,
  //     { ...incompleteTodos.find(todo => todo.text === text), isCompleted: true}
  //   ])
  // }

  // function deleteTodo(text) {
  //   setCompletedTodos(completedTodos.filter((todo) => todo.text !== text));
  // }


  return (
    <>
      <TodoList
       // completedTodos={completedTodos}
        //incompleteTodos={incompleteTodos}
        //onCompletedClicked={markAsCompleted}
       // onDeleteClicked={deleteTodo}
       // onCreateClicked={createTodo}
      />
    </>
  );
}

export default App;
