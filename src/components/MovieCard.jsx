import { Link } from "react-router-dom";
import {
  Card,
  CardActionArea,
  CardContent,
  Typography,
  Stack,
  Checkbox,
  CardMedia,
} from "@mui/material";
import FavoriteBorder from "@mui/icons-material/FavoriteBorder";
import Favorite from "@mui/icons-material/Favorite";
import Star from "@mui/icons-material/Star";

export default function MovieCard({
  movie,
  isFavorite,
  toggleFavorite,
  onClick,
}) {
  return (
    <Card
      elevation={10}
      sx={{
        borderRadius: 2,
        maxWidth: "clamp(133px, 20vw, 220px)",
        overflow: "hidden",
        position: "relative",
        transition: "transform 0.3s ease-in-out",
        "&:hover": {
          transform: "translateY(-8px)",
        },
      }}
    >
      <Link to={{ pathname: "/my_favourites" }}>
        <Checkbox
          onClick={(e) => {
            e.stopPropagation();
            toggleFavorite(movie);
          }}
          checked={isFavorite}
          icon={<FavoriteBorder />}
          checkedIcon={<Favorite sx={{ color: "red" }} />}
          sx={{
            position: "absolute",
            top: 10,
            right: 10,
            zIndex: 1,
          }}
        />
      </Link>
      <CardActionArea onClick={onClick}>
        <CardMedia
          component="img"
          image={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
          alt={movie.title || movie.name}
          sx={{
            width: "100%",
            height: { xs: 200, md: 250, lg: 330 },
            objectFit: "cover",
          }}
        />

        <CardContent sx={{ padding: 1 }}>
          <Typography
            variant="subtitle1"
            align="center"
            noWrap
            sx={{
              display: { xs: "none", sm: "none", md: "block" },
            }}
          >
            {movie.title || movie.name}
          </Typography>
          <Stack
            direction="row"
            justifyContent="space-between"
            alignItems="center"
            mt={0.5}
          >
            <Typography variant="body2" color="inherit">
              {movie.release_date
                ? movie.release_date.slice(0, 4)
                : movie.first_air_date.slice(0, 4)}
            </Typography>
            <Stack direction="row" alignItems="center" spacing={0.3}>
              <Star sx={{ color: "#ffd600", fontSize: 16 }} />
              <Typography variant="body2" color="inherit">
                {movie.vote_average.toFixed(1)}
              </Typography>
            </Stack>
          </Stack>
        </CardContent>
      </CardActionArea>
    </Card>
  );
}
