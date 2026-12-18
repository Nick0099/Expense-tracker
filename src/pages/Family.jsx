import { useState } from "react";
import { money, sumBy, useStore } from "../store";

export default function Family() {
  const {
    members,
    expenses,
    addMember,
    updateMember,
    removeMember,
  } = useStore();

  const [name, setName] = useState("");
  const [error, setError] = useState("");

  const [editId, setEditId] = useState(null);
  const [draftName, setDraftName] = useState("");
  const [editError, setEditError] = useState("");

  const spent = sumBy(expenses, (expense) => expense.memberId);

  const submit = (event) => {
    event.preventDefault();

    const message = addMember(name.trim());
    setError(message);

    if (!message) setName("");
  };

  const startEdit = (member) => {
    setEditId(member.id);
    setDraftName(member.name);
    setEditError("");
  };

  const saveEdit = (event) => {
    event.preventDefault();

    const message = updateMember(editId, draftName.trim());

    if (message) {
      setEditError(message);
      return;
    }

    setEditId(null);
    setEditError("");
  };

  const deleteMember = (member) => {
    const hasExpenses = expenses.some(
      (expense) => expense.memberId === member.id
    );

    const confirmation = hasExpenses
      ? `Remove ${member.name}? Their recorded expenses will remain but will no longer be associated with a family member.`
      : `Remove ${member.name}?`;

    if (window.confirm(confirmation)) {
      removeMember(member.id);
    }
  };

  return (
    <main className="family-page">
      <header className="page-header">
        <h2>Family</h2>
        <p>Add family members and review their recorded expenses.</p>
      </header>

      <section className="panel" aria-labelledby="add-member-title">
        <h3 id="add-member-title">Add family member</h3>

        <form onSubmit={submit} className="family-add-form">
          <div className="field">
            <label htmlFor="fm-name">Name</label>
            <input
              id="fm-name"
              value={name}
              onChange={(event) => setName(event.target.value)}
              placeholder="e.g. Mother"
            />
          </div>

          <button type="submit">Add member</button>
        </form>

        {error && <p className="error" role="alert">{error}</p>}
      </section>

      <section className="family-grid" aria-label="Family members">
        {members.length === 0 && (
          <div className="empty-state">
            No family members yet. Add one above.
          </div>
        )}

        {members.map((member) => (
          <article className="panel family-card" key={member.id}>
            {editId === member.id ? (
              <form onSubmit={saveEdit} className="member-edit-form">
                <div className="field">
                  <label htmlFor={`fe-${member.id}`}>Name</label>
                  <input
                    id={`fe-${member.id}`}
                    value={draftName}
                    onChange={(event) => setDraftName(event.target.value)}
                  />
                </div>

                {editError && (
                  <p className="error" role="alert">{editError}</p>
                )}

                <div className="actions">
                  <button type="submit">Save</button>
                  <button
                    type="button"
                    className="button-secondary"
                    onClick={() => setEditId(null)}
                  >
                    Cancel
                  </button>
                </div>
              </form>
            ) : (
              <>
                <div>
                  <h3>{member.name}</h3>
                  <p className="family-spent">{money(spent[member.id] || 0)}</p>
                  <p className="muted">Total spent</p>
                </div>

                <div className="actions">
                  <button
                    type="button"
                    className="button-secondary"
                    onClick={() => startEdit(member)}
                    aria-label={`Edit ${member.name}`}
                  >
                    Edit
                  </button>
                  <button
                    type="button"
                    className="button-danger"
                    onClick={() => deleteMember(member)}
                    aria-label={`Remove ${member.name}`}
                  >
                    Remove
                  </button>
                </div>
              </>
            )}
          </article>
        ))}
      </section>
    </main>
  );
}
