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

  return (
    <div className="px-8 py-6 flex items-center justify-between border-t">
      <p className="text-xs font-medium">
        Showing {startIndex} to {endIndex} of {totalItems} transactions
      </p>
      <div className="flex items-center gap-1">
        <button
          onClick={() => setPage(currentPage - 1)}
          disabled={currentPage === 1}
          className="p-2 hover: rounded-lg disabled:opacity-30"
        >
          <span className="text-lg" data-icon="chevron_left">
            <FaChevronLeft />
          </span>
        </button>
        {pages.map((page) => (
          <button
            key={page}
            onClick={() => setPage(page)}
            className={`w-8 h-8 rounded-lg text-xs font-bold ${
              currentPage === page
                ? "bg-blue-500 text-white"
                : "hover:bg-gray-100"
            }`}
          >
            {page}
          </button>
        ))}
        <button
          onClick={() => setPage(currentPage + 1)}
          disabled={currentPage === totalPages}
          className="p-2 hover: rounded-lg"
        >
          <span className="text-lg" data-icon="chevron_right">
            <FaChevronRight />
          </span>
        </button>
      </div>
    </div>
  );
};

export default PaginationFooter;
