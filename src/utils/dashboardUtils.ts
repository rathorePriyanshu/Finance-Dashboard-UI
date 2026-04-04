import type { Transaction } from "../types";

export const getDashboardStats = (transactions: Transaction[]) => {
  if (!transactions.length) {
    return {
      balance: 0,
      income: 0,
      expense: 0,
      balanceChange: 0,
      expenseChange: 0,
      isHighestIncome: false,
    };
  }

  const sorted = [...transactions].sort(
    (a, b) => new Date(a.date).getTime() - new Date(b.date).getTime(),
  );

  const latestDate = new Date(sorted[sorted.length - 1].date);

  const currentMonth = latestDate.getMonth();
  const currentYear = latestDate.getFullYear();

  let lastMonth = currentMonth - 1;
  let lastYear = currentYear;

  if (lastMonth < 0) {
    lastMonth = 11;
    lastYear -= 1;
  }

  let currentIncome = 0;
  let lastIncome = 0;

  let currentExpense = 0;
  let lastExpense = 0;

  const incomeMap: Record<string, number> = {};

  sorted.forEach((t) => {
    const d = new Date(t.date);
    const month = d.getMonth();
    const year = d.getFullYear();
    const key = `${year}-${month}`;

    // income map (for highest)
    if (t.type === "income") {
      incomeMap[key] = (incomeMap[key] || 0) + t.amount;
    }

    // current month
    if (month === currentMonth && year === currentYear) {
      if (t.type === "income") currentIncome += t.amount;
      else currentExpense += t.amount;
    }

    // last month
    if (month === lastMonth && year === lastYear) {
      if (t.type === "income") lastIncome += t.amount;
      else lastExpense += t.amount;
    }
  });

  const currentBalance = currentIncome - currentExpense;
  const lastBalance = lastIncome - lastExpense;

  const calc = (curr: number, prev: number) => {
    if (prev === 0) return 0;
    const change = ((curr - prev) / Math.abs(prev)) * 100;
    return Math.abs(change) > 200 ? Math.sign(change) * 200 : change;
  };

  const balanceChange = currentBalance - lastBalance;
  const expenseChange = calc(currentExpense, lastExpense);

  // highest income logic
  const values = Object.values(incomeMap);
  const currentKey = `${currentYear}-${currentMonth}`;
  const currentMonthIncome = incomeMap[currentKey] || 0;
  const maxIncome = values.length ? Math.max(...values) : 0;

  const isHighestIncome = values.length > 1 && currentMonthIncome === maxIncome;

  return {
    balance: currentBalance,
    income: currentIncome,
    expense: currentExpense,
    balanceChange,
    expenseChange,
    isHighestIncome,
  };
};

export const getTrend = (value: number) => {
  if (value > 0) {
    return {
      type: "positive",
      sign: "+",
    };
  }

  if (value < 0) {
    return {
      type: "negative",
      sign: "",
    };
  }

  return {
    type: "neutral",
    sign: "",
  };
};
