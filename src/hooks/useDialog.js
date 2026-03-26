import { useState } from 'react';

export const useDialog = () => {
    const [open, setOpen] = useState(false);
    const [movieDetails, setMovieDetails] = useState(null);

    const openDialog = (movie) => {
        setMovieDetails(movie);
        setOpen(true);
    }

    const closeDialog = () => {
        setMovieDetails(null);
        setOpen(false);
    }

    return {open, movieDetails, openDialog, closeDialog};
}