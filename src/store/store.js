import { configureStore } from "@reduxjs/toolkit";
import todosReducer from "./todosSlice";

/**
 * store
 * ─────
 * The single Redux store for the application.
 * configureStore automatically sets up Redux DevTools and redux-thunk.
 *
 * Slice: todos → managed by todosReducer
 */
const store = configureStore({
  reducer: {
    todos: todosReducer,
  },
});

export default store;
