import { lazy, Suspense } from "react";
import SummaryCards from "../components/dashboard/SummaryCards";

const Dashboard = () => {
  const BalanceChart = lazy(
    () => import("../components/dashboard/BalanceChart"),
  );
  const DonutChart = lazy(() => import("../components/dashboard/DonutChart"));
  return (
    <div>
      <section className="mb-10">
        <h1 className="text-3xl font-extrabold font-manrope tracking-tight mb-2">
          Good Morning, John
        </h1>
        <p className=" font-body">
          Here is what's happening with your portfolio today
        </p>
      </section>
      <section className="grid grid-col-1 md:grid-cols-3 mb-10 gap-6">
        <SummaryCards />
      </section>
      <section className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        <Suspense
          fallback={
            <div className="h-[300px] bg-gray-200 animate-pulse rounded-xl" />
          }
        >
          <BalanceChart />
        </Suspense>
        <Suspense
          fallback={
            <div className="h-[300px] bg-gray-200 animate-pulse rounded-xl" />
          }
        >
          <DonutChart />
        </Suspense>
      </section>
    </div>
  );
};

export default Dashboard;
