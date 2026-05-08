import { useSelector } from "react-redux";
import { selectAllTasks } from "./store/todosSlice";
import AddTask from "./components/AddTask";
import ListTask from "./components/ListTask";
import "./index.css";

/**
 * App
 * ───
 * Root component. Wires AddTask and ListTask together under a
 * shared layout. The Redux store is provided by the <Provider>
 * in main.jsx — App itself only reads the summary counts.
 */
export default function App() {
  const allTasks   = useSelector(selectAllTasks);
  const doneCount  = allTasks.filter((t) => t.isDone).length;
  const totalCount = allTasks.length;

  return (
    <div className="app">
      <header className="app__header">
        <div className="app__title-block">
          <h1 className="app__title">
            <span className="app__title-accent">_</span>todo
          </h1>
          <p className="app__subtitle">powered by Redux</p>
        </div>
        <div className="app__stats">
          <span className="stat">
            <span className="stat__num">{doneCount}</span>
            <span className="stat__label">done</span>
          </span>
          <span className="stat__sep">/</span>
          <span className="stat">
            <span className="stat__num">{totalCount}</span>
            <span className="stat__label">total</span>
          </span>
        </div>
      </header>

      <main className="app__main">
        {/* AddTask dispatches addTask() to the Redux store */}
        <AddTask />

        {/* ListTask reads from the store + dispatches setFilter */}
        <ListTask />
      </main>
    </div>
  );
}
