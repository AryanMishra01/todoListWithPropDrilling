# React + Vite
# TodoList with propDrilling
# Why do we need Redux ?
   - State management for large application is difficult
   - Sharing state between components usually lead to "props drilling"
   - A large, unrestricted global state leads to chaos.  (e.g React Context)

   # Solution
   - Global state + Strict Rules = Redux
#  How does Redux work?
   * Parts of Redux
       -  The Redux "store" - the centralized state for our application.
                       a.  Cannot be modified directly. 
                       [Note: Components can only change the state by triggering actions]
       -  Redux "actions"- components trigger these when something happens
       - Reducers - define how the Redux store should change when a specific action     happens. 

# Unidirectional Data Flow:
    - A component triggers an action.
    - Reducers determine what changes should be made to the store.
    - The store is updated.
    - Components receive the updated state.
    - Repeat.

# Installation:
   - npm install @reduxjs/toolkit react-redux

# Steps: 
   - main.jsx
   1. Create a store:  import {configureStore } from '@reduxjs/toolkit'
   2. import { Provider } from 'react-redux' //used to connect the store to the app

   -todoSlice.js
   1. Create a slice: import { createSlice } from "@reduxjs/toolkit";
   2. Make initial state and reducers actions and exporting them

   - TodoList.jsx
   1. import { useSelector } from "react-redux"; // Importing useSelector to access the Redux store
   
# Dispatch Actions:
    - TodoListItem.jsx
    1. import { useDispatch } from "react-redux"; //custom hook that lets redux know action has been occuring.
import { markTodoAsCompleted, deleteTodo } from "./todoSlice";
  // importing the actions from the todoSlice