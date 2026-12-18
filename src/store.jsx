import { createContext, useContext, useEffect, useState } from "react";

const Ctx = createContext(null);
export const useStore = () => useContext(Ctx);

export const money = (n) => "Rs " + n.toLocaleString("en-IN", { maximumFractionDigits: 2 });

const pad = (n) => String(n).padStart(2, "0");
export const monthKey = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}`;
export const todayISO = () => {
  const d = new Date();
  return `${monthKey(d)}-${pad(d.getDate())}`;
};

// Adds up expense amounts grouped by whatever key(e) returns
export const sumBy = (list, key) => {
  const totals = {};
  list.forEach((e) => {
    const k = key(e);
    totals[k] = (totals[k] || 0) + e.amount;
  });
  return totals;
};

const DEFAULTS = {
  categories: ["Food", "Transport", "Education", "Rent", "Shopping", "Other"],
  accounts: [
    { id: 1, name: "Cash", balance: 0 },
    { id: 2, name: "Bank", balance: 0 },
  ],
  members: [{ id: 1, name: "Me" }],
  expenses: [],
};

const keyFor = (username) => `expense-tracker-data-${username}`;

const load = (key) => {
  try {
    const saved = localStorage.getItem(key);
    return saved ? JSON.parse(saved) : DEFAULTS;
  } catch {
    return DEFAULTS;
  }
};

export function StoreProvider({ username, children }) {
  const [data, setData] = useState(() => load(keyFor(username)));

  useEffect(() => {
    try {
      localStorage.setItem(keyFor(username), JSON.stringify(data));
    } catch {
      /* storage unavailable, app still works */
    }
  }, [data, username]);

  const update = (key, fn) => setData((d) => ({ ...d, [key]: fn(d[key]) }));

  const value = {
    ...data,
    addExpense: (e) => update("expenses", (list) => [...list, { ...e, id: Date.now() }]),
    removeExpense: (id) => update("expenses", (list) => list.filter((e) => e.id !== id)),
    addCategory: (name) => update("categories", (list) => (list.includes(name) ? list : [...list, name])),
    // If an account with this name already exists, the amount is added to it instead of making a duplicate
    addAccount: (name, balance) => {
      const existing = data.accounts.find((a) => a.name.toLowerCase() === name.toLowerCase());
      if (existing) {
        update("accounts", (list) => list.map((a) => (a.id === existing.id ? { ...a, balance: a.balance + balance } : a)));
        return { status: "merged", name: existing.name };
      }
      update("accounts", (list) => [...list, { id: Date.now(), name, balance }]);
      return { status: "created", name };
    },
    // Returns an error message, or "" when the change was saved
    updateAccount: (id, name, balance) => {
      if (data.accounts.some((a) => a.id !== id && a.name.toLowerCase() === name.toLowerCase()))
        return "Another account already has that name.";
      update("accounts", (list) => list.map((a) => (a.id === id ? { ...a, name, balance } : a)));
      return "";
    },
    addMember: (name) => {
      if (data.members.some((m) => m.name.toLowerCase() === name.toLowerCase())) return "That family member already exists.";
      update("members", (list) => [...list, { id: Date.now(), name }]);
      return "";
    },
    updateMember: (id, name) => {
      if (data.members.some((m) => m.id !== id && m.name.toLowerCase() === name.toLowerCase()))
        return "Another family member already has that name.";
      update("members", (list) => list.map((m) => (m.id === id ? { ...m, name } : m)));
      return "";
    },
    // Opening balance minus everything spent from that account
    balanceOf: (account) =>
      account.balance - data.expenses.filter((e) => e.accountId === account.id).reduce((s, e) => s + e.amount, 0),
  };

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}
