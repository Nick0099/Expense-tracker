import { createContext, useContext, useEffect, useState } from "react";

const Ctx = createContext(null);
export const useStore = () => useContext(Ctx);

export const money = (n) =>
  "Rs " +
  Number(n || 0).toLocaleString("en-IN", { maximumFractionDigits: 2 });

const pad = (n) => String(n).padStart(2, "0");
export const monthKey = (d) =>
  `${d.getFullYear()}-${pad(d.getMonth() + 1)}`;

export const todayISO = () => {
  const d = new Date();
  return `${monthKey(d)}-${pad(d.getDate())}`;
};

// Adds up expense amounts grouped by whatever key(e) returns
export const sumBy = (list, key) => {
  const totals = {};
  list.forEach((e) => {
    const k = key(e);
    totals[k] = (totals[k] || 0) + Number(e.amount || 0);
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
    if (!saved) return DEFAULTS;

    const parsed = JSON.parse(saved);
    return {
      ...DEFAULTS,
      ...parsed,
      categories: parsed.categories || DEFAULTS.categories,
      accounts: parsed.accounts || DEFAULTS.accounts,
      members: parsed.members || DEFAULTS.members,
      expenses: parsed.expenses || DEFAULTS.expenses,
    };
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
      // Storage unavailable; the app still works for this session.
    }
  }, [data, username]);

  const update = (key, fn) =>
    setData((current) => ({ ...current, [key]: fn(current[key]) }));

  const value = {
    ...data,

    addExpense: (expense) =>
      update("expenses", (list) => [
        ...list,
        { ...expense, id: Date.now() },
      ]),

    removeExpense: (id) =>
      update("expenses", (list) => list.filter((expense) => expense.id !== id)),

    addCategory: (name) =>
      update("categories", (list) =>
        list.includes(name) ? list : [...list, name]
      ),

    addAccount: (name, balance) => {
      const cleanName = name.trim();
      const openingBalance = Number(balance);

      if (!cleanName) return { error: "Enter an account name." };
      if (!Number.isFinite(openingBalance)) {
        return { error: "Enter a valid opening balance." };
      }

      const existing = data.accounts.find(
        (account) => account.name.toLowerCase() === cleanName.toLowerCase()
      );

      if (existing) {
        update("accounts", (list) =>
          list.map((account) =>
            account.id === existing.id
              ? { ...account, balance: Number(account.balance || 0) + openingBalance }
              : account
          )
        );

        return { status: "merged", name: existing.name };
      }

      update("accounts", (list) => [
        ...list,
        { id: Date.now(), name: cleanName, balance: openingBalance },
      ]);

      return { status: "created", name: cleanName };
    },

    updateAccount: (id, name, balance) => {
      const cleanName = name.trim();
      const openingBalance = Number(balance);

      if (!cleanName) return "Enter an account name.";
      if (!Number.isFinite(openingBalance)) {
        return "Enter a valid opening balance.";
      }

      if (
        data.accounts.some(
          (account) =>
            account.id !== id &&
            account.name.toLowerCase() === cleanName.toLowerCase()
        )
      ) {
        return "Another account already has that name.";
      }

      update("accounts", (list) =>
        list.map((account) =>
          account.id === id
            ? { ...account, name: cleanName, balance: openingBalance }
            : account
        )
      );

      return "";
    },

    removeAccount: (id) => {
      update("accounts", (list) =>
        list.filter((account) => account.id !== id)
      );
    },

    addMember: (name) => {
      const cleanName = name.trim();

      if (!cleanName) return "Enter a name.";
      if (
        data.members.some(
          (member) => member.name.toLowerCase() === cleanName.toLowerCase()
        )
      ) {
        return "That family member already exists.";
      }

      update("members", (list) => [
        ...list,
        { id: Date.now(), name: cleanName },
      ]);

      return "";
    },

    updateMember: (id, name) => {
      const cleanName = name.trim();

      if (!cleanName) return "Enter a name.";
      if (
        data.members.some(
          (member) =>
            member.id !== id &&
            member.name.toLowerCase() === cleanName.toLowerCase()
        )
      ) {
        return "Another family member already has that name.";
      }

      update("members", (list) =>
        list.map((member) =>
          member.id === id ? { ...member, name: cleanName } : member
        )
      );

      return "";
    },

    removeMember: (id) => {
      update("members", (list) => list.filter((member) => member.id !== id));
    },

    // Opening balance minus expenses recorded against this account.
    balanceOf: (account) =>
      Number(account.balance || 0) -
      data.expenses
        .filter((expense) => expense.accountId === account.id)
        .reduce((sum, expense) => sum + Number(expense.amount || 0), 0),
  };

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}
