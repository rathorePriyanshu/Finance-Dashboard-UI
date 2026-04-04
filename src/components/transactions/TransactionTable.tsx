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
    <div className="rounded-lg overflow-hidden bg-white dark:bg-slate-900  border border-slate-200 dark:border-slate-800 shadow-sm transition-colors">
      <table className="w-full text-left border-collapse">
        <thead className="bg-slate-50 dark:bg-slate-800/50">
          <tr>
            <th className="px-4 md:px-6 py-3 text-xs text-left font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Date
            </th>
            <th className="px-4 md:px-6 py-3 text-left text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Description
            </th>
            <th className="px-4 md:px-6 py-3 text-left text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Category
            </th>
            <th className="px-4 md:px-6 py-3 text-right text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Amount
            </th>
            <th className="px-4 md:px-6 py-3 text-left text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Type
            </th>
            {role === "admin" && (
              <th className="px-4 md:px-6 py-3 text-right text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Actions
              </th>
            )}
          </tr>
        </thead>

        <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
          {paginated.length === 0 ? (
            <tr>
              <td colSpan={5} className="text-center py-10">
                <EmptyState message="No transactions found. Try adjusting your filters or adding new transactions." />
              </td>
            </tr>
          ) : (
            paginated.map((transaction) => (
              <tr
                key={transaction.id}
                className="group transition-colors duration-150 hover:bg-slate-50 dark:hover:bg-slate-800/60"
              >
                <td className="px-4 md:px-6 py-3 text-sm text-left text-slate-600 dark:text-slate-400 whitespace-nowrap">
                  {transaction.date}
                </td>

                <td className="px-4 md:px-6 py-3">
                  <p className="text-sm font-medium text-slate-900 dark:text-white">
                    {transaction.description}
                  </p>
                </td>
                <td className="px-4 md:px-6 py-3">
                  <span
                    className="inline-block px-2.5 py-0.5 rounded-md text-[10px] font-semibold uppercase tracking-wide 
              bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400"
                  >
                    {transaction.category}
                  </span>
                </td>

                <td
                  className={`px-4 md:px-6 py-3 text-sm text-right font-semibold tabular-nums ${
                    transaction.type === "income"
                      ? "text-green-600"
                      : "text-red-600"
                  }`}
                >
                  {transaction.amount}
                </td>

                <td
                  className={`px-4 md:px-6 py-3 text-xs font-semibold ${
                    transaction.type === "income"
                      ? "text-green-500"
                      : "text-red-500"
                  }`}
                >
                  {transaction.type}
                </td>

                {role === "admin" && (
                  <td className="px-4 md:px-6 py-3 text-right">
                    <div className="flex justify-end gap-1 opacity-0 group-hover:opacity-100 transition">
                      <button
                        onClick={() => openModal("edit", transaction)}
                        className="p-1.5 rounded-md transition-colors hover:bg-blue-500/10 dark:hover:bg-blue-500/20 text-blue-500"
                      >
                        <span className="text-[18px]">
                          <CiEdit />
                        </span>
                      </button>

                      <button
                        onClick={() => openModal("delete", transaction)}
                        className="p-1.5 rounded-md transition-colors hover:bg-red-500/10 dark:hover:bg-red-500/20 text-red-500"
                      >
                        <span className="text-[18px]">
                          <MdOutlineDelete />
                        </span>
                      </button>
                    </div>
                  </td>
                )}
              </tr>
            ))
          )}
        </tbody>
      </table>

      {filtered.length > 0 && (
        <PaginationFooter
          currentPage={currentPage}
          totalPages={totalPages}
          pages={pages}
          startIndex={startIndex}
          endIndex={endIndex}
          totalItems={filtered.length}
        />
      )}
    </div>
  );
};

export default TransactionTable;
