import { useSelector, useDispatch } from "react-redux";
import { selectVisibleTasks, selectFilter, setFilter } from "../store/todosSlice";
import Task from "./Task";

/**
 * ListTask
 * ────────
 * Reads the filtered task list directly from the Redux store using
 * the selectVisibleTasks selector. Also renders the filter controls
 * and dispatches setFilter when the user changes the view.
 *
 * No props are needed — all data comes from the global store.
 */
export default function ListTask() {
  const dispatch  = useDispatch();
  const tasks     = useSelector(selectVisibleTasks);  // derived, filtered list
  const filter    = useSelector(selectFilter);         // current filter string

  const FILTERS = [
    { value: "all",     label: "All" },
    { value: "notDone", label: "To Do" },
    { value: "done",    label: "Done" },
  ];

  return (
    <section className="list-task">
      {/* Filter controls */}
      <div className="list-task__filters" role="group" aria-label="Filter tasks">
        {FILTERS.map((f) => (
          <button
            key={f.value}
            className={`filter-btn${filter === f.value ? " filter-btn--active" : ""}`}
            onClick={() => dispatch(setFilter(f.value))}
            aria-pressed={filter === f.value}
          >
            {f.label}
          </button>
        ))}
      </div>

      {/* Task list */}
      {tasks.length === 0 ? (
        <p className="list-task__empty">No tasks here — you're all caught up!</p>
      ) : (
        <ul className="list-task__list" aria-label="Task list">
          {tasks.map((task) => (
            <Task key={task.id} task={task} />
          ))}
        </ul>
      )}
    </section>
  );
}
