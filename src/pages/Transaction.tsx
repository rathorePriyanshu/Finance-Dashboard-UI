import TransactionTable from "../components/transactions/TransactionTable";
import { IoMdAdd } from "react-icons/io";
import { MdVerifiedUser } from "react-icons/md";
import { useFinanceStore } from "../store/useStore";
import AddEditTransactionModal from "../components/transactions/AddEditTransactionModal";
import DeleteTransactionModal from "../components/transactions/DeleteTransactionModal";
import { FaSearch } from "react-icons/fa";
import type { Filters } from "../types";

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

  return (
    <>
      <section className="mb-10 space-y-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-4 flex-1">
            <h2 className="text-3xl font-extrabold tracking-tight">
              Transactions
            </h2>
            <div className="w-full flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap gap-2">
                <select
                  onChange={(e) => setFilters({ category: e.target.value })}
                  className=" border-none rounded-lg py-2.5 px-4 text-sm shadow-sm ring-1 ring-black/[0.03] focus:ring-blue-500 appearance-none cursor-pointer pr-10"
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
                  className=" border-none rounded-lg py-2.5 px-4 text-sm shadow-sm ring-1 ring-black/[0.03] focus:ring-blue-500 appearance-none cursor-pointer pr-10"
                >
                  <option value="all">Type: All</option>
                  <option value="income">Type: Income</option>
                  <option value="expense">Type: Expense</option>
                </select>
                <select
                  onChange={(e) =>
                    setFilters({ sortBy: e.target.value as Filters["sortBy"] })
                  }
                  className=" border-none rounded-lg py-2.5 px-4 text-sm shadow-sm ring-1 ring-black/[0.03] focus:ring-blue-500 appearance-none cursor-pointer pr-10"
                >
                  <option value="date">Sort: Latest</option>
                  <option value="amount_high">Sort: Amount High</option>
                  <option value="amount_low">Sort: Amount Low</option>
                </select>
              </div>
              <div className="relative w-full max-w-md">
                <span
                  className="absolute left-3 top-1/2 -translate-y-1/2 "
                  data-icon="search"
                >
                  <FaSearch />
                </span>
                <input
                  value={filters.search}
                  onChange={(e) => setFilters({ search: e.target.value })}
                  className="w-full border-none rounded-full py-2 pl-10 pr-4 text-sm focus:ring-2 focus:ring-blue-500/20 "
                  placeholder="Search global ledger..."
                  type="text"
                />
              </div>
              {role === "admin" && (
                <button
                  onClick={() => openModal("add")}
                  className="flex items-center gap-2 bg-blue-500 px-6 py-3 rounded-lg font-bold shadow-sm transition-all hover:brightness-110 active:scale-95"
                >
                  <span className="text-lg" data-icon="add">
                    <IoMdAdd />
                  </span>
                  Add Transaction
                </button>
              )}
              {(modalType === "add" || modalType === "edit") && (
                <AddEditTransactionModal />
              )}

              {modalType === "delete" && <DeleteTransactionModal />}
            </div>
          </div>
        </div>
      </section>
      <TransactionTable />
      <div onClick={handleRole} className="bottom-5 left-72 z-50 fixed">
        <div
          className={`backdrop-blur-md rounded-full pl-2 pr-6 py-2 flex items-center gap-3 shadow-xl border hover:cursor-pointer border-white/20 ${role === "admin" ? "bg-blue-500/50 text-white" : "bg-white"}`}
        >
          <div className="bg-blue-500/10 p-2 rounded-full">
            <span className=" text-blue-500 text-lg" data-icon="verified_user">
              <MdVerifiedUser />
            </span>
          </div>
          <div className="flex flex-col">
            <span className="text-[10px]  font-extrabold uppercase tracking-widest text-blue-500">
              Change Role
            </span>
            <div className="flex items-center gap-2 cursor-pointer group">
              <span className="text-sm font-bold ">
                {role === "admin" ? "Administrator" : "User"}
              </span>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Transaction;
