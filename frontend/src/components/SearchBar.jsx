import { useState, useEffect, useCallback } from "react";
import { XLg } from "react-bootstrap-icons";
import { useSearch } from "../contexts/SearchContext";

export default function SearchBar() {
    const { showSearch, setShowSearch, setSearchParams, search, setSearch, inputRef } = useSearch();

    // 1. Stato locale per l'input: evita conflitti e permette una digitazione fluida
    const [inputValue, setInputValue] = useState(search);

    // Sincronizza l'input locale se lo stato globale viene resettato dall'esterno (es. pulsante chiudi)
    useEffect(() => {
        setInputValue(search);
    }, [search]);

    // 2. Debounce basato SOLO sull'input locale
    useEffect(() => {
        const timer = setTimeout(() => {
            // Aggiorniamo sia il context globale che l'URL
            setSearch(inputValue);
            handleSearchChange(inputValue);
        }, 400);

        return () => clearTimeout(timer); // Pulisce il timeout se l'utente continua a digitare
    }, [inputValue]);

    // Funzione per aggiornare l'URL
    const handleSearchChange = useCallback((newSearchTerm) => {
        setSearchParams(prev => {
            const next = new URLSearchParams(prev);
            if (newSearchTerm.trim()) {
                next.set("search", newSearchTerm);
            } else {
                next.delete("search");
            }
            return next;
        }, { replace: true }); // Usiamo { replace: true } per evitare di intasare la cronologia del browser con ogni lettera
    }, [setSearchParams]);


    function handleClose() {
        setShowSearch(false);
        setSearch("");
        setInputValue("");
        handleSearchChange("");
    }

    return (

        <div className="search-bar"
            style={
                showSearch
                    ? {
                        // APERTA: occupa il suo spazio normale nel layout
                        position: 'relative',
                        opacity: 1,
                        transition: 'opacity 0.2s ease',
                    }
                    : {
                        // CHIUSA: fuori dal flusso, zero ingombro nella UI, ma focalizzabile
                        position: 'absolute',
                        top: '-9999px',
                        left: '-9999px',
                        opacity: 0,
                        pointerEvents: 'none',
                    }
            }>
            <input
                ref={inputRef}
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)} // Aggiorna solo lo stato locale fluidamente
                placeholder="Impostore..."
                className="search-bar__input"
                aria-label="Cerca modalità"
            />
            <button
                type="button"
                className="search-bar__close"
                onClick={handleClose}
                aria-label="Chiudi ricerca"
            >
                <XLg />
            </button>
        </div>


    );
}


