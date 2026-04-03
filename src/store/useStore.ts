import { create } from "zustand";
import type { Filters, ModalType, Transaction } from "../types";
import { categories, initialTransactions } from "../data/initialData";

interface Store {
  transactions: Transaction[];
  categories: string[];
  role: "admin" | "user";
  chartRange: number;
  theme: "light" | "dark";

  isModalOpen: boolean;
  modalType: ModalType;
  selectedTransaction: Transaction | null;

  filters: Filters;

  currentPage: number;
  itemsPerPage: number;

  setRole: (role: Store["role"]) => void;
  setPage: (page: number) => void;
  setChartRange: (range: number) => void;

  addTransaction: (transaction: Transaction) => void;
  editTransaction: (t: Transaction) => void;
  deleteTransaction: (id: string) => void;

  setFilters: (filters: Partial<Filters>) => void;

  openModal: (type: ModalType, tx?: Transaction) => void;
  closeModal: () => void;

  toggleTheme: () => void;
}

export const useFinanceStore = create<Store>((set) => {
  const stored = localStorage.getItem("transcactions");

  return {
    transactions: stored ? JSON.parse(stored) : initialTransactions,
    categories: categories,
    theme: "light",
    role: "user",
    chartRange: 12,
    filters: {
      search: "",
      category: "all",
      type: "all",
      sortBy: "date",
    },
    isModalOpen: false,
    modalType: null,
    selectedTransaction: null,
    currentPage: 1,
    itemsPerPage: 5,

    setRole: (role) => set({ role }),
    setPage: (page) => set({ currentPage: page }),
    setChartRange: (range: number) => set({ chartRange: range }),

    openModal: (type, tx) =>
      set({
        modalType: type,
        selectedTransaction: tx || null,
      }),
    closeModal: () =>
      set({
        modalType: null,
        selectedTransaction: null,
      }),

    addTransaction: (t) =>
      set((state) => ({
        transactions: [...state.transactions, t],
      })),
    editTransaction: (updated) =>
      set((state) => ({
        transactions: state.transactions.map((t) =>
          t.id === updated.id ? updated : t,
        ),
      })),
    deleteTransaction: (id) =>
      set((state) => ({
        transactions: state.transactions.filter((t) => t.id !== id),
      })),

    setFilters: (filters) =>
      set((state) => ({
        filters: { ...state.filters, ...filters },
      })),

    toggleTheme: () =>
      set((state) => ({
        theme: state.theme === "light" ? "dark" : "light",
      })),
  };
});

useFinanceStore.subscribe((state) => {
  localStorage.setItem("transcactions", JSON.stringify(state.transactions));
});
