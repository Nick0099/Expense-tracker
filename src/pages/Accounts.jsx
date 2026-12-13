import { useState } from "react";
import { money, useStore } from "../store";

export default function Accounts() {
  const { accounts, expenses, addAccount, balanceOf } = useStore();
  const [name, setName] = useState("");
  const [balance, setBalance] = useState("");

  const submit = (e) => {
    e.preventDefault();
    if (!name.trim()) return;
    addAccount(name.trim(), parseFloat(balance) || 0);
    setName("");
    setBalance("");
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
      </section>

      <section aria-label="Your accounts" className="stats">
        {accounts.map((a) => {
          const spent = expenses.filter((e) => e.accountId === a.id).reduce((s, e) => s + e.amount, 0);
          return (
            <article className="panel" key={a.id}>
              <h3>{a.name}</h3>
              <p className="big">{money(balanceOf(a))}</p>
              <p className="muted">Opening {money(a.balance)}, spent {money(spent)}</p>
            </article>
          );
        })}
      </section>
    </>
  );
}
