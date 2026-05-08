import { createSlice } from "@reduxjs/toolkit";

/**
 * todosSlice
 * ──────────
 * Manages the global task list via Redux Toolkit's createSlice.
 *
 * State shape:
 *   {
 *     tasks : Task[]          — array of { id, description, isDone }
 *     filter: "all"|"done"|"notDone"
 *   }
 *
 * Each Task:
 *   id          – unique string (crypto.randomUUID)
 *   description – string
 *   isDone      – boolean
 */

const initialState = {
  tasks: [
    { id: "1", description: "Learn Redux Toolkit", isDone: true },
    { id: "2", description: "Build a todo app with global state", isDone: false },
    { id: "3", description: "Connect React components to the store", isDone: false },
  ],
  filter: "all", // "all" | "done" | "notDone"
};

const todosSlice = createSlice({
  name: "todos",
  initialState,
  reducers: {
    /**
     * addTask — appends a new task to the list.
     * Payload: { description: string }
     */
    addTask(state, action) {
      state.tasks.push({
        id: crypto.randomUUID(),
        description: action.payload.description,
        isDone: false,
      });
    },

    /**
     * editTask — updates the description of an existing task.
     * Payload: { id: string, description: string }
     */
    editTask(state, action) {
      const task = state.tasks.find((t) => t.id === action.payload.id);
      if (task) task.description = action.payload.description;
    },

    /**
     * toggleTask — flips the isDone flag.
     * Payload: { id: string }
     */
    toggleTask(state, action) {
      const task = state.tasks.find((t) => t.id === action.payload.id);
      if (task) task.isDone = !task.isDone;
    },

    /**
     * setFilter — changes which tasks are visible.
     * Payload: "all" | "done" | "notDone"
     */
    setFilter(state, action) {
      state.filter = action.payload;
    },
  },
});

export const { addTask, editTask, toggleTask, setFilter } = todosSlice.actions;

// ── Selectors ──────────────────────────────────────────────────────────────

/** Returns all tasks, unfiltered */
export const selectAllTasks = (state) => state.todos.tasks;

/** Returns the active filter string */
export const selectFilter = (state) => state.todos.filter;

/**
 * selectVisibleTasks
 * Derives the filtered task array from state so components don't
 * duplicate this logic.
 */
export const selectVisibleTasks = (state) => {
  const { tasks, filter } = state.todos;
  if (filter === "done")    return tasks.filter((t) => t.isDone);
  if (filter === "notDone") return tasks.filter((t) => !t.isDone);
  return tasks;
};

export default todosSlice.reducer;
