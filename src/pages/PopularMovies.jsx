import { useState, useEffect } from "react";
import { useFavorites } from "../hooks/useFavorites.js";
import { useDialog } from "../hooks/useDialog.js";
import { usePage } from "../hooks/usePage.js";
import { useSearch } from "../hooks/useSearch.js";
import { genres } from "../utils/genres.js";
import { API_KEY, POPULAR_URL } from "../utils/api.js";
import axios from "axios";
import MoviePageLayout from "../layout/MoviePageLayout.jsx";

export default function PopularMovies() {
  const { favorites, toggleFavorites } = useFavorites();
  const { open, movieDetails, openDialog, closeDialog } = useDialog();
  const { page, totalPages, changePage, setFetchedPages } = usePage();
  const { searchValue, searchMovies, handleChange } = useSearch();
  const [movies, setMovies] = useState([]);

  useEffect(() => {
    const fetchMovies = async () => {
      const currentPage = page || 1;

      if (searchMovies.length > 0) {
        const filteredSearch = searchMovies.filter(
          (movie) =>
            (movie.release_date || movie.first_air_date) &&
            movie.vote_average &&
            movie.poster_path,
        );

        setFetchedPages(Math.ceil(filteredSearch.length / 14));
        setMovies(
          filteredSearch.slice((currentPage - 1) * 14, currentPage * 14),
        );
      } else {
        try {
          const response = await axios.get(POPULAR_URL, {
            params: { api_key: API_KEY, page: currentPage },
          });

          const filtered = (response.data.results || []).filter(
            (movie) =>
              (movie.release_date || movie.first_air_date) &&
              movie.vote_average &&
              movie.poster_path,
          );

          setMovies(filtered.slice(0, 14));
          setFetchedPages(response.data.total_pages || 1);
        } catch (error) {
          console.error("Failed to fetch movies:", error);
          setMovies([]);
          setFetchedPages(1);
        }
      }
    };

    fetchMovies();
  }, [page, searchMovies, setFetchedPages]);

  const handlePageChange = (event, value) => changePage(value);

  return (
    <MoviePageLayout
      movies={movies}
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
