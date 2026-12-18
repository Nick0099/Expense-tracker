import { useState } from "react";
import { money, useStore } from "../store";

export default function Accounts() {
  const {
    accounts,
    expenses,
    addAccount,
    updateAccount,
    removeAccount,
    balanceOf,
  } = useStore();

  const [name, setName] = useState("");
  const [balance, setBalance] = useState("");
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  const [editingId, setEditingId] = useState(null);
  const [draftName, setDraftName] = useState("");
  const [draftBalance, setDraftBalance] = useState("");
  const [editError, setEditError] = useState("");

  const submit = (event) => {
    event.preventDefault();

    const cleanName = name.trim();
    const openingBalance = Number(balance || 0);

    if (!cleanName) {
      setError("Enter an account name.");
      setNotice("");
      return;
    }

    if (!Number.isFinite(openingBalance)) {
      setError("Enter a valid opening balance.");
      setNotice("");
      return;
    }

    const result = addAccount(cleanName, openingBalance);

    if (result?.error) {
      setError(result.error);
      setNotice("");
      return;
    }

    setError("");
    setNotice(
      result?.status === "merged"
        ? `An account named "${result.name}" already existed. Its opening balance was updated.`
        : `Account "${result.name}" added.`
    );
    setName("");
    setBalance("");
  };

  const startEdit = (account) => {
    setEditingId(account.id);
    setDraftName(account.name);
    setDraftBalance(String(account.balance));
    setEditError("");
  };

  const saveEdit = (event, id) => {
    event.preventDefault();

    const message = updateAccount(
      id,
      draftName.trim(),
      Number(draftBalance)
    );

    if (message) {
      setEditError(message);
      return;
    }

    setEditingId(null);
    setEditError("");
  };

  const deleteAccount = (account) => {
    const hasExpenses = expenses.some(
      (expense) => expense.accountId === account.id
    );

    const message = hasExpenses
      ? `Delete "${account.name}"? Its ${expenses.filter((expense) => expense.accountId === account.id).length} recorded expense(s) will remain, but will no longer be associated with an account.`
      : `Delete "${account.name}"?`;

    if (window.confirm(message)) {
      removeAccount(account.id);
    }
  };

  return (
    <main className="accounts-page">
      <header className="page-header">
        <h2>Accounts</h2>
        <p>Manage your accounts and opening balances.</p>
      </header>

      <section className="panel" aria-labelledby="add-account-title">
        <h3 id="add-account-title">Add account</h3>

        <form onSubmit={submit} className="account-add-form">
          <div className="field">
            <label htmlFor="a-name">Account name</label>
            <input
              id="a-name"
              value={name}
              onChange={(event) => setName(event.target.value)}
              placeholder="e.g. eSewa"
            />
          </div>

          <div className="field">
            <label htmlFor="a-bal">Opening balance (Rs)</label>
            <input
              id="a-bal"
              type="number"
              step="0.01"
              value={balance}
              onChange={(event) => setBalance(event.target.value)}
              placeholder="0.00"
            />
          </div>

          <button type="submit">Add account</button>
        </form>

        {error && <p className="error" role="alert">{error}</p>}
        {notice && <p className="success" role="status">{notice}</p>}
      </section>

      <section className="account-grid" aria-label="Your accounts">
        {accounts.length === 0 && (
          <div className="empty-state">No accounts yet. Add one above.</div>
        )}

        {accounts.map((account) => {
          const accountExpenses = expenses.filter(
            (expense) => expense.accountId === account.id
          );
          const spent = accountExpenses.reduce(
            (sum, expense) => sum + Number(expense.amount || 0),
            0
          );

          return (
            <article className="panel account-card" key={account.id}>
              {editingId === account.id ? (
                <form
                  onSubmit={(event) => saveEdit(event, account.id)}
                  className="account-edit-form"
                >
                  <h3>Edit account</h3>

                  <div className="field">
                    <label htmlFor={`account-name-${account.id}`}>
                      Account name
                    </label>
                    <input
                      id={`account-name-${account.id}`}
                      value={draftName}
                      onChange={(event) => setDraftName(event.target.value)}
                    />
                  </div>

                  <div className="field">
                    <label htmlFor={`account-balance-${account.id}`}>
                      Opening balance (Rs)
                    </label>
                    <input
                      id={`account-balance-${account.id}`}
                      type="number"
                      step="0.01"
                      value={draftBalance}
                      onChange={(event) =>
                        setDraftBalance(event.target.value)
                      }
                    />
                  </div>

                  {editError && (
                    <p className="error" role="alert">{editError}</p>
                  )}

                  <div className="actions">
                    <button type="submit">Save changes</button>
                    <button
                      type="button"
                      className="button-secondary"
                      onClick={() => setEditingId(null)}
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              ) : (
                <>
                  <div className="account-card-heading">
                    <h3>{account.name}</h3>
                    <p className="account-balance">{money(balanceOf(account))}</p>
                  </div>

                  <p className="account-details">
                    Opening balance: {money(account.balance)}
                    <br />
                    Spent: {money(spent)}
                  </p>

                  <div className="actions">
                    <button
                      type="button"
                      className="button-secondary"
                      onClick={() => startEdit(account)}
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      className="button-danger"
                      onClick={() => deleteAccount(account)}
                    >
                      Delete
                    </button>
                  </div>
                </>
              )}
            </article>
          );
        })}
      </section>
    </main>
  );
}
