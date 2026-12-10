
import { useLobby } from "./LobbyContext";
import { useMemo, createContext, useContext, useState } from "react";
import getGameFields from "../data/gameSettings";

const GameContext = createContext();

export function GameContextProvider({ children }) {

    const { playerCount } = useLobby();

    //ottengo i campi di personalizzazione del gioco passando il numero di giocatori in lobby
    const gameFields = useMemo(() => {
        return getGameFields(playerCount);
    }, [playerCount]);

    //personalizzazioni regole di gioco
    const [gameSettings, setGameSettings] = useState({});
    //dati di gioco
    const [gameData, setGameData] = useState({});
    //info sul gioco
    const [gameInfo, setGameInfo] = useState({});
    const [gameChanges, setGameChanges] = useState('');

    return (
        <GameContext.Provider value={{ gameFields, gameSettings, setGameSettings, gameData, setGameData, gameInfo, setGameInfo, gameChanges, setGameChanges }}>
            {children}
        </GameContext.Provider>
    )
}

export function useGame() {
    return useContext(GameContext);
}


