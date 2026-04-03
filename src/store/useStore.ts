import { create } from "zustand";
import type { Transaction } from "../types";
import { categories, initialTransactions } from "../data/initialData";

interface Store {
  transactions: Transaction[];
  categories: string[];
  role: "admin" | "user";
  chartRange: number;

  setRole: (role: Store["role"]) => void;
  setChartRange: (range: number) => void;
}

export const useFinanceStore = create<Store>((set) => {
  const stored = localStorage.getItem("transcactions");

  return {
    transactions: stored ? JSON.parse(stored) : initialTransactions,
    categories: categories,
    role: "user",
    chartRange: 12,

    setRole: (role) => set({ role }),
    setChartRange: (range: number) => set({ chartRange: range }),
  };
});

useFinanceStore.subscribe((state) => {
  localStorage.setItem("transcactions", JSON.stringify(state.transactions));
});
