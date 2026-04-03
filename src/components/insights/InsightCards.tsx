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
      <div className="p-6 rounded-xl border group hover:border-blue-500/20 transition-all duration-300">
        <div className="flex justify-between items-start mb-10">
          <div className="p-3 rounded-lg">
            <MdOutlineRestaurant className="text-2xl" />
          </div>
          <span className="text-[10px] font-bold uppercase tracking-widest text-outline">
            Category Focus
          </span>
        </div>
        <h4 className="text-sm font-bold  mb-1">Highest Spending Category</h4>
        <p className="text-2xl font-black mb-4">{categoryInsight.category}</p>
        <div className="space-y-3">
          <div className="flex justify-between text-xs font-bold ">
            <span>Monthly Limit</span>
            <span>
              ${categoryInsight.spent} / ${categoryInsight.limit}
            </span>
          </div>
          <p className="text-xs leading-tight">{categoryInsight.insight}</p>
        </div>
      </div>
      <div className=" p-6 rounded-xl border group hover:border-blue-500/20 transition-all duration-300">
        <div className="flex justify-between items-start mb-6">
          <div className="p-3 rounded-lg">
            {performanceInsight.isUp ? (
              <IoMdTrendingUp />
            ) : (
              <IoMdTrendingDown className="text-2xl" />
            )}
          </div>
          <span className="text-[10px] font-bold uppercase tracking-widest text-outline">
            Performance
          </span>
        </div>
        <h4 className="text-sm font-bold  mb-1">Month-over-Month</h4>
        <p className="text-2xl font-black mb-4">
          {performanceInsight.isUp
            ? `Spending is up by ${performanceInsight.change}`
            : `Spending is down by ${performanceInsight.change}`}
        </p>
        <p className="text-sm  mb-6">
          Compared to last Month, you've reduced discretionary spending by
          <span className=" font-bold">${performanceInsight.difference}</span>.
        </p>
        <div className="flex items-center gap-2 text-xs font-bold py-2 px-3 bg-green-50 text-green-700 rounded-full w-fit">
          <FaCheckCircle />
          On track for annual goal
        </div>
      </div>
      <div className="p-6 rounded-xl border group hover:border-blue-500/20 transition-all duration-300">
        <div className="flex justify-between items-start mb-6">
          <div className="p-3 rounded-lg">
            <MdSavings className="text-2xl" />
          </div>
          <span className="text-[10px] font-bold uppercase tracking-widest text-outline">
            Opportunity
          </span>
        </div>
        <h4 className="text-sm font-bold  mb-1">Savings Opportunity</h4>
        <p className="text-2xl font-black mb-4">
          {opportunityInsight?.insight}
          <span className="text-blue-500 mx-2">
            ${opportunityInsight?.savings}/year.
          </span>
        </p>
        <div className="p-4 rounded-lg mb-4">
          <div className="flex items-center justify-between text-xs mb-2">
            <span>Current Monthly</span>
            <span className="font-bold">${opportunityInsight?.monthly}</span>
          </div>
          <div className="flex items-center justify-between text-xs">
            <span>Proposed Annual</span>
            <span className="font-bold text-primary">
              ${opportunityInsight?.yearly}
            </span>
          </div>
        </div>
      </div>
      <div className=" p-6 rounded-xl border group hover:border-blue-500/20 transition-all duration-300">
        <div className="flex justify-between items-start mb-6">
          <div className="p-3 rounded-lg">
            <TbCalendarRepeat className="text-2xl" />
          </div>
          <span className="text-[10px] font-bold uppercase tracking-widest text-outline">
            Efficiency
          </span>
        </div>
        <h4 className="text-sm font-bold  mb-1">Unused Subscription</h4>
        <p className="text-2xl font-black mb-4">Paramount+ ($11.99)</p>
        <p className="text-xs mb-6">
          No activity detected in the last 60 days. You could save $143 annually
          by canceling.
        </p>
      </div>
    </>
  );
};

export default InsightCards;
