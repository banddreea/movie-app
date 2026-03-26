import { Box, Grid, Typography } from "@mui/material";
import Navbar from "../components/Navbar";
import Banner from "../components/Banner";
import Header from "../components/Header.jsx";
import MoviePagination from "../components/MoviePagination";
import MovieCard from "../components/MovieCard.jsx";
import MovieDetails from "../components/MovieDetails";

export default function MoviePageLayout({
  movies = [],
  favorites = [],
  toggleFavorite,
  page,
  totalPages,
  onPageChange,
  searchValue,
  handleChange,
  open,
  movieDetails,
  closeDialog,
  openDialog,
  genres = [],
  showEmptyMessage = "No movies found ...",
}) {
  return (
    <div>
      <Navbar searchValue={searchValue} handleChange={handleChange} />
      <Banner />
      <Header />
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          flexGrow: 1,
          padding: 1,
          mx: { sm: 5, md: 8 },
        }}
      >
        <Box sx={{ pt: { xs: 2, sm: 5 } }}>
          {movies.length === 0 ? (
            <Typography variant="h6" align="center">
              {showEmptyMessage}
            </Typography>
          ) : (
            <Grid container spacing={3} justifyContent="center">
              {movies.map((movie) => (
                <MovieCard
                  key={movie.id}
                  movie={movie}
                  toggleFavorite={toggleFavorite}
                  isFavorite={favorites.some((fav) => fav.id === movie.id)}
                  onClick={() => openDialog(movie)}
                />
              ))}
            </Grid>
          )}

          <MoviePagination
            currentPage={page}
            totalPages={totalPages}
            onPageChange={onPageChange}
          />
        </Box>
      </Box>

      {movieDetails && (
        <MovieDetails
          open={open}
          onClose={closeDialog}
          movie={movieDetails}
          genres={genres}
        />
      )}
    </div>
  );
}
