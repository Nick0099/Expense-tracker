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

const KEY = "expense-tracker-data";

const load = () => {
  try {
    const saved = localStorage.getItem(KEY);
    return saved ? JSON.parse(saved) : DEFAULTS;
  } catch {
    return DEFAULTS;
  }
};

export function StoreProvider({ children }) {
  const [data, setData] = useState(load);

  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(data));
    } catch {
      /* storage unavailable, app still works */
    }
  }, [data]);

  const update = (key, fn) => setData((d) => ({ ...d, [key]: fn(d[key]) }));

  const value = {
    ...data,
    addExpense: (e) => update("expenses", (list) => [...list, { ...e, id: Date.now() }]),
    removeExpense: (id) => update("expenses", (list) => list.filter((e) => e.id !== id)),
    addCategory: (name) => update("categories", (list) => (list.includes(name) ? list : [...list, name])),
    addAccount: (name, balance) => update("accounts", (list) => [...list, { id: Date.now(), name, balance }]),
    addMember: (name) => update("members", (list) => [...list, { id: Date.now(), name }]),
    // Opening balance minus everything spent from that account
    balanceOf: (account) =>
      account.balance - data.expenses.filter((e) => e.accountId === account.id).reduce((s, e) => s + e.amount, 0),
  };

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}
