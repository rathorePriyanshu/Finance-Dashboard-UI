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

const BalanceChart = () => {
  const { transactions, chartRange, setChartRange } = useFinanceStore();
  const chartData = useMemo(
    () => getChartData(transactions, chartRange),
    [transactions, chartRange],
  );

  return (
    <div className="lg:col-span-2 rounded-xl p-8 border border-outline-variant/10 relative overflow-hidden">
      <div className="flex justify-between items-end mb-8">
        <div>
          <h3 className="text-lg font-bold font-manrope">Financial Pulse</h3>
          <p className="text-sm">Wealth accumulation over 12 months</p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => setChartRange(12)}
            className="px-3 py-1 text-xs font-bold bg-primary  rounded-full"
          >
            1Y
          </button>
          <button
            onClick={() => setChartRange(6)}
            className="px-3 py-1 text-xs font-medium  rounded-full transition-colors"
          >
            6M
          </button>
          <button
            onClick={() => setChartRange(3)}
            className="px-3 py-1 text-xs font-medium  rounded-full transition-colors"
          >
            3M
          </button>
        </div>
      </div>
      <div className="bg-white p-4 rounded-xl shadow-sm h-[300px]">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={chartData}>
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip />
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
