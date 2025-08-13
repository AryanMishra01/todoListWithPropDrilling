import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import {configureStore } from '@reduxjs/toolkit'  //importing store from redux toolkit
import { Provider } from 'react-redux' //used to connect the store to the app
import {todoSlice} from './todoSlice' //importing the todo reducer
import './index.css'
import App from './App.jsx'

//creating store
const store = configureStore({
  reducer: {
    todos: todoSlice.reducer, //adding the todo reducer to the store
  },
})

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Provider store={store}>
    <App />
    </Provider>
  </StrictMode>,
)
