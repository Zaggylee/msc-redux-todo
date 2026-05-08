import { useState } from "react";
import { useDispatch } from "react-redux";
import { addTask } from "../store/todosSlice";

/**
 * AddTask
 * ───────
 * Renders a controlled input form. On submit it dispatches
 * the addTask action to the Redux store. The parent never
 * needs to know about the input value — all state lives here
 * until the moment it becomes a real task.
 *
 * Validation: description must be non-empty.
 */
export default function AddTask() {
  const dispatch = useDispatch();
  const [description, setDescription] = useState("");
  const [error, setError] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    const trimmed = description.trim();

    // Validate
    if (!trimmed) {
      setError("Task description cannot be empty.");
      return;
    }

    // Dispatch action to global store
    dispatch(addTask({ description: trimmed }));

    // Reset local form state
    setDescription("");
    setError("");
  }

  return (
    <form className="add-task" onSubmit={handleSubmit} noValidate>
      <div className="add-task__row">
        <input
          className={`add-task__input${error ? " add-task__input--error" : ""}`}
          type="text"
          value={description}
          onChange={(e) => {
            setDescription(e.target.value);
            if (error) setError(""); // clear error on first keystroke
          }}
          placeholder="What needs to be done?"
          aria-label="New task description"
        />
        <button className="add-task__btn" type="submit">
          + Add
        </button>
      </div>
      {error && <p className="add-task__error" role="alert">{error}</p>}
    </form>
  );
}
