import { useState, useEffect } from "react";
import axios from "axios";
import { UPC_URL, API_KEY } from "../utils/api.js";
import { useFavorites } from "../hooks/useFavorites.js";
import { useDialog } from "../hooks/useDialog.js";
import { usePage } from "../hooks/usePage.js";
import { useSearch } from "../hooks/useSearch.js";
import { genres } from "../utils/genres.js";
import MoviePageLayout from "../layout/MoviePageLayout.jsx";

export default function UpcomingMovies() {
  const { favorites, toggleFavorites } = useFavorites();
  const { open, movieDetails, openDialog, closeDialog } = useDialog();
  const { page, totalPages, changePage, setFetchedPages } = usePage();
  const { searchValue, searchMovies, handleChange } = useSearch();
  const [upcoming, setUpcoming] = useState([]);

  useEffect(() => {
    const fetchMovies = async () => {
      const currentPage = page || 1;

      if (searchMovies.length > 0) {
        const filtered = searchMovies.filter(
          (m) =>
            (m.release_date || m.first_air_date) &&
            m.vote_average &&
            m.poster_path,
        );
        setFetchedPages(Math.ceil(filtered.length / 14));
        setUpcoming(filtered.slice((currentPage - 1) * 14, currentPage * 14));
      } else {
        const response = await axios.get(UPC_URL, {
          params: { api_key: API_KEY, page: currentPage },
        });
        const filtered = response.data.results.filter(
          (m) =>
            (m.release_date || m.first_air_date) &&
            m.vote_average &&
            m.poster_path,
        );
        setUpcoming(filtered.slice(0, 14));
        setFetchedPages(response.data.total_pages);
      }
    };

    fetchMovies();
  }, [page, searchMovies, setFetchedPages]);

  const handlePageChange = (event, value) => changePage(value);

  return (
    <MoviePageLayout
      movies={upcoming}
      favorites={favorites}
      toggleFavorite={toggleFavorites}
      page={page}
      totalPages={totalPages}
      onPageChange={handlePageChange}
      searchValue={searchValue}
      handleChange={handleChange}
      open={open}
      movieDetails={movieDetails}
      closeDialog={closeDialog}
      openDialog={openDialog}
      genres={genres}
    />
  );
}
