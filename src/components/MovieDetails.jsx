import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Box,
  Typography,
  Stack,
  Grid,
  IconButton,
  Rating,
} from "@mui/material";
import Star from "@mui/icons-material/Star";
import CloseIcon from "@mui/icons-material/Close";
import { useEffect, useState } from "react";

export default function MovieDetails({ open, onClose, movie, genres }) {
  const [rating, setRating] = useState(0);

  useEffect(() => {
    const savedRating = localStorage.getItem(`rating-${movie.id}`);
    if (savedRating) setRating(Number(savedRating));
  }, [movie.id]);

  const handleChange = (event, newRating) => {
    setRating(newRating);
    localStorage.setItem(`rating-${movie.id}`, newRating);
  };

  const movieGenres = movie.genre_ids
    ? movie.genre_ids
        .map((id) => genres.find((genre) => genre.id === id)?.name)
        .filter(Boolean)
    : [];

  return (
    <Dialog open={open} onClose={onClose} maxWidth="md">
      <DialogTitle align="center">
        {movie.title ? movie.title : movie.name}
      </DialogTitle>

      <DialogContent>
        <Grid
          container
          spacing={2}
          direction={{ xs: "column", sm: "row" }}
          justifyContent={{ xs: "center", sm: "flex-start" }}
          alignItems={{ xs: "center", sm: "flex-start" }}
        >
          <Grid item xs={12} sm={6} sx={{ pt: 1 }}>
            <Box
              sx={{
                display: "flex",
                width: "200px",
                borderRadius: 2,
                overflow: "hidden",
                boxShadow: "5px 5px 15px rgba(16, 45, 92, 0.55)",
              }}
            >
              <img
                src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
                alt={movie.title}
                style={{ width: "100%", height: "auto", objectFit: "contain" }}
              />
            </Box>
            <Stack
              direction="row"
              justifyContent="space-around"
              marginTop="15px"
            >
              <Typography variant="body2" color="inherit">
                {movie.release_date
                  ? movie.release_date.slice(0, 4)
                  : movie.first_air_date.slice(0, 4)}
              </Typography>
              <Stack direction="row" alignItems="center" spacing={0.5}>
                <Star sx={{ color: "#ffd600", fontSize: 18 }} />
                <Typography variant="body2" color="inherit">
                  {movie.vote_average.toFixed(1)}
                </Typography>
              </Stack>
            </Stack>
          </Grid>

          <Box sx={{ flex: 1 }} p={1} mt={1}>
            <Typography
              variant="body1"
              color="textSecondary"
              sx={{
                fontStyle: "italic",
                textAlign: { xs: "center", sm: "left" },
              }}
              mb={4}
            >
              {movieGenres.join(", ")}
            </Typography>
            <Typography variant="body1" sx={{ textIndent: "30px" }}>
              {movie.overview}
            </Typography>
            <Stack direction="row" spacing={0.5} marginTop="10%">
              <Typography variant="body1" sx={{ textIndent: "30px" }}>
                Rate this
              </Typography>
              <Rating value={rating} onChange={handleChange} />
            </Stack>
          </Box>
        </Grid>
      </DialogContent>

      <DialogActions>
        <IconButton
          onClick={onClose}
          sx={{ position: "absolute", right: 8, top: 8 }}
        >
          <CloseIcon />
        </IconButton>
      </DialogActions>
    </Dialog>
  );
}
