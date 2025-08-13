import React from "react";
import { useState } from "react";
import { useDispatch } from "react-redux";
import { createTodo } from "./todoSlice";

//export default function NewTodoForm({ onCreateClicked }) {
export default function NewTodoForm() {
  const [inputText, setInputText] = useState("");
  const dispatch = useDispatch();

  return (
    <div>
      <input
        type="text"
        placeholder="New Todo"
        value={inputText}
       onChange={(e) => setInputText(e.target.value)}
      />
      <button
        onClick={() => {
          //onCreateClicked(inputText);
          dispatch(createTodo(inputText));
          // Reset the input field after adding a todo  
          setInputText('');
        }}
      >
        Add Todo
      </button>
    </div>
  );
}
