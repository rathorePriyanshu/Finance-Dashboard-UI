import { FaChevronLeft } from "react-icons/fa";
import { FaChevronRight } from "react-icons/fa";
import { useFinanceStore } from "../../store/useStore";

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  pages: number[];
  startIndex: number;
  endIndex: number;
  totalItems: number;
}

const PaginationFooter = ({
  currentPage,
  totalPages,
  pages,
  startIndex,
  endIndex,
  totalItems,
}: PaginationProps) => {
  const setPage = useFinanceStore((s) => s.setPage);

  if (totalItems === 0) return null;

  return (
    <div className="px-4 py-6 flex items-center justify-between border-t border-slate-200/50 dark:border-slate-800 bg-white dark:bg-slate-900 transition-colors">
      <p className="text-xs font-medium text-slate-600 dark:text-slate-400">
        Showing {startIndex} to {endIndex} of {totalItems} transactions
      </p>

      <div className="flex items-center gap-1">
        <button
          onClick={() => setPage(currentPage - 1)}
          disabled={currentPage === 1}
          className="p-2 rounded-lg transition-colors hover:bg-slate-200 dark:hover:bg-slate-800 disabled:opacity-30"
        >
          <FaChevronLeft className="text-lg text-slate-600 dark:text-slate-400" />
        </button>
        {pages.map((page) => (
          <button
            key={page}
            onClick={() => setPage(page)}
            className={`w-8 h-8 rounded-lg text-xs font-bold transition-colors ${
              currentPage === page
                ? "bg-blue-500 text-white"
                : "text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-800"
            }`}
          >
            {page}
          </button>
        ))}

        <button
          onClick={() => setPage(currentPage + 1)}
          disabled={currentPage === totalPages}
          className="p-2 rounded-lg transition-colors hover:bg-slate-200 dark:hover:bg-slate-800  disabled:opacity-30"
        >
          <FaChevronRight className="text-lg text-slate-600 dark:text-slate-400" />
        </button>
      </div>
    </div>
  );
};

export default PaginationFooter;
