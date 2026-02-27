import { useEffect, useState } from "react";
import LineChart from "../LineChart/LineChart";
import DateFilter from "../DateFilter/DateFilter";
import type { Transaction } from "../../types/Transaction";

interface DailySummary {
  date: string;
  income: number;
  expenses: number;
}

export default function Dashboard() {
  const today = new Date().toISOString().split('T')[0];
  const [chartData, setChartData] = useState<DailySummary[]>([]);
  const [loading, setLoading] = useState(false);

  const handleFetch = async (start: string, end: string) => {
    setLoading(true);
    try {
      const response = await fetch(`http://localhost:8080/api/transactions/betweenDates?startDate=${start}&endDate=${end}`);
      const transactions: Transaction[] = await response.json();

      const summary: { [key: string]: DailySummary } = {};

      transactions.forEach(t => {
        if (!t.createdAt) return;
        const dateObj = new Date(t.createdAt);
        const day = dateObj.toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit' });

        if (!summary[day]) summary[day] = { date: day, income: 0, expenses: 0 };

        if (t.type === 'INCOME') summary[day].income += t.amount;
        else summary[day].expenses += t.amount;
      });

      setChartData(Object.values(summary).sort((a, b) => a.date.localeCompare(b.date)));
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    handleFetch(today, today);
  }, []);

  return (
    <div style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: '30px' }}>
      <h1>Dashboard Financeiro</h1>

      <DateFilter
        initialStartDate={today}
        initialEndDate={today}
        onFilter={handleFetch}
      />

      {loading ? (
        <p>Carregando...</p>
      ) : (
        <>
          <section style={{ border: '1px solid #eee', padding: '15px' }}>
            <h2>Geral</h2>
            <LineChart
              data={chartData}
              lines={[
                { key: 'income', color: '#4caf50', label: 'Ganhos' },
                { key: 'expenses', color: '#f44336', label: 'Despesas' }
              ]}
            />
          </section>

          <section style={{ border: '1px solid #eee', padding: '15px' }}>
            <h2>Despesas</h2>
            <LineChart
              data={chartData}
              lines={[{ key: 'expenses', color: '#f44336', label: 'Despesas' }]}
            />
          </section>

          <section style={{ border: '1px solid #eee', padding: '15px' }}>
            <h2>Ganhos</h2>
            <LineChart
              data={chartData}
              lines={[{ key: 'income', color: '#4caf50', label: 'Ganhos' }]}
            />
          </section>
        </>
      )}
    </div>
  );
}