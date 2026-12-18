import { useState } from "react";
import { money, sumBy, useStore } from "../store";

export default function Family() {
  const { members, expenses, addMember, updateMember } = useStore();
  const [name, setName] = useState("");
  const [error, setError] = useState("");

  const [editId, setEditId] = useState(null);
  const [draftName, setDraftName] = useState("");
  const [editError, setEditError] = useState("");

  const spent = sumBy(expenses, (e) => e.memberId);

  const submit = (e) => {
    e.preventDefault();
    if (!name.trim()) return;
    const message = addMember(name.trim());
    setError(message);
    if (!message) setName("");
  };

  const startEdit = (m) => {
    setEditId(m.id);
    setDraftName(m.name);
    setEditError("");
  };

  const saveEdit = (e) => {
    e.preventDefault();
    if (!draftName.trim()) return setEditError("Enter a name.");
    const message = updateMember(editId, draftName.trim());
    if (message) return setEditError(message);
    setEditId(null);
  };

  return (
    <>
      <h2>Family</h2>
      <section className="panel" aria-labelledby="add-mem">
        <h3 id="add-mem">Add family member</h3>
        <form onSubmit={submit} className="filters">
          <div>
            <label htmlFor="fm-name">Name</label>
            <input id="fm-name" value={name} onChange={(e) => setName(e.target.value)} placeholder="Mother" />
          </div>
          <button type="submit">Add member</button>
        </form>
        {error && <p className="error" role="alert">{error}</p>}
      </section>

      <section aria-label="Family members" className="stats">
        {members.map((m) =>
          editId === m.id ? (
            <article className="panel" key={m.id}>
              <form onSubmit={saveEdit} className="edit-form">
                <label htmlFor={`fe-${m.id}`}>Name</label>
                <input id={`fe-${m.id}`} value={draftName} onChange={(e) => setDraftName(e.target.value)} />
                {editError && <p className="error" role="alert">{editError}</p>}
                <div className="actions">
                  <button type="submit">Save</button>
                  <button type="button" className="secondary" onClick={() => setEditId(null)}>Cancel</button>
                </div>
              </form>
            </article>
          ) : (
            <article className="panel" key={m.id}>
              <h3>{m.name}</h3>
              <p className="big">{money(spent[m.id] || 0)}</p>
              <p className="muted">total spent</p>
              <div className="card-actions">
                <button type="button" className="link edit" onClick={() => startEdit(m)} aria-label={`Edit ${m.name}`}>
                  Edit
                </button>
              </div>
            </article>
          )
        )}
      </section>
    </>
  );
}
