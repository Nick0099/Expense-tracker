import { useEffect, useRef, useState } from "react";
import { todayISO, useStore } from "../store";

export default function AddExpenseModal({ open, onClose }) {
  const { categories, accounts, members, addExpense, addCategory } = useStore();
  const ref = useRef(null);

  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState(categories[0]);
  const [accountId, setAccountId] = useState(accounts[0].id);
  const [memberId, setMemberId] = useState(members[0].id);
  const [date, setDate] = useState(todayISO());
  const [newCat, setNewCat] = useState("");
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  // Open or close the native <dialog> when the "open" prop changes
  useEffect(() => {
    const d = ref.current;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);

  const submit = (e) => {
    e.preventDefault();
    const value = parseFloat(amount);
    if (!title.trim()) return setError("Enter what you spent on.");
    if (!value || value <= 0) return setError("Enter an amount greater than 0.");
    addExpense({
      title: title.trim(),
      amount: value,
      category,
      date,
      accountId: Number(accountId),
      memberId: Number(memberId),
    });
    setTitle("");
    setAmount("");
    setError("");
    setNotice("");
    onClose();
  };

  const createCategory = () => {
    const name = newCat.trim();
    if (!name) return;
    addCategory(name);
    setCategory(name);
    setNewCat("");
  };

  return (
    <dialog ref={ref} onClose={onClose} aria-labelledby="add-title">
      <h2 id="add-title">Add expense</h2>
      <form onSubmit={submit} noValidate>
        <label htmlFor="m-title">What was it for?</label>
        <input id="m-title" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Momo at canteen" />

        <label htmlFor="m-amount">Amount (Rs)</label>
        <input id="m-amount" type="number" min="0" step="0.01" value={amount} onChange={(e) => setAmount(e.target.value)} />

        <label htmlFor="m-category">Category</label>
        <div className="row">
          <select id="m-category" value={category} onChange={(e) => setCategory(e.target.value)}>
            {categories.map((c) => <option key={c}>{c}</option>)}
          </select>
          <button type="button" className="secondary" onClick={() => setNotice("Auto categories is coming soon. Work in progress.")}>
            Auto categories
          </button>
        </div>
        <div className="row">
          <label htmlFor="m-newcat" className="visually-hidden">New category</label>
          <input
            id="m-newcat"
            value={newCat}
            placeholder="New category"
            onChange={(e) => setNewCat(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                e.preventDefault();
                createCategory();
              }
            }}
          />
          <button type="button" className="secondary" onClick={createCategory}>Add category</button>
        </div>
        <p className="notice" role="status">{notice}</p>

        <label htmlFor="m-account">Account</label>
        <select id="m-account" value={accountId} onChange={(e) => setAccountId(e.target.value)}>
          {accounts.map((a) => <option key={a.id} value={a.id}>{a.name}</option>)}
        </select>

        <label htmlFor="m-member">Spent by</label>
        <select id="m-member" value={memberId} onChange={(e) => setMemberId(e.target.value)}>
          {members.map((m) => <option key={m.id} value={m.id}>{m.name}</option>)}
        </select>

        <label htmlFor="m-date">Date</label>
        <input id="m-date" type="date" value={date} onChange={(e) => setDate(e.target.value)} />

        {error && <p className="error" role="alert">{error}</p>}

        <div className="actions">
          <button type="button" className="secondary" onClick={onClose}>Cancel</button>
          <button type="submit">Save expense</button>
        </div>
      </form>
    </dialog>
  );
}
