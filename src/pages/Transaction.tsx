import TransactionTable from "../components/transactions/TransactionTable";
import { IoMdAdd } from "react-icons/io";
import { MdVerifiedUser } from "react-icons/md";
import { useFinanceStore } from "../store/useStore";
import AddEditTransactionModal from "../components/transactions/AddEditTransactionModal";
import DeleteTransactionModal from "../components/transactions/DeleteTransactionModal";
import { FaSearch } from "react-icons/fa";
import type { Filters } from "../types";
import { useEffect } from "react";

const Transaction = () => {
  const filters = useFinanceStore((s) => s.filters);
  const modalType = useFinanceStore((s) => s.modalType);
  const openModal = useFinanceStore((s) => s.openModal);
  const setFilters = useFinanceStore((s) => s.setFilters);
  const role = useFinanceStore((s) => s.role);
  const setRole = useFinanceStore((s) => s.setRole);

  const handleRole = () => {
    if (role === "admin") {
      setRole("user");
    } else {
      setRole("admin");
    }
  };

  useEffect(() => {
    return () => {
      setFilters({
        search: "",
        category: "all",
        type: "all",
        sortBy: "date",
      });
    };
  }, []);

  return (
    <>
      <section className="mb-4 sm:mb-6 space-y-3 sm:space-y-5">
        <div className="flex flex-col gap-6">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
              Transactions
            </h2>
          </div>

          <div className="flex flex-col gap-4 md:gap-5">
            <div className="flex flex-col xl:flex-row xl:items-center xl:justify-between gap-4">
              <div className="flex flex-col sm:flex-row sm:flex-wrap gap-2 sm:gap-3">
                <select
                  onChange={(e) => setFilters({ category: e.target.value })}
                  className="h-9 sm:h-10 w-full sm:w-auto rounded-md px-2 sm:px-3 text-xs sm:text-sm bg-white dark:bg-slate-900  text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700 focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition"
                >
                  <option value="all">All Categories</option>
                  <option value="food">Food</option>
                  <option value="salary">Salary</option>
                  <option value="freelance">Freelance</option>
                  <option value="travel">Travel</option>
                  <option value="shopping">Shopping</option>
                  <option value="subscription">Subscriptions</option>
                </select>

                <select
                  onChange={(e) =>
                    setFilters({ type: e.target.value as Filters["type"] })
                  }
                  className="h-9 sm:h-10 w-full sm:w-auto rounded-md px-2 sm:px-3 text-xs sm:text-sm bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700 focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition"
                >
                  <option value="all">Type: All</option>
                  <option value="income">Type: Income</option>
                  <option value="expense">Type: Expense</option>
                </select>

                <select
                  onChange={(e) =>
                    setFilters({ sortBy: e.target.value as Filters["sortBy"] })
                  }
                  className="h-9 sm:h-10 w-full sm:w-auto rounded-md px-2 sm:px-3 text-xs sm:text-sm bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700 focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition"
                >
                  <option value="date">Sort: Latest</option>
                  <option value="amount_high">Sort: Amount High</option>
                  <option value="amount_low">Sort: Amount Low</option>
                </select>
              </div>

              <div className="relative w-full xl:w-80">
                <FaSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 dark:text-slate-500" />

                <input
                  value={filters.search}
                  onChange={(e) => setFilters({ search: e.target.value })}
                  type="text"
                  placeholder="Search global ledger..."
                  className="w-full h-9 sm:h-10 rounded-lg sm:rounded-full pl-9 sm:pl-10 pr-3 text-xs sm:text-sm bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700 placeholder:text-slate-400 focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none"
                />
              </div>

              {role === "admin" && (
                <button
                  onClick={() => openModal("add")}
                  className="w-full sm:w-auto flex items-center justify-center gap-2 h-9 sm:h-10 px-3 sm:px-4 md:px-5 rounded-md text-xs sm:text-sm bg-blue-600 text-white hover:bg-blue-700  font-medium shadow-sm transition-all hover:scale-[0.98]"
                >
                  <IoMdAdd className="text-lg" />
                  Add Transaction
                </button>
              )}
            </div>
          </div>
        </div>
      </section>

      <TransactionTable />

      <div
        onClick={handleRole}
        className="hidden lg:flex fixed bottom-4 left-4 md:left-72 z-50"
      >
        <div
          className={`backdrop-blur-md rounded-full pl-2 pr-5 py-2 flex items-center gap-2 shadow-lg border hover:cursor-pointer transition-colors ${
            role === "admin"
              ? "bg-blue-500/60 text-white border-blue-400/30"
              : "bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 border-slate-200 dark:border-slate-700"
          }`}
        >
          <div className="bg-blue-500/10 p-2 rounded-full">
            <MdVerifiedUser className="text-blue-500 dark:text-white text-lg" />
          </div>

          <div className="flex flex-col items-center">
            <span className="text-[10px] font-extrabold uppercase tracking-widest text-blue-500 dark:text-white">
              Change Role
            </span>
            <span className="text-sm font-bold dark:text-gray-800 text-center">
              {role === "admin" ? "Administrator" : "User"}
            </span>
          </div>
        </div>
      </div>

      {(modalType === "add" || modalType === "edit") && (
        <AddEditTransactionModal />
      )}
      {modalType === "delete" && <DeleteTransactionModal />}
    </>
  );
};

export default Transaction;
