import { useState } from "react";
import { useDispatch } from "react-redux";
import { toggleTask, editTask } from "../store/todosSlice";

/**
 * Task
 * ────
 * Renders a single task row. Supports two modes:
 *   - View mode  : shows description, toggle checkbox, and edit button
 *   - Edit mode  : shows a pre-filled input and save/cancel buttons
 *
 * All state mutations are dispatched to the Redux store via:
 *   - toggleTask({ id })
 *   - editTask({ id, description })
 *
 * Props:
 *   task – { id: string, description: string, isDone: boolean }
 */
export default function Task({ task }) {
  const dispatch = useDispatch();

  // Local UI state — only relevant while this row is being edited
  const [isEditing, setIsEditing] = useState(false);
  const [draft, setDraft] = useState(task.description);
  const [editError, setEditError] = useState("");

  // ── Handlers ────────────────────────────────────────────────────

  /** Toggle isDone in the global store */
  function handleToggle() {
    dispatch(toggleTask({ id: task.id }));
  }

  /** Enter edit mode and seed the draft with the current description */
  function handleEditClick() {
    setDraft(task.description);
    setEditError("");
    setIsEditing(true);
  }

  /** Validate and save the edited description to the store */
  function handleSave() {
    const trimmed = draft.trim();
    if (!trimmed) {
      setEditError("Description cannot be empty.");
      return;
    }
    dispatch(editTask({ id: task.id, description: trimmed }));
    setIsEditing(false);
    setEditError("");
  }

  /** Cancel editing without changing global state */
  function handleCancel() {
    setIsEditing(false);
    setDraft(task.description);
    setEditError("");
  }

  /** Allow saving with Enter key */
  function handleKeyDown(e) {
    if (e.key === "Enter") handleSave();
    if (e.key === "Escape") handleCancel();
  }

  // ── Render ──────────────────────────────────────────────────────
  return (
    <li className={`task${task.isDone ? " task--done" : ""}`}>
      {/* Completion toggle */}
      <label className="task__check" title={task.isDone ? "Mark undone" : "Mark done"}>
        <input
          type="checkbox"
          checked={task.isDone}
          onChange={handleToggle}
          aria-label={`Mark "${task.description}" as ${task.isDone ? "not done" : "done"}`}
        />
        <span className="task__checkmark" />
      </label>

      {/* Description — view or edit mode */}
      {isEditing ? (
        <div className="task__edit-area">
          <input
            className={`task__edit-input${editError ? " task__edit-input--error" : ""}`}
            value={draft}
            onChange={(e) => {
              setDraft(e.target.value);
              if (editError) setEditError("");
            }}
            onKeyDown={handleKeyDown}
            autoFocus
            aria-label="Edit task description"
          />
          {editError && <p className="task__edit-error" role="alert">{editError}</p>}
          <div className="task__edit-actions">
            <button className="task__btn task__btn--save" onClick={handleSave}>Save</button>
            <button className="task__btn task__btn--cancel" onClick={handleCancel}>Cancel</button>
          </div>
        </div>
      ) : (
        <span className="task__description">{task.description}</span>
      )}

      {/* Edit trigger — only shown in view mode */}
      {!isEditing && (
        <button
          className="task__edit-btn"
          onClick={handleEditClick}
          aria-label={`Edit "${task.description}"`}
          title="Edit"
        >
          ✎
        </button>
      )}
    </li>
  );
}
