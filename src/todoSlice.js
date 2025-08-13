import { createSlice } from "@reduxjs/toolkit";
// Importing createSlice from Redux Toolkit to create a slice of the store

export const todoSlice = createSlice({
  name: "todos",
  initialState: {
    value: [{
        text: 'Go to the store',
        isCompleted: true,
    }, {
        text: 'New Todo',
        isCompleted: false,
    }],
  },
  reducers: {
    createTodo: (state, action) => {
        state.value = [...state.value, {
            text: action.payload,
            isCompleted: false,
        }]
    },
    markTodoAsCompleted: (state, action) => {
        const text = action.payload
        const todo = state.value.find(todo => todo.text === text);
        todo.isCompleted = true;
    },
    deleteTodo: (state, action) => {
        const text = action.payload
        state.value = state.value.filter(todo => todo.text !== text);   
    },
  }
});

export const { createTodo, markTodoAsCompleted, deleteTodo } = todoSlice.actions; 
// Exporting the actions to be used in components