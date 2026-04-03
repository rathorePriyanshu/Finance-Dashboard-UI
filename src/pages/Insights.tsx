import InsightCards from "../components/insights/InsightCards";

const Insights = () => {
  return (
    <section className="p-8 max-w-7xl mx-auto">
      <div className="mb-10">
        <h2 className="text-3xl font-extrabold  tracking-tight mb-2">
          Financial Insights
        </h2>
        <p className=" font-body">
          Key observations from your transaction data.
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <InsightCards />
      </div>
    </section>
  );
};

export default Insights;
