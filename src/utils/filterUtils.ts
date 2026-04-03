import type { Filters, Transaction } from "../types";

export const applyFilters = (transactions: Transaction[], filters: Filters) => {
  let result = [...transactions];

  if (filters.search) {
    result = result.filter((t) =>
      [t.description || "", t.category || "", t.type || ""]
        .join(" ")
        .toLowerCase()
        .includes(filters.search.toLowerCase()),
    );
  }

  if (filters.category !== "all") {
    result = result.filter(
      (t) => t.category.toLowerCase() === filters.category.toLowerCase(),
    );
  }

  if (filters.type !== "all") {
    result = result.filter((t) => t.type === filters.type);
  }

  if (filters.sortBy === "amount_high") {
    result.sort((a, b) => b.amount - a.amount);
  } else if (filters.sortBy === "amount_low") {
    result.sort((a, b) => a.amount - b.amount);
  } else {
    result.sort(
      (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime(),
    );
  }
  return result;
};
