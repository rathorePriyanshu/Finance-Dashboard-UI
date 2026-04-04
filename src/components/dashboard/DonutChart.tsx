import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from "recharts";
import { useFinanceStore } from "../../store/useStore";
import { useMemo } from "react";
import { getCategoryBreakdown } from "../../utils/chartUtils";
import EmptyState from "../ErrorHandling/EmptyState";

const COLORS = [
  "#4F46E5",
  "#06B6D4",
  "#22C55E",
  "#111827",
  "#EF4444",
  "#EC4899",
  "#F59E0B",
];

const DonutChart = () => {
  const transactions = useFinanceStore((s) => s.transactions);
  const donutData = useMemo(
    () => getCategoryBreakdown(transactions),
    [transactions],
  );

  if (!transactions.length || !donutData.length) {
    return (
      <EmptyState message="No transactions to display. Add some transactions to see your spending breakdown!" />
    );
  }

  return (
    <div className="rounded-xl p-4 border border-slate-200/50 dark:border-slate-800 bg-white dark:bg-slate-900 transition-colors">
      <div className="bg-slate-50 dark:bg-slate-800 p-4 rounded-xl shadow-sm h-[300px] transition-colors">
        <h2 className="text-lg font-semibold mb-4 text-slate-900 dark:text-white">
          Spending Breakdown
        </h2>

        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={donutData}
              dataKey="value"
              nameKey="name"
              innerRadius={60}
              outerRadius={90}
              paddingAngle={3}
            >
              {donutData.map((entry, index) => (
                <Cell key={index} fill={COLORS[index]} />
              ))}
            </Pie>

            <Tooltip
              contentStyle={{
                backgroundColor: "#0f172a",
                border: "none",
                borderRadius: "8px",
                color: "#fff",
              }}
            />
          </PieChart>
        </ResponsiveContainer>
      </div>

      <div className="space-y-4 mt-4">
        {donutData.map((entry, index) => (
          <div className="flex justify-between items-center" key={index}>
            <div className="flex items-center gap-2">
              <span
                className="w-2 h-2 rounded-full"
                style={{ backgroundColor: COLORS[index] }}
              ></span>

              <div className="text-sm font-medium text-slate-700 dark:text-slate-300">
                {entry.name}
              </div>
            </div>

            <span className="text-sm font-bold text-slate-900 dark:text-white">
              {entry.percentage.toFixed(1)}%
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default DonutChart;
