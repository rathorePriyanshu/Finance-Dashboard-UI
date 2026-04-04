import { lazy, Suspense } from "react";
import SummaryCards from "../components/dashboard/SummaryCards";
import { useFinanceStore } from "../store/useStore";
import EmptyState from "../components/ErrorHandling/EmptyState";

const Dashboard = () => {
  const transactions = useFinanceStore((s) => s.transactions);

  if (!transactions.length) {
    return (
      <EmptyState message="No transactions found. Please add some transactions to see your financial overview." />
    );
  }

  const BalanceChart = lazy(
    () => import("../components/dashboard/BalanceChart"),
  );
  const DonutChart = lazy(() => import("../components/dashboard/DonutChart"));
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 transition-colors">
      <section className="mb-8 md:mb-10 px-1">
        <h1 className="text-2xl md:text-3xl font-extrabold font-manrope tracking-tight mb-2 text-slate-900 dark:text-white">
          Good Morning, John
        </h1>
        <p className="text-sm md:text-base text-slate-600 dark:text-slate-400">
          Here is what's happening with your portfolio today
        </p>
      </section>

      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 mb-8 md:mb-10">
        <SummaryCards />
      </section>

      <section className="grid grid-cols-1 lg:grid-cols-3 gap-4 md:gap-6 mb-6 md:mb-8">
        <Suspense
          fallback={
            <div className="h-[260px] md:h-[300px] bg-slate-100 dark:bg-slate-800 animate-pulse rounded-xl" />
          }
        >
          <BalanceChart />
        </Suspense>

        <Suspense
          fallback={
            <div className="h-[260px] md:h-[300px] bg-slate-100 dark:bg-slate-800 animate-pulse rounded-xl" />
          }
        >
          <DonutChart />
        </Suspense>
      </section>
    </div>
  );
};

export default Dashboard;
