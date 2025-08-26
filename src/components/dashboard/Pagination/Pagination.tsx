import type { PaginationData } from "@types";
import { PAGINATION_STYLES } from "@/constants/styles/paginationStyles";

export const Pagination = ({
  currentPage,
  totalPages,
  totalItems,
  startIndex,
  endIndex,
  onPageChange,
}: PaginationData) => {
  const handlePrevious = () => {
    onPageChange(Math.max(currentPage - 1, 1));
  };

  const handleNext = () => {
    onPageChange(Math.min(currentPage + 1, totalPages));
  };

  return (
    <div className={PAGINATION_STYLES.container}>
      <div className={PAGINATION_STYLES.info}>
        Showing {startIndex + 1} to {endIndex} of {totalItems} results
      </div>
      <div className={PAGINATION_STYLES.controls}>
        <button
          onClick={handlePrevious}
          disabled={currentPage === 1}
          className={PAGINATION_STYLES.button}
          aria-label="Go to previous page"
        >
          Previous
        </button>
        <span className={PAGINATION_STYLES.pageInfo}>
          Page {currentPage} of {totalPages}
        </span>
        <button
          onClick={handleNext}
          disabled={currentPage === totalPages}
          className={PAGINATION_STYLES.button}
          aria-label="Go to next page"
        >
          Next
        </button>
      </div>
    </div>
  );
};
