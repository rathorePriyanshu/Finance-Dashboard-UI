import type { Transaction } from "../types";

export const getCategoryInsight = (transactions: Transaction[]) => {
  const expenseMap: Record<string, number> = {};

  transactions.forEach((t) => {
    if (t.type === "expense") {
      expenseMap[t.category] = (expenseMap[t.category] || 0) + t.amount;
    }
  });

  let topCategory = "";
  let topAmount = 0;
  let totalExpense = 0;

  Object.entries(expenseMap).forEach(([cat, amount]) => {
    totalExpense += amount;

    if (amount > topAmount) {
      topAmount = amount;
      topCategory = cat;
    }
  });

  const percentage =
    totalExpense === 0 ? 0 : ((topAmount / totalExpense) * 100).toFixed(0);

  const limit = Math.round(topAmount * 1.5);

  return {
    category: topCategory,
    spent: topAmount,
    limit,
    percentage,
    insight: `${topCategory} accounts for ${percentage}% of your spending.`,
  };
};

export const getPerformanceInsight = (transactions: Transaction[]) => {
  const now = new Date();
  const currentMonth = now.getMonth();
  const lastMonth = currentMonth - 1;

  let current = 0;
  let previous = 0;

  transactions.forEach((t) => {
    if (t.type !== "expense") return;

    const m = new Date(t.date).getMonth();

    if (m === currentMonth) current += t.amount;
    if (m === lastMonth) previous += t.amount;
  });

  const change = previous === 0 ? 0 : ((current - previous) / previous) * 100;

  const difference = current - previous;

  return {
    change: change.toFixed(1),
    isUp: change > 0,
    difference: Math.abs(difference),
    current,
    previous,
  };
};

export const getOpportunityInsight = (transactions: Transaction[]) => {
  const subs = transactions.filter(
    (t) =>
      t.type === "expense" &&
      (t.category.toLowerCase().includes("sub") ||
        t.description.toLowerCase().includes("netflix") ||
        t.description.toLowerCase().includes("spotify")),
  );

  if (!subs.length) return null;

  const monthly = subs.reduce((sum, t) => sum + t.amount, 0);

  // assume yearly plan saves 20%
  const yearly = monthly * 12 * 0.8;
  const savings = monthly * 12 - yearly;

  return {
    monthly: monthly.toFixed(1),
    yearly: yearly.toFixed(1),
    savings: savings.toFixed(0),
    insight: `Switching subscriptions to yearly plans could save`,
  };
};
