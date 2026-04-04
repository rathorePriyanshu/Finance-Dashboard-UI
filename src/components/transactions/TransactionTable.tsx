import { useEffect, useMemo } from "react";
import { useDebounce } from "../../hooks/useDebounce";
import { useFinanceStore } from "../../store/useStore";
import { applyFilters } from "../../utils/filterUtils";
import PaginationFooter from "./PaginationFooter";
import { CiEdit } from "react-icons/ci";
import { MdOutlineDelete } from "react-icons/md";
import {
  getPageNumbers,
  getTotalPages,
  paginate,
} from "../../utils/paginationUtils";
import EmptyState from "../ErrorHandling/EmptyState";

const TransactionTable = () => {
  const transactions = useFinanceStore((s) => s.transactions);
  const filters = useFinanceStore((s) => s.filters);
  const openModal = useFinanceStore((s) => s.openModal);
  const currentPage = useFinanceStore((s) => s.currentPage);
  const itemsPerPage = useFinanceStore((s) => s.itemsPerPage);
  const setPage = useFinanceStore((s) => s.setPage);
  const role = useFinanceStore((s) => s.role);

  const debouncedSearch = useDebounce(filters.search);

  const filtered = useMemo(() => {
    return applyFilters(transactions, {
      ...filters,
      search: debouncedSearch,
    });
  }, [transactions, filters, debouncedSearch]);

  const paginated = useMemo(() => {
    return paginate(filtered, currentPage, itemsPerPage);
  }, [filtered, currentPage, itemsPerPage]);

  const totalPages = getTotalPages(filtered.length, itemsPerPage);
  const pages = getPageNumbers(currentPage, totalPages);
  const startIndex = (currentPage - 1) * itemsPerPage + 1;
  const endIndex = Math.min(currentPage * itemsPerPage, filtered.length);

  useEffect(() => {
    setPage(1);
  }, [filters.search, filters.category, filters.type, filters.sortBy]);

  return (
    <div className="rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm">
      <div className="grid sm:grid-cols-2 gap-3 p-3 lg:hidden">
        {paginated.length === 0 ? (
          <div className="col-span-full text-center py-10">
            <EmptyState message="No transactions found." />
          </div>
        ) : (
          paginated.map((transaction) => (
            <div
              key={transaction.id}
              className="p-3 sm:p-4 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900"
            >
              <div className="flex justify-between items-start">
                <div>
                  <p className="text-sm font-semibold text-slate-900 dark:text-white">
                    {transaction.description}
                  </p>
                  <p className="text-[11px] text-slate-500">
                    {transaction.date}
                  </p>
                </div>

                <p
                  className={`text-sm font-bold ${
                    transaction.type === "income"
                      ? "text-green-600"
                      : "text-red-600"
                  }`}
                >
                  ₹{transaction.amount}
                </p>
              </div>

              <div className="flex justify-between mt-2 text-[11px]">
                <span className="px-2 py-1 rounded bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400">
                  {transaction.category}
                </span>

                <span
                  className={`font-medium ${
                    transaction.type === "income"
                      ? "text-green-500"
                      : "text-red-500"
                  }`}
                >
                  {transaction.type}
                </span>
              </div>

              {role === "admin" && (
                <div className="flex justify-end gap-2 mt-3">
                  <button
                    onClick={() => openModal("edit", transaction)}
                    className="p-1.5 rounded-md hover:bg-blue-500/10 text-blue-500"
                  >
                    <CiEdit />
                  </button>

                  <button
                    onClick={() => openModal("delete", transaction)}
                    className="p-1.5 rounded-md hover:bg-red-500/10 text-red-500"
                  >
                    <MdOutlineDelete />
                  </button>
                </div>
              )}
            </div>
          ))
        )}
      </div>

      <div className="hidden lg:block overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead className="bg-slate-50 dark:bg-slate-800/50">
            <tr>
              <th className="px-6 py-3 text-xs font-semibold uppercase text-slate-500 dark:text-slate-400">
                Date
              </th>
              <th className="px-6 py-3 text-xs font-semibold uppercase text-slate-500 dark:text-slate-400">
                Description
              </th>
              <th className="px-6 py-3 text-xs font-semibold uppercase text-slate-500 dark:text-slate-400">
                Category
              </th>
              <th className="px-6 py-3 text-xs text-right font-semibold uppercase text-slate-500 dark:text-slate-400">
                Amount
              </th>
              <th className="px-6 py-3 text-xs font-semibold uppercase text-slate-500 dark:text-slate-400">
                Type
              </th>
              {role === "admin" && (
                <th className="px-6 py-3 text-xs text-right font-semibold uppercase text-slate-500 dark:text-slate-400">
                  Actions
                </th>
              )}
            </tr>
          </thead>

          <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
            {paginated.map((transaction) => (
              <tr
                key={transaction.id}
                className="group hover:bg-slate-50 dark:hover:bg-slate-800/60 transition"
              >
                <td className="px-6 py-3 text-sm text-slate-600 dark:text-slate-400 whitespace-nowrap">
                  {transaction.date}
                </td>

                <td className="px-6 py-3 text-sm font-medium text-slate-900 dark:text-white whitespace-nowrap">
                  {transaction.description}
                </td>

                <td className="px-6 py-3 whitespace-nowrap">
                  <span className="px-2 py-1 text-[10px] font-semibold rounded bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400">
                    {transaction.category}
                  </span>
                </td>

                <td
                  className={`px-6 py-3 text-sm text-right font-semibold ${
                    transaction.type === "income"
                      ? "text-green-600"
                      : "text-red-600"
                  }`}
                >
                  ₹{transaction.amount}
                </td>

                <td
                  className={`px-6 py-3 text-xs font-semibold ${
                    transaction.type === "income"
                      ? "text-green-500"
                      : "text-red-500"
                  }`}
                >
                  {transaction.type}
                </td>

                {role === "admin" && (
                  <td className="px-6 py-3 text-right">
                    <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition">
                      <button
                        onClick={() => openModal("edit", transaction)}
                        className="p-1.5 rounded-md hover:bg-blue-500/10 text-blue-500"
                      >
                        <CiEdit />
                      </button>

                      <button
                        onClick={() => openModal("delete", transaction)}
                        className="p-1.5 rounded-md hover:bg-red-500/10 text-red-500"
                      >
                        <MdOutlineDelete />
                      </button>
                    </div>
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {filtered.length > 0 && (
        <div className="px-4 sm:px-6 py-3 border-t border-slate-200 dark:border-slate-800">
          <PaginationFooter
            currentPage={currentPage}
            totalPages={totalPages}
            pages={pages}
            startIndex={startIndex}
            endIndex={endIndex}
            totalItems={filtered.length}
          />
        </div>
      )}
    </div>
  );
};

export default TransactionTable;
