import { useState, useEffect } from "react";
import axios from "axios";
import { useFavorites } from "../hooks/useFavorites.js";
import { useDialog } from "../hooks/useDialog.js";
import { usePage } from "../hooks/usePage.js";
import { useSearch } from "../hooks/useSearch.js";
import { genres } from "../utils/genres.js";
import { TS_URL, API_KEY } from "../utils/api.js";
import MoviePageLayout from "../layout/MoviePageLayout.jsx";

export default function TVShows() {
  const { favorites, toggleFavorites } = useFavorites();
  const { open, movieDetails, openDialog, closeDialog } = useDialog();
  const { page, totalPages, changePage, setFetchedPages } = usePage();
  const { searchValue, searchMovies, handleChange } = useSearch();
  const [tvShows, setTvShows] = useState([]);

  useEffect(() => {
    const fetchTvShows = async () => {
      const currentPage = page || 1;

      if (searchMovies.length > 0) {
        const filtered = searchMovies.filter(
          (m) =>
            (m.release_date || m.first_air_date) &&
            m.vote_average &&
            m.poster_path,
        );
        setFetchedPages(Math.ceil(filtered.length / 14));
        setTvShows(filtered.slice((currentPage - 1) * 14, currentPage * 14));
      } else {
        try {
          const response = await axios.get(TS_URL, {
            params: { api_key: API_KEY, page: currentPage },
          });

          const filtered = response.data.results.filter(
            (m) =>
              (m.release_date || m.first_air_date) &&
              m.vote_average &&
              m.poster_path,
          );
          setTvShows(filtered.slice(0, 14));
          setFetchedPages(response.data.total_pages);
        } catch (error) {
          console.error("Failed to fetch TV shows:", error);
          setTvShows([]);
          setFetchedPages(1);
        }
      }
    };

    fetchTvShows();
  }, [page, searchMovies, setFetchedPages]);

  const handlePageChange = (event, value) => changePage(value);

  return (
    <MoviePageLayout
      movies={tvShows}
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
      showEmptyMessage="No TV Shows found ..."
    />
  );
}
