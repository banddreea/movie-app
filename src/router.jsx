import { createBrowserRouter } from "react-router-dom";
import App from "./App";
import MyFavorites from "./pages/MyFavorites";
import Genres from "./pages/Genres";
import TopRatedMovies from "./pages/TopRatedMovies";
import UpcomingMovies from "./pages/UpcomingMovies";
import TVShows from "./pages/TVShows";

export const router = createBrowserRouter([
  { path: "/", element: <App /> },
  { path: "/my_favorites", element: <MyFavorites /> },
  { path: "/genre/:genre", element: <Genres /> },
  { path: "/top_rated", element: <TopRatedMovies /> },
  { path: "tv_shows", element: <TVShows /> },
  { path: "/upcoming", element: <UpcomingMovies /> },
]);
