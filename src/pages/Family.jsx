import { useState } from "react";
import { money, sumBy, useStore } from "../store";

export default function Family() {
  const { members, expenses, addMember } = useStore();
  const [name, setName] = useState("");
  const spent = sumBy(expenses, (e) => e.memberId);

  const submit = (e) => {
    e.preventDefault();
    if (!name.trim()) return;
    addMember(name.trim());
    setName("");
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
      </section>

      <section aria-label="Family members" className="stats">
        {members.map((m) => (
          <article className="panel" key={m.id}>
            <h3>{m.name}</h3>
            <p className="big">{money(spent[m.id] || 0)}</p>
            <p className="muted">total spent</p>
          </article>
        ))}
      </section>
    </>
  );
}
