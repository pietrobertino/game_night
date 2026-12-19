
import { useLobby } from "./LobbyContext";
import { useMemo, createContext, useContext, useState } from "react";
import getGameFields from "../data/gameSettings";

const GameContext = createContext();

export function GameContextProvider({ children }) {

    const { playerCount } = useLobby();

    //info generiche sul gioco
    const [gameInfo, setGameInfo] = useState({});

    //ottengo i campi di personalizzazione del gioco passando il numero di giocatori in lobby
    const gameFields = useMemo(() => {
        return getGameFields(playerCount);
    }, [playerCount]);

    //personalizzazioni regole di gioco
    const [gameSettings, setGameSettings] = useState({});

    //dati di gioco di ogni giocatore (se sono vuoti vuol dire che non si è in gioco)
    const [gameData, setGameData] = useState({});
    //variabile per gestire i cambi in-game
    const [gameChanges, setGameChanges] = useState('');

    //variabile per salvare se un giocatore è in game oppure no
    const [inGame, setInGame] = useState(false);

    return (
        <GameContext.Provider value={{ gameFields, gameSettings, setGameSettings, gameData, setGameData, gameInfo, setGameInfo, gameChanges, setGameChanges, inGame, setInGame }}>
            {children}
        </GameContext.Provider>
    )
}

export function useGame() {
    return useContext(GameContext);
}


