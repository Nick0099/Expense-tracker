import { useState } from "react";
import { money, useStore } from "../store";

export default function Accounts() {
  const { accounts, expenses, addAccount, updateAccount, balanceOf } = useStore();
  const [name, setName] = useState("");
  const [balance, setBalance] = useState("");
  const [notice, setNotice] = useState("");

  const [editId, setEditId] = useState(null);
  const [draftName, setDraftName] = useState("");
  const [draftBalance, setDraftBalance] = useState("");
  const [editError, setEditError] = useState("");

  const submit = (e) => {
    e.preventDefault();
    if (!name.trim()) return;
    const amount = parseFloat(balance) || 0;
    const result = addAccount(name.trim(), amount);
   setNotice(
  result.status === "merged"
    ? result.name + " already exists, so " + money(amount) + " was added to its opening balance."
    : "Account " + result.name + " created."
);
    setName("");
    setBalance("");
  };

  const startEdit = (a) => {
    setEditId(a.id);
    setDraftName(a.name);
    setDraftBalance(String(a.balance));
    setEditError("");
  };

  const saveEdit = (e) => {
    e.preventDefault();
    if (!draftName.trim()) return setEditError("Enter an account name.");
    const value = parseFloat(draftBalance);
    if (Number.isNaN(value)) return setEditError("Enter a valid opening balance.");
    const error = updateAccount(editId, draftName.trim(), value);
    if (error) return setEditError(error);
    setEditId(null);
  };

  return (
    <>
      <h2>Accounts</h2>
      <section className="panel" aria-labelledby="add-acc">
        <h3 id="add-acc">Add account</h3>
        <form onSubmit={submit} className="filters">
          <div>
            <label htmlFor="a-name">Account name</label>
            <input id="a-name" value={name} onChange={(e) => setName(e.target.value)} placeholder="eSewa" />
          </div>
          <div>
            <label htmlFor="a-bal">Opening balance (Rs)</label>
            <input id="a-bal" type="number" step="0.01" value={balance} onChange={(e) => setBalance(e.target.value)} />
          </div>
          <button type="submit">Add account</button>
        </form>
        <p className="muted">If an account with the same name already exists, the amount is added to it.</p>
        <p className="notice" role="status">{notice}</p>
      </section>

      <section aria-label="Your accounts" className="stats">
        {accounts.map((a) => {
          const spent = expenses.filter((e) => e.accountId === a.id).reduce((s, e) => s + e.amount, 0);

          if (editId === a.id) {
            return (
              <article className="panel" key={a.id}>
                <form onSubmit={saveEdit} className="edit-form">
                  <label htmlFor={⁠ en-${a.id} ⁠}>Account name</label>
                  <input id={⁠ en-${a.id} ⁠} value={draftName} onChange={(e) => setDraftName(e.target.value)} />
                  <label htmlFor={⁠ eb-${a.id} ⁠}>Opening balance (Rs)</label>
                  <input id={⁠ eb-${a.id} ⁠} type="number" step="0.01" value={draftBalance} onChange={(e) => setDraftBalance(e.target.value)} />
                  {editError && <p className="error" role="alert">{editError}</p>}
                  <div className="actions">
                    <button type="submit">Save</button>
                    <button type="button" className="secondary" onClick={() => setEditId(null)}>Cancel</button>
                  </div>
                </form>
              </article>
            );
          }

          return (
            <article className="panel" key={a.id}>
              <h3>{a.name}</h3>
              <p className="big">{money(balanceOf(a))}</p>
              <p className="muted">Opening {money(a.balance)}, spent {money(spent)}</p>
              <div className="card-actions">
               <button
  type="button"
  className="link edit"
  onClick={() => startEdit(a)}
  aria-label={`Edit $DIL2`}
>
  Edit
</button>
              </div>
            </article>
          );
        })}
      </section>
    </>
  );
}