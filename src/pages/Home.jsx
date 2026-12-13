import { BarChart, DonutChart } from "../components/Charts";
import { money, monthKey, sumBy, useStore } from "../store";

// Returns the last n months as { key: "2026-12", label: "Dec" }
const lastMonths = (n) =>
  Array.from({ length: n }, (_, i) => {
    const d = new Date();
    d.setDate(1);
    d.setMonth(d.getMonth() - (n - 1 - i));
    return { key: monthKey(d), label: d.toLocaleString("en", { month: "short" }) };
  });

export default function Home() {
  const { expenses, accounts, members, balanceOf } = useStore();

  const total = expenses.reduce((s, e) => s + e.amount, 0);
  const byMonth = sumBy(expenses, (e) => e.date.slice(0, 7));
  const thisMonth = byMonth[monthKey(new Date())] || 0;
  const balance = accounts.reduce((s, a) => s + balanceOf(a), 0);

  const categoryData = Object.entries(sumBy(expenses, (e) => e.category))
    .map(([label, value]) => ({ label, value }))
    .sort((a, b) => b.value - a.value);
  const monthData = lastMonths(6).map((m) => ({ label: m.label, value: byMonth[m.key] || 0 }));
  const byMember = sumBy(expenses, (e) => e.memberId);
  const memberData = members.map((m) => ({ label: m.name, value: byMember[m.id] || 0 }));

  return (
    <>
      <h2>Overview</h2>
      <section aria-label="Summary" className="stats">
        <div className="panel"><p className="muted">This month</p><strong>{money(thisMonth)}</strong></div>
        <div className="panel"><p className="muted">All time</p><strong>{money(total)}</strong></div>
        <div className="panel"><p className="muted">Balance across accounts</p><strong>{money(balance)}</strong></div>
      </section>

      <div className="charts">
        <section className="panel" aria-labelledby="c1">
          <h3 id="c1">Spending by category</h3>
          <DonutChart data={categoryData} label="Spending by category" />
        </section>
        <section className="panel" aria-labelledby="c2">
          <h3 id="c2">Last 6 months (Rs)</h3>
          <BarChart data={monthData} label="Spending in the last 6 months" />
        </section>
        <section className="panel" aria-labelledby="c3">
          <h3 id="c3">Spending by family member (Rs)</h3>
          <BarChart data={memberData} label="Spending by family member" />
        </section>
      </div>
    </>
  );
}
