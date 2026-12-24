import { useEffect, useState } from "react";
import { usePopup } from "../contexts/PopupContext";
import { socket } from "../socket";
import { useLocation, useNavigate } from "react-router-dom";
import { useGame } from "../contexts/GameContext";
import { useAuth } from "../contexts/AuthContext";

export default function GameSocketListener() {

    const navigate = useNavigate();
    const location = useLocation();

    const { setPopup } = usePopup();

    const { setGameData, setGameChanges } = useGame();
    const { loading, user } = useAuth();


    //all'avvio del listener controllo se sono in gioco e ne recupero i dati (permanenza dei dati anche ad esempio al refresh)
    useEffect(() => {
        //se non sono in gioco non ho dati da recuperare
        if (loading || user?.global_status !== 'IN_GIOCO') return;
        //altrimenti setto i dati e rispedisco l'utente alla gamePage
        setGameData(user.game_data);
        navigate(`/games/${user.game_slug}`);
    }, [loading]);

    // //vincolo le rotte del sito
    // useEffect(() => {
    //     //aspetto che il caricamento dei dati dell'utente finisca
    //     if (loading) return;
    //     //Se sono in gioco posso vedere solo la pagina della lobby o quella di gioco, altrimenti vengo reindirizzato alla pagina di gioco
    //     if (isInGame) {
    //         const onPermittedRoutes = location.pathname === '/lobby' || location.pathname === `/games/${gameInfo.game_slug}`;
    //         if (!onPermittedRoutes) {
    //             navigate(`/games/${gameInfo.game_slug}`);
    //             setPopup('Stai giocando, resta sulla pagina di gioco');
    //         }
    //     }
    //     //Se invece non sono in gioco non posso accedere alla gamePage
    //     else {
    //         const notPermittedRoute = location.pathname.startsWith('/games/');
    //         if (notPermittedRoute) {
    //             navigate(`/home`);
    //             setPopup('Avvia un gioco se vuoi accedere alla pagina di gioco');
    //         }
    //     }
    // }, [loading, location.pathname])


    //useEffect per gli eventi di gioco
    useEffect(() => {

        const onGameStarted = ({ gameSlug }) => {
            navigate(`/games/${gameSlug}`);
        }

        const onGameFinished = ({ gameSlug }) => {
            setPopup('Il gioco è finito');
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

