import { useEffect } from "react";
import { usePopup } from "../contexts/PopupContext";
import { socket } from "../socket";
import { useNavigate } from "react-router-dom";
import { useGame } from "../contexts/GameContext";
import { useAuth } from "../contexts/AuthContext";

export default function GameSocketListener() {

    const navigate = useNavigate();

    const { setPopup } = usePopup();

    const { setGameData, setGameChanges } = useGame();
    const { loading, user } = useAuth();

    //all'avvio del listener controllo se sono in gioco e ne recupero i dati (permanenza dei dati anche ad esempio al refresh)
    useEffect(() => {
        //se non sono in gioco non ho dati da recuperare
        if (loading || user?.global_status !== 'IN_GIOCO') return;
        //altrimenti setto i dati
        setGameData(user.game_data);
    }, [loading]);

    //mentre sono in gioco non posso andare su altre pagine (apparte pagina della lobby)

    //devo fare in modo che non si possa accedere a questa pagina semplicemente digitandone l'url


    //useEffect per gli eventi di gioco
    useEffect(() => {

        const onGameStarted = ({ gameSlug }) => {
            navigate(`/games/${gameSlug}`);
        }

        const onGameFinished = ({ gameSlug }) => {
            setPopup('Il gioco è finito');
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

