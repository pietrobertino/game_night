import { useEffect } from "react";
import { usePopup } from "../contexts/PopupContext";
import { socket } from "../socket";
import { useLocation, useNavigate } from "react-router-dom";
import { useGame } from "../contexts/GameContext";
import { useAuth } from "../contexts/AuthContext";

export default function GameSocketListener() {

    const navigate = useNavigate();
    const location = useLocation();

    const { setPopup } = usePopup();

    const { gameData, setGameData, setGameChanges, setInGame, inGame } = useGame();
    const { loading, user } = useAuth();

    //all'avvio del listener controllo se sono in gioco e ne recupero i dati (permanenza dei dati anche ad esempio al refresh)
    useEffect(() => {
        //se non sono in gioco non ho dati da recuperare
        if (loading || user?.global_status !== 'IN_GIOCO') return;
        //altrimenti setto i dati e rispedisco l'utente alla gamePage
        setInGame(true);
        setGameData(user.game_data);
        navigate(`/games/${user.game_slug}`);
    }, [loading]);

    //mentre sono in gioco non posso andare su altre pagine (apparte pagina della lobby)
    useEffect(() => {
        if (loading) return;
        const onPermittedRoutes = location.pathname === 'lobby' || location.pathname === `/games/${user.game_slug}`;
        if (inGame && !onPermittedRoutes) {
            navigate(`/games/${user.game_slug}`)
        }
    }, [loading, location.pathname])


    //useEffect per gli eventi di gioco
    useEffect(() => {

        const onGameStarted = ({ gameSlug }) => {
            navigate(`/games/${gameSlug}`);
            setInGame(true);
        }

        const onGameFinished = ({ gameSlug }) => {
            setPopup('Il gioco è finito');
            setInGame(false);
            setGameData({});
            navigate(`/rules/${gameSlug}`);
        }

        const onGetData = ({ data }) => {
            setGameData(data);
        }

        const onGameChanges = ({ change }) => {
            setGameChanges(change);
            setPopup('cambiamento avvenuto')
        }

        socket.on('game_started', onGameStarted);
        socket.on('game_finished', onGameFinished);
        socket.on('game_private_data', onGetData);
        socket.on('game_changes', onGameChanges);

        return () => {
            socket.off('game_started', onGameStarted);
            socket.off('game_finished', onGameFinished);
            socket.off('game_private_data', onGetData);
            socket.off('game_changes', onGameChanges);
        }

    }, [])

    return null
}


// const { user, loading, waiting, setWaiting } = useAuth();
// const { setPopup } = usePopup();
// const { lobbyCode, setLobbyCode, setAdmin } = useLobby();

// const navigate = useNavigate();
// const location = useLocation();

// const currentUserId = user?.id;



// //finché sono in attesa, non posso stare su nessun'altra pagina
// useEffect(() => {
//     const onWaitingPage = location.pathname === '/' || location.pathname.startsWith('/join');
//     if (waiting && !onWaitingPage) {
//         navigate('/', { replace: true });
//     }
// }, [waiting, location.pathname]);

