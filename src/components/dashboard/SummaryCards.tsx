import { useMemo } from "react";
import { useFinanceStore } from "../../store/useStore";
import { getDashboardStats, getTrend } from "../../utils/dashboardUtils";
import { IoMdTrendingUp } from "react-icons/io";
import { IoMdTrendingDown } from "react-icons/io";
import { FaBoltLightning } from "react-icons/fa6";

const SummaryCards = () => {
  const transactions = useFinanceStore((s) => s.transactions);
  const stats = useMemo(() => getDashboardStats(transactions), [transactions]);
  const balanceTrend = getTrend(stats.balanceChange);
  const expenseTrend = getTrend(stats.expenseChange);

  return (
    <>
      <div className="p-8 rounded-xl bg-white border border-outline-variant/10 transition-all hover:scale-[1.01]">
        <div className="flex justify-between items-start mb-4">
          <span className="font-medium text-sm">Total Balance</span>
          <div
            className={`flex items-center font-bold text-sm px-2 py-1 rounded-lg ${
              balanceTrend.type === "positive"
                ? "text-blue-500 bg-blue-200/50"
                : balanceTrend.type === "negative"
                  ? "text-red-500 bg-red-200/50"
                  : "text-gray-500 bg-gray-200/50"
            }`}
          >
            {balanceTrend.type === "positive" && (
              <IoMdTrendingUp className="text-sm mr-1" />
            )}
            {balanceTrend.type === "negative" && (
              <IoMdTrendingDown className="text-sm mr-1" />
            )}
            {balanceTrend.sign}
            {stats.balanceChange.toFixed(1)}%
          </div>
        </div>
        <div className="text-4xl font-extrabold font-manrope text-on-surface mb-4 tracking-tighter">
          ${stats.balance}
        </div>
        <p className="text-xs text-on-surface-variant px-3 py-1.5 rounded-full inline-block">
          {balanceTrend.type === "positive"
            ? "You're saving more than last month"
            : "You're saving less than last month"}
        </p>
      </div>
      <div className="p-8 rounded-xl bg-white border border-outline-variant/10 transition-all hover:scale-[1.01]">
        <div className="flex justify-between items-start mb-4">
          <span className="font-medium text-sm">Monthly Income</span>
          {stats.isHighestIncome ? (
            <div className="flex items-center text-primary font-bold text-sm bg-blue-500-container/30 px-2 py-1 rounded-lg">
              <span className="flex gap-2 items-center">
                <FaBoltLightning className="text-blue-500 text-center" />
                <p className="text-center font-black text-blue-500">Highest</p>
              </span>
            </div>
          ) : null}
        </div>
        <div className="text-4xl font-extrabold font-manrope mb-4 tracking-tighter">
          ${stats.income}
        </div>
        <p className="text-xs px-3 py-1.5 rounded-full inline-block">
          Highest this Month
        </p>
      </div>
      <div className="p-8 rounded-xl bg-white border border-outline-variant/10 transition-all hover:scale-[1.01]">
        <div className="flex justify-between items-start mb-4">
          <span className="font-medium text-sm">Monthly Expense</span>
          <div
            className={`flex items-center font-bold text-sm px-2 py-1 rounded-lg ${
              expenseTrend.type === "positive"
                ? "text-blue-500 bg-blue-200/50"
                : expenseTrend.type === "negative"
                  ? "text-red-500 bg-red-200/50"
                  : "text-gray-500 bg-gray-200/50"
            }`}
          >
            {expenseTrend.type === "positive" && (
              <IoMdTrendingUp className="text-sm mr-1" />
            )}
            {expenseTrend.type === "negative" && (
              <IoMdTrendingDown className="text-sm mr-1" />
            )}
            {expenseTrend.sign}
            {stats.expenseChange.toFixed(1)}%
          </div>
        </div>
        <div className="text-4xl font-extrabold font-manrope mb-4 tracking-tighter">
          ${stats.expense}
        </div>
        <p className="text-xs  px-3 py-1.5 rounded-full inline-block">
          {expenseTrend.type === "positive"
            ? "You're spending more than last month"
            : "You're spending less than last month"}
        </p>
      </div>
    </>
  );
};

export default SummaryCards;
