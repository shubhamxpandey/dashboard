import { useEffect, useRef, useState } from "react";
import { requestIssues } from "../services/issue.service";

export const statuses = ["New", "In Progress", "Resolved"];

export default function IssueDetails({ issue, onClose, onUpdate }) {
  const dialog = useRef(null);
  const [note, setNote] = useState("");
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  useEffect(() => {
    dialog.current.showModal();
  }, []);
  async function save(kind, payload) {
    setBusy(true);
    try {
      const updated = await requestIssues(
        "/" + issue.id + "/" + kind,
        kind === "notes" ? "POST" : "PATCH",
        payload,
      );
      onUpdate(updated);
      if (kind === "notes") setNote("");
      setMessage("Changes saved.");
    } catch (error) {
      setMessage(error.message);
    } finally {
      setBusy(false);
    }
  }
  return (
    <dialog
      ref={dialog}
      aria-labelledby="detail-title"
      onCancel={(event) => {
        if (busy) event.preventDefault();
        else onClose();
      }}
    >
      <button
        className="close"
        onClick={onClose}
        disabled={busy}
        aria-label="Close details"
      >
        ×
      </button>
      <small>
        STORE {issue.store} / ISSUE {issue.id}
      </small>
      <h2 id="detail-title">{issue.title}</h2>
      <p>{issue.details}</p>
      <dl>
        {Object.entries({
          Category: issue.category,
          Priority: issue.priority,
          Manager: issue.manager,
          Reported: issue.reported,
          "Follow-up":
            issue.followUp && issue.status !== "Resolved"
              ? "Required"
              : "None pending",
        }).map(([label, value]) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
      <label>
        Status
        <select
          disabled={busy}
          value={issue.status}
          onChange={(e) => save("status", { status: e.target.value })}
        >
          {statuses.map((value) => (
            <option key={value}>{value}</option>
          ))}
        </select>
      </label>
      <h3>Management notes</h3>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          save("notes", { body: note });
        }}
      >
        <textarea
          aria-label="Management note"
          placeholder="Add a short update…"
          maxLength={500}
          disabled={busy}
          value={note}
          onChange={(e) => setNote(e.target.value)}
        />
        <button className="primary" disabled={busy || !note.trim()}>
          Add note
        </button>
      </form>
      <p role="status">{message}</p>
      {issue.notes.length === 0 && <p>No notes yet.</p>}
      {issue.notes.map((noteEntry) => (
        <article key={noteEntry.id}>
          <small>{new Date(noteEntry.createdAt).toLocaleString()}</small>
          <p>{noteEntry.body}</p>
        </article>
      ))}
    </dialog>
  );
}
