
import { useLobby } from "./LobbyContext";
import { useMemo, createContext, useContext, useState, useEffect } from "react";
import getGameFields from "../data/gameSettings";
import { useAuth } from "./AuthContext";
import { useNavigate } from "react-router-dom";
import api from "../api";

const GameContext = createContext();

export function GameContextProvider({ children }) {

    const { user, loading } = useAuth();
    const navigate = useNavigate();

    const { playerCount } = useLobby();

    //info generiche sul gioco
    const [gameInfo, setGameInfo] = useState({});

    //ottengo i campi di personalizzazione del gioco passando il numero di giocatori in lobby
    const gameFields = useMemo(() => {
        return getGameFields(playerCount);
    }, [playerCount]);

    //personalizzazioni regole di gioco
    const [gameSettings, setGameSettings] = useState({});

    //dati di gioco di ogni giocatore 
    const [gameData, setGameData] = useState({});
    //variabile per gestire i cambi in-game
    const [gameChanges, setGameChanges] = useState('');

    //variabile per salvare se un giocatore è in game oppure no
    const [inGame, setInGame] = useState(false);




    //al montaggio del context controllo se sono in gioco e ne recupero i dati (permanenza dei dati anche ad esempio al refresh)
    useEffect(() => {
        //aspetto che arrivino i dati
        if (loading) return;
        //se sono in gioco 
        if (user?.global_status === 'IN_GIOCO') {
            //effettuo la chiamata per ottenere tutte le info del gioco (permanenza delle info del gioco)
            api.get(`/games/${user.game_slug}`)
                .then(res => {
                    setGameInfo(res.data);
                })
                .catch(err => console.error(err));
            //metto i dati di gioco su gameData, salvo che sono in gioco 
            setGameData(user.game_data);
            setInGame(true);
            //navigo alla pagina di gioco 
            navigate(`/games/${user.game_slug}`);
        }
    }, [loading]);

    return (
        <GameContext.Provider value={{ gameFields, gameSettings, setGameSettings, gameData, setGameData, gameInfo, setGameInfo, gameChanges, setGameChanges, inGame, setInGame }}>
            {children}
        </GameContext.Provider>
    )
}

export function useGame() {
    return useContext(GameContext);
}


