import "./App.css";
import { useSearch } from "./hooks/useSearch";
import PopularMovies from "./pages/PopularMovies";

function App() {
  const { searchMovies } = useSearch();

  return <PopularMovies searchMovies={searchMovies} />;
}

export default App;
