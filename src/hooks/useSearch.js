import { useState, useEffect } from 'react';
import axios from 'axios';
import { API_KEY, SEARCH_URL } from '../utils/api';

export const useSearch = () => {
    const [searchValue, setSearchValue] = useState('');
    const [searchMovies, setSearchMovies] = useState([]);

    useEffect(() => {
        if (searchValue.trim() === '') {
            setSearchMovies([]);
            return;
        }
    
    const getRequest = async () => {
        const response = await axios.get(SEARCH_URL, {
            params : {
                api_key: `${API_KEY}`,
                query: searchValue}
            })
            setSearchMovies(response.data.results);
        }
        getRequest();
    }, [searchValue])

    const handleChange = (value) => {
        setSearchValue(value);
    }

    return {searchValue, searchMovies, handleChange};
}