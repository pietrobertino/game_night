import { useEffect } from "react";
import { usePopup } from "../contexts/PopupContext";
import { socket } from "../socket";
import { useGame } from "../contexts/GameContext";
import { useNavigate } from "react-router-dom";

export default function GameSocketListener() {

    const navigate = useNavigate();

    const { setPopup } = usePopup();
    const { setGameData, setGameChanges, setInGame } = useGame();


    //useEffect per gli eventi di gioco
    useEffect(() => {

        const onGameStarted = ({ gameSlug }) => {
            setPopup('Nuova partita iniziata');
            setInGame(true);
            navigate(`/games/${gameSlug}`);
        }

        const onGameFinished = ({ gameSlug }) => {
            setPopup('Il gioco è finito');
            setGameData({});
            setInGame(false);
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

