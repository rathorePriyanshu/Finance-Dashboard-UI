import type { Transaction } from "../types";

export const paginate = (
  data: Transaction[],
  currentPage: number,
  itemsPerPage: number,
) => {
  const start = (currentPage - 1) * itemsPerPage;
  return data.slice(start, start + itemsPerPage);
};

export const getTotalPages = (length: number, itemsPerPage: number) => {
  return Math.ceil(length / itemsPerPage);
};

export const getPageNumbers = (currentPage: number, totalPages: number) => {
  const pages = [];

  let start = Math.max(1, currentPage - 1);
  const end = Math.min(totalPages, start + 2);

  if (end - start < 2) {
    start = Math.max(1, end - 2);
  }

  for (let i = start; i <= end; i++) {
    pages.push(i);
  }

  return pages;
};
