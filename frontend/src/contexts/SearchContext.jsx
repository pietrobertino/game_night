import { createContext, useContext, useRef, useState } from "react";
import { useSearchParams } from "react-router-dom";

const SearchContext = createContext();

export function SearchContextProvider({ children }) {

    const [searchParams, setSearchParams] = useSearchParams();

    const showFavs = searchParams.get('favourites') === 'true';
    const debouncedSearch = searchParams.get('search') || '';
    const [showSearch, setShowSearch] = useState(false);
    const [search, setSearch] = useState('');
    const inputRef = useRef(null);

    return (
        <SearchContext.Provider value={{ showSearch, setShowSearch, showFavs, debouncedSearch, setSearchParams, search, setSearch, inputRef }}>
            {children}
        </SearchContext.Provider>
    )
}

export function useSearch() {
    return useContext(SearchContext);
}