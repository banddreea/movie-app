import { useEffect } from "react";
import { useFavorites } from "../hooks/useFavorites.js";
import { useDialog } from "../hooks/useDialog.js";
import { usePage } from "../hooks/usePage.js";
import { useSearch } from "../hooks/useSearch.js";
import { genres } from "../utils/genres.js";
import MoviePageLayout from "../layout/MoviePageLayout.jsx";

export default function MyFavourites() {
  const { favorites, toggleFavorites } = useFavorites();
  const { open, movieDetails, openDialog, closeDialog } = useDialog();
  const { searchValue, searchMovies, handleChange } = useSearch();

  const displayMovies = searchValue.trim() === "" ? favorites : searchMovies;
  const filteredMovies = displayMovies.filter(
    (m) =>
      (m.release_date || m.first_air_date) && m.vote_average && m.poster_path,
  );

  const totalPages = Math.ceil(filteredMovies.length / 14);
  const { page, changePage, setFetchedPages } = usePage(1, totalPages);

  useEffect(() => {
    setFetchedPages(totalPages);
  }, [totalPages, setFetchedPages]);

  const currentFavorites = filteredMovies.slice((page - 1) * 14, page * 14);

  const handlePageChange = (event, value) => changePage(value);

  return (
    <MoviePageLayout
      movies={currentFavorites}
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
      showEmptyMessage="No favorite movies yet ..."
    />
  );
}
