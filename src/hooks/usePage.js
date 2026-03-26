import { useState } from "react";

export const usePage = (initialPage = 1, initialTotalPages = 0) => {
  const [page, setPage] = useState(initialPage);
  const [totalPages, setTotalPages] = useState(initialTotalPages);

  const changePage = (newPage) => {
    setPage(newPage);
  };

  const setFetchedPages = (newTotalPages) => {
    setTotalPages(Math.min(newTotalPages, 20));
  };

  return { page, totalPages, changePage, setFetchedPages };
};
