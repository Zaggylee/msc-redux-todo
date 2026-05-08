# Redux ToDo App

A React + Redux Toolkit todo application demonstrating global state management.

## Running locally

```bash
npm install
npm run dev
# → http://localhost:5173
```

## Project structure

```
src/
  main.jsx                  # Entry — wraps app in <Provider store={store}>
  App.jsx                   # Root layout; reads summary counts from store
  index.css                 # Global styles
  store/
    store.js                # configureStore — registers the todos reducer
    todosSlice.js           # createSlice — actions, reducers, selectors
  components/
    AddTask.jsx             # Controlled form; dispatches addTask()
    ListTask.jsx            # Reads store via useSelector; dispatches setFilter()
    Task.jsx                # Single row; dispatches toggleTask() + editTask()
```

## Redux data flow

```
User action
  │
  ▼
Component calls dispatch(action)      e.g. dispatch(addTask({ description }))
  │
  ▼
todosSlice reducer updates state      immer-powered immutable update
  │
  ▼
useSelector re-runs selectors         selectVisibleTasks re-derives filtered list
  │
  ▼
Components re-render with new data
```

## Task shape

```js
{ id: string, description: string, isDone: boolean }
```

## Actions

| Action         | Payload                        | Effect                         |
|----------------|--------------------------------|--------------------------------|
| `addTask`      | `{ description }`              | Appends new task               |
| `editTask`     | `{ id, description }`          | Updates task description       |
| `toggleTask`   | `{ id }`                       | Flips isDone                   |
| `setFilter`    | `"all" \| "done" \| "notDone"` | Changes visible task subset    |
