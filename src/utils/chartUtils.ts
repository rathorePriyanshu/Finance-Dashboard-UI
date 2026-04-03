import type { Transaction } from "../types";

export const getChartData = (transactions: Transaction[], months: number) => {
  const sorted = [...transactions].sort(
    (a, b) => new Date(a.date).getTime() - new Date(b.date).getTime(),
  );

  const monthlyMap: Record<string, number> = {};

  sorted.forEach((t) => {
    const d = new Date(t.date);
    const key = `${d.getFullYear()}-${d.getMonth()}`;

    if (!monthlyMap[key]) monthlyMap[key] = 0;

    monthlyMap[key] += t.type === "income" ? t.amount : -t.amount;
  });

  const entries = Object.entries(monthlyMap);

  const lastMonths = entries.slice(-months);

  return lastMonths.map(([key, value]) => {
    const [year, month] = key.split("-");

    return {
      month: new Date(+year, +month).toLocaleString("default", {
        month: "short",
      }),
      value,
    };
  });
};

export const getCategoryBreakdown = (transactions: Transaction[]) => {
  const map: Record<string, number> = {};

  transactions
    .filter((t) => t.type === "expense")
    .forEach((t) => {
      map[t.category] = (map[t.category] || 0) + t.amount;
    });

  const total = Object.values(map).reduce((sum, val) => sum + val, 0);

  const sorted = Object.entries(map).sort((a, b) => b[1] - a[1]);

  const top = sorted.slice(0, 3);
  const others = sorted.slice(3);

  const othersTotal = others.reduce((sum, item) => sum + item[1], 0);

  const result = top.map(([name, value]) => ({
    name,
    value,
    percentage: total === 0 ? 0 : (value / total) * 100,
  }));

  if (othersTotal > 0) {
    result.push({
      name: "Others",
      value: othersTotal,
      percentage: total === 0 ? 0 : (othersTotal / total) * 100,
    });
  }

  return result;
};
