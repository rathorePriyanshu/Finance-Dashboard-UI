import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { useFinanceStore } from "../../store/useStore";
import { useMemo } from "react";
import { getChartData } from "../../utils/chartUtils";
import EmptyState from "../ErrorHandling/EmptyState";

const BalanceChart = () => {
  const transactions = useFinanceStore((s) => s.transactions);
  const chartRange = useFinanceStore((s) => s.chartRange);
  const setChartRange = useFinanceStore((s) => s.setChartRange);

  const chartData = useMemo(
    () => getChartData(transactions, chartRange),
    [transactions, chartRange],
  );

  if (!transactions.length || !chartData.length) {
    return (
      <EmptyState message="No transactions to display. Add some transactions to see your financial pulse!" />
    );
  }

  return (
    <div className="lg:col-span-2 rounded-xl p-6 md:p-8 border border-slate-200/50 dark:border-slate-800 bg-white dark:bg-slate-900 relative overflow-hidden transition-colors">
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-end gap-4 mb-6 md:mb-8">
        <div>
          <h3 className="text-base md:text-lg font-bold font-manrope text-slate-900 dark:text-white">
            Financial Pulse
          </h3>
          <p className="text-xs md:text-sm text-slate-500 dark:text-slate-400">
            Wealth accumulation over 12 months
          </p>
        </div>

        <div className="flex bg-slate-100 dark:bg-slate-800 p-1 rounded-full w-fit">
          {[12, 6, 3].map((range) => {
            const isActive = chartRange === range;

            return (
              <button
                key={range}
                onClick={() => setChartRange(range)}
                className={`
              px-3 py-1.5 text-xs font-semibold rounded-full transition-all duration-200
              ${
                isActive
                  ? "bg-white dark:bg-slate-900 text-blue-600 shadow-sm"
                  : "text-slate-600 dark:text-slate-400 hover:bg-white/60 dark:hover:bg-slate-700"
              }
            `}
              >
                {range === 12 ? "1Y" : range === 6 ? "6M" : "3M"}
              </button>
            );
          })}
        </div>
      </div>

      <div className="bg-slate-50 dark:bg-slate-800 p-4 rounded-xl shadow-sm h-[260px] md:h-[300px] transition-colors">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={chartData}>
            <XAxis dataKey="month" stroke="#94a3b8" />
            <YAxis stroke="#94a3b8" />
            <Tooltip
              contentStyle={{
                backgroundColor: "#0f172a",
                border: "none",
                borderRadius: "8px",
                color: "#fff",
              }}
            />
            <Line
              type="monotone"
              dataKey="value"
              stroke="#4F46E5"
              strokeWidth={3}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default BalanceChart;
