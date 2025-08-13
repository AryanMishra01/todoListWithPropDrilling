import React from "react";
import { useState } from "react";

export default function NewTodoForm({ onCreateClicked }) {
  const [inputText, setInputText] = useState("");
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
          onCreateClicked(inputText);
          setInputText('');
        }}
      >
        Add Todo
      </button>
    </div>
  );
}
