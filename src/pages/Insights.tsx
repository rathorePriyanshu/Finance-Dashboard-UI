import EmptyState from "../components/ErrorHandling/EmptyState";
import InsightCards from "../components/insights/InsightCards";
import { useFinanceStore } from "../store/useStore";

const Insights = () => {
  const transactions = useFinanceStore((s) => s.transactions);

  if (!transactions.length) {
    return (
      <EmptyState message="No transactions yet. Add some to see insights!" />
    );
  }

  return (
    <section className="w-full px-4 sm:px-6 lg:px-8 py-6 md:py-8 max-w-7xl mx-auto transition-colors">
      <div className="mb-6 md:mb-8">
        <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
          Financial Insights
        </h2>

        <p className="mt-1 text-sm md:text-base text-slate-600 dark:text-slate-400">
          Key observations from your transaction data.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4 md:gap-6">
        <InsightCards />
      </div>
    </section>
  );
};

export default Insights;
