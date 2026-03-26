import { useState, useEffect } from 'react';

export const useFavorites = () => {
  const [favorites, setFavorites] = useState([]);

  useEffect(() => {
      const storedFavorites = localStorage.getItem('favorites')
      if (storedFavorites) {
          setFavorites(JSON.parse(storedFavorites))
      } 
  }, [])

  const toggleFavorites = (movie) => {
      setFavorites((prevFavorites) => {
          const isFavorite = prevFavorites.some((fav) => fav.id === movie.id)
    
          const updatedFavorites = isFavorite
            ? prevFavorites.filter((fav) => fav.id !== movie.id)
            : [...prevFavorites, movie];
    
          if (JSON.stringify(updatedFavorites) !== JSON.stringify(prevFavorites)) {
            localStorage.setItem('favorites', JSON.stringify(updatedFavorites))
          }
    
          return updatedFavorites;
        });
      };
            
  return { favorites, toggleFavorites };
}