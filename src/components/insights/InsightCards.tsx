import { MdOutlineRestaurant } from "react-icons/md";
import { MdSavings } from "react-icons/md";
import { IoMdTrendingDown } from "react-icons/io";
import { TbCalendarRepeat } from "react-icons/tb";
import { FaCheckCircle } from "react-icons/fa";
import { IoMdTrendingUp } from "react-icons/io";
import { useFinanceStore } from "../../store/useStore";
import { useMemo } from "react";
import {
  getCategoryInsight,
  getOpportunityInsight,
  getPerformanceInsight,
} from "../../utils/insightUtils";

const InsightCards = () => {
  const transactions = useFinanceStore((s) => s.transactions);

  const categoryInsight = useMemo(
    () => getCategoryInsight(transactions),
    [transactions],
  );
  const performanceInsight = useMemo(
    () => getPerformanceInsight(transactions),
    [transactions],
  );
  const opportunityInsight = useMemo(
    () => getOpportunityInsight(transactions),
    [transactions],
  );

  return (
    <>
      <div className="p-5 md:p-6 rounded-lg border bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 hover:border-blue-500/30 transition h-full">
        <div className="flex justify-between items-start mb-5">
          <div className="p-2.5 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
            <MdOutlineRestaurant className="text-lg md:text-xl" />
          </div>

          <span className="text-[10px] font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
            Category Focus
          </span>
        </div>

        <h4 className="text-xs font-medium text-slate-500 dark:text-slate-400 mb-1">
          Highest Spending Category
        </h4>

        <p className="text-lg md:text-xl font-semibold text-slate-900 dark:text-white mb-4">
          {categoryInsight.category}
        </p>

        <div className="space-y-2">
          <div className="flex justify-between text-xs text-slate-500 dark:text-slate-400">
            <span>Monthly Limit</span>
            <span className="font-medium text-slate-700 dark:text-slate-300">
              ${categoryInsight.spent} / ${categoryInsight.limit}
            </span>
          </div>

          <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
            {categoryInsight.insight}
          </p>
        </div>
      </div>

      <div className="p-5 md:p-6 rounded-lg border bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 hover:border-blue-500/30 transition h-full">
        <div className="flex justify-between items-start mb-5">
          <div className="p-2.5 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
            {performanceInsight.isUp ? (
              <IoMdTrendingUp className="text-lg md:text-xl text-green-500" />
            ) : (
              <IoMdTrendingDown className="text-lg md:text-xl text-red-500" />
            )}
          </div>

          <span className="text-[10px] font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
            Performance
          </span>
        </div>

        <h4 className="text-xs font-medium text-slate-500 dark:text-slate-400 mb-1">
          Month-over-Month
        </h4>

        <p className="text-lg md:text-xl font-semibold text-slate-900 dark:text-white mb-3">
          {performanceInsight.isUp
            ? `Spending is up by ${performanceInsight.change}`
            : `Spending is down by ${performanceInsight.change}`}
        </p>

        <p className="text-sm text-slate-600 dark:text-slate-400 mb-4">
          Compared to last month, you've reduced discretionary spending by{" "}
          <span className="font-semibold text-slate-900 dark:text-white">
            ${performanceInsight.difference}
          </span>
          .
        </p>

        <div className="flex items-center gap-2 text-xs font-medium py-1.5 px-2.5 bg-green-100 dark:bg-green-500/20 text-green-700 dark:text-green-400  rounded-md w-fit">
          <FaCheckCircle />
          On track for annual goal
        </div>
      </div>

      <div className="p-5 md:p-6 rounded-lg border bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 hover:border-blue-500/30 transition h-full">
        <div className="flex justify-between items-start mb-5">
          <div className="p-2.5 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
            <MdSavings className="text-lg md:text-xl" />
          </div>

          <span className="text-[10px] font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
            Opportunity
          </span>
        </div>

        <h4 className="text-xs font-medium text-slate-500 dark:text-slate-400 mb-1">
          Savings Opportunity
        </h4>

        <p className="text-lg md:text-xl font-semibold text-slate-900 dark:text-white mb-3">
          {opportunityInsight?.insight}
          <span className="text-blue-500 ml-1">
            ${opportunityInsight?.savings}/year
          </span>
        </p>

        <div className="p-3 rounded-md mb-3 bg-slate-100 dark:bg-slate-800">
          <div className="flex justify-between text-xs mb-1 text-slate-500 dark:text-slate-400">
            <span>Current Monthly</span>
            <span className="font-medium text-slate-900 dark:text-white">
              ${opportunityInsight?.monthly}
            </span>
          </div>

          <div className="flex justify-between text-xs text-slate-500 dark:text-slate-400">
            <span>Proposed Annual</span>
            <span className="font-medium text-blue-500">
              ${opportunityInsight?.yearly}
            </span>
          </div>
        </div>
      </div>

      <div className="p-5 md:p-6 rounded-lg border bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 hover:border-blue-500/30 transition h-full">
        <div className="flex justify-between items-start mb-5">
          <div className="p-2.5 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
            <TbCalendarRepeat className="text-lg md:text-xl" />
          </div>

          <span className="text-[10px] font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
            Efficiency
          </span>
        </div>

        <h4 className="text-xs font-medium text-slate-500 dark:text-slate-400 mb-1">
          Unused Subscription
        </h4>

        <p className="text-lg md:text-xl font-semibold text-slate-900 dark:text-white mb-3">
          Paramount+ ($11.99)
        </p>

        <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
          No activity detected in the last 60 days. You could save $143 annually
          by canceling.
        </p>
      </div>
    </>
  );
};

export default InsightCards;
