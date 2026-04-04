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
      <div className="p-5 sm:p-6 md:p-8 rounded-xlbg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-md transition-all duration-300 hover:scale-[1.01]">
        <div className="flex justify-between items-start mb-4">
          <span className="font-medium text-xs sm:text-sm text-slate-600 dark:text-slate-400">
            Total Balance
          </span>

          <div
            className={`flex items-center font-bold text-xs sm:text-sm px-2 py-1 rounded-lg ${
              balanceTrend.type === "positive"
                ? "text-blue-600 bg-blue-100 dark:bg-blue-500/20"
                : balanceTrend.type === "negative"
                  ? "text-red-600 bg-red-100 dark:bg-red-500/20"
                  : "text-gray-500 bg-gray-100 dark:bg-slate-700"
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

        <div className="text-2xl sm:text-3xl md:text-4xl font-extrabold font-manrope text-slate-900 dark:text-white mb-4 tracking-tight">
          ${stats.balance}
        </div>

        <p className="text-xs text-slate-500 dark:text-slate-400bg-slate-100 dark:bg-slate-800 px-3 py-1.5 rounded-full inline-block">
          {balanceTrend.type === "positive"
            ? "You're saving more than last month"
            : "You're saving less than last month"}
        </p>
      </div>

      {/* Card 2 */}
      <div className="p-5 sm:p-6 md:p-8 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-md transition-all duration-300 hover:scale-[1.01]">
        <div className="flex justify-between items-start mb-4">
          <span className="font-medium text-xs sm:text-sm text-slate-600 dark:text-slate-400">
            Monthly Income
          </span>

          {stats.isHighestIncome && (
            <div className="flex items-center font-bold text-xs sm:text-sm px-2 py-1 rounded-lg bg-blue-100 dark:bg-blue-500/20 text-blue-600">
              <FaBoltLightning className="mr-1" />
              <span className="font-black">Highest</span>
            </div>
          )}
        </div>

        <div className="text-2xl sm:text-3xl md:text-4xl font-extrabold font-manrope text-slate-900 dark:text-white mb-4 tracking-tight">
          ${stats.income}
        </div>

        <p className="text-xs text-slate-500 dark:text-slate-400 bg-slate-100 dark:bg-slate-800 px-3 py-1.5 rounded-full inline-block">
          Highest this Month
        </p>
      </div>

      <div className="p-5 sm:p-6 md:p-8 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-md transition-all duration-300 hover:scale-[1.01]">
        <div className="flex justify-between items-start mb-4">
          <span className="font-medium text-xs sm:text-sm text-slate-600 dark:text-slate-400">
            Monthly Expense
          </span>

          <div
            className={`flex items-center font-bold text-xs sm:text-sm px-2 py-1 rounded-lg ${
              expenseTrend.type === "positive"
                ? "text-blue-600 bg-blue-100 dark:bg-blue-500/20"
                : expenseTrend.type === "negative"
                  ? "text-red-600 bg-red-100 dark:bg-red-500/20"
                  : "text-gray-500 bg-gray-100 dark:bg-slate-700"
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

        <div className="text-2xl sm:text-3xl md:text-4xl font-extrabold font-manrope text-slate-900 dark:text-white mb-4 tracking-tight">
          ${stats.expense}
        </div>

        <p className="text-xs text-slate-500 dark:text-slate-400bg-slate-100 dark:bg-slate-800 px-3 py-1.5 rounded-full inline-block">
          {expenseTrend.type === "positive"
            ? "You're spending more than last month"
            : "You're spending less than last month"}
        </p>
      </div>
    </>
  );
};

export default SummaryCards;
