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
  }, [filters, transactions, setPage]);

  return (
    <div className="rounded-xl shadow-[0_4px_24px_rgba(0,0,0,0.04)] overflow-hidden">
      <table className="w-full text-left border-collapse">
        <thead>
          <tr className="">
            <th className="px-8 py-5 text-xs text-center font-bold uppercase tracking-wider">
              Date
            </th>
            <th className="px-8 py-5 text-xs text-center font-bold uppercase tracking-wider">
              Description
            </th>
            <th className="px-8 py-5 text-xs text-center font-bold uppercase tracking-wider">
              Category
            </th>
            <th className="px-8 py-5 text-xs text-center font-bold uppercase tracking-wider ">
              Amount
            </th>
            <th className="px-8 py-5 text-xs text-center font-bold uppercase tracking-wider">
              Type
            </th>
            {role === "admin" && (
              <th className="px-8 py-5 text-xs text-center font-bold uppercase tracking-wider ">
                Actions
              </th>
            )}
          </tr>
        </thead>

        <tbody className="divide-y ">
          {paginated.map((transaction) => (
            <tr className="group hover: transition-colors duration-200">
              <td className="px-8 py-5 text-sm text-center font-medium">
                {transaction.date}
              </td>
              <td className="text-center px-8 py-5">
                <p className="text-sm text-center font-semibold">
                  {transaction.description}
                </p>
              </td>
              <td className="px-8 py-5">
                <p className="px-3 py-1 text-center rounded-full text-[10px] font-bold uppercase tracking-wider">
                  {transaction.category}
                </p>
              </td>
              <td
                className={`px-8 py-5 text-center font-headline font-bold ${transaction.type === "income" ? "text-green-500" : "text-red-500"}`}
              >
                {transaction.amount}
              </td>
              <td
                className={`text-center px-8 py-5 text-xs font-bold ${transaction.type === "income" ? "text-blue-500" : "text-red-500"}`}
              >
                {transaction.type}
              </td>
              {role === "admin" && (
                <td className="px-8 py-5 text-center">
                  <div className="flex justify-center gap-2 transition-opacity">
                    <button
                      onClick={() => openModal("edit", transaction)}
                      className="p-1.5 hover:bg-blue-500/10 text-blue-500 rounded-lg transition-colors"
                    >
                      <span className=" text-[20px]" data-icon="edit">
                        <CiEdit />
                      </span>
                    </button>
                    <button
                      onClick={() => openModal("delete", transaction)}
                      className="p-1.5 hover:bg-red-500/10 text-red-500 rounded-lg transition-colors"
                    >
                      <span className="text-[20px]" data-icon="delete">
                        <MdOutlineDelete />
                      </span>
                    </button>
                  </div>
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
      <PaginationFooter
        currentPage={currentPage}
        totalPages={totalPages}
        pages={pages}
        startIndex={startIndex}
        endIndex={endIndex}
        totalItems={filtered.length}
      />
    </div>
  );
};

export default TransactionTable;
