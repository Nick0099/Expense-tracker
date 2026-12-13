import { useState } from "react";
import { money, useStore } from "../store";

export default function History() {
  const { expenses, categories, accounts, members, removeExpense } = useStore();
  const [cat, setCat] = useState("All");
  const [mem, setMem] = useState("All");
  const [acc, setAcc] = useState("All");
  const [notice, setNotice] = useState("");

  const nameOf = (list, id) => list.find((x) => x.id === id)?.name ?? "-";

  const rows = expenses
    .filter(
      (e) =>
        (cat === "All" || e.category === cat) &&
        (mem === "All" || e.memberId === Number(mem)) &&
        (acc === "All" || e.accountId === Number(acc))
    )
    .sort((a, b) => b.date.localeCompare(a.date) || b.id - a.id);

  return (
    <>
      <h2>History</h2>
      <section className="panel" aria-labelledby="filters">
        <h3 id="filters" className="visually-hidden">Filters</h3>
        <div className="filters">
          <div>
            <label htmlFor="f-cat">Category</label>
            <select id="f-cat" value={cat} onChange={(e) => setCat(e.target.value)}>
              <option>All</option>
              {categories.map((c) => <option key={c}>{c}</option>)}
            </select>
          </div>
          <div>
            <label htmlFor="f-mem">Family member</label>
            <select id="f-mem" value={mem} onChange={(e) => setMem(e.target.value)}>
              <option>All</option>
              {members.map((m) => <option key={m.id} value={m.id}>{m.name}</option>)}
            </select>
          </div>
          <div>
            <label htmlFor="f-acc">Account</label>
            <select id="f-acc" value={acc} onChange={(e) => setAcc(e.target.value)}>
              <option>All</option>
              {accounts.map((a) => <option key={a.id} value={a.id}>{a.name}</option>)}
            </select>
          </div>
          <button type="button" className="secondary" onClick={() => setNotice("AI cheaper alternative is coming soon. Work in progress.")}>
            AI cheaper alternative
          </button>
        </div>
        <p className="notice" role="status">{notice}</p>
      </section>

      <section className="panel" aria-labelledby="list">
        <h3 id="list">{rows.length} {rows.length === 1 ? "expense" : "expenses"}</h3>
        {rows.length === 0 ? (
          <p className="muted">Nothing here yet. Use "Add expense" at the top to record one.</p>
        ) : (
          <div className="table-wrap">
            <table>
              <caption className="visually-hidden">Expense history, newest first</caption>
              <thead>
                <tr>
                  <th scope="col">Date</th>
                  <th scope="col">Description</th>
                  <th scope="col">Category</th>
                  <th scope="col">Member</th>
                  <th scope="col">Account</th>
                  <th scope="col" className="num">Amount</th>
                  <th scope="col"><span className="visually-hidden">Actions</span></th>
                </tr>
              </thead>
              <tbody>
                {rows.map((e) => (
                  <tr key={e.id}>
                    <td><time dateTime={e.date}>{e.date}</time></td>
                    <td>{e.title}</td>
                    <td>{e.category}</td>
                    <td>{nameOf(members, e.memberId)}</td>
                    <td>{nameOf(accounts, e.accountId)}</td>
                    <td className="num">{money(e.amount)}</td>
                    <td>
                      <button type="button" className="link" onClick={() => removeExpense(e.id)} aria-label={`Delete ${e.title}`}>
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </>
  );
}
