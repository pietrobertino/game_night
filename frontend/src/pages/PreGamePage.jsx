import { useParams } from "react-router-dom"
import api from "../api";
import { useEffect, useState } from "react";
import { useLobby } from "../contexts/LobbyContext";
import Loader from "../components/Loader";
import SettingsPopup from "../components/SettingsPopup"
import { People, Pencil } from "react-bootstrap-icons";
import { useGame } from "../contexts/GameContext";
import LobbyBanner from '../components/LobbyBanner';


export default function PreGamePage() {

    const { admin, lobbyCode } = useLobby();
    const { gameFields, gameSettings, setGameSettings, gameInfo, setGameInfo } = useGame();

    const { gameSlug } = useParams();

    //variabile per sapere se l'utente può avviare una partita
    const permitted = (admin && lobbyCode);

    //variabili per la personalizzazione del gioco
    const [showSettings, setShowSettings] = useState(false);



    useEffect(() => {

        //valori di personalizzazioni del gioco di default 
        setGameSettings(gameFields[gameSlug]);

        //chiamata per ottenere le informazioni del gioco
        api.get(`/games/${gameSlug}`)
            .then(res => {
                const data = Array.isArray(res.data) ? res.data[0] : res.data;
                setGameInfo(data ?? null);
            })
            .catch(err => console.error(err));

        return () => {
            //pulisco il game info se esco dalla pagina o cambio gioco
            setGameInfo({});
        }
    }, [gameSlug]);



    // funzione per salvare le personalizzazioni
    function saveSettings(settings) {
        setGameSettings(settings);
        setShowSettings(false);
    }

    //funzione per iniziare il gioco
    function startGame() {
        api.post(`/games/${lobbyCode}/start/${gameSlug}`, gameSettings)
    }



    if (!gameInfo) {
        return (
            <div className="pregame-page">
                <Loader />
            </div>
        );
    }

    return (
        <div className="pregame-page">
            <LobbyBanner />
            <section className="pregame-page__top">
                <h1 className="pregame-page__name">{gameInfo.title}</h1>
                <p className="pregame-page__players">
                    <span>Min {gameInfo.min_players}</span>
                    <People />
                </p>
            </section>

            <section>
                <div className="pregame-page__rules-head">
                    <h2 className="pregame-page__title">Regole</h2>
                    <button
                        type="button"
                        className="pregame-page__edit"
                        onClick={() => setShowSettings(true)}
                        aria-label="Modifica impostazioni"
                    >
                        <Pencil />
                    </button>
                </div>

                <p className="pregame-page__rules">{gameInfo.description}</p>

            </section>


            <div className="pregame-page__cta-bar">
                <button
                    type="button"
                    className="btn-pill btn-pill--orange pregame-page__play"
                    disabled={!permitted}
                    onClick={startGame}
                >
                    Gioca
                </button>

                {!permitted && (
                    <div className="pregame-page__play__message">
                        {!lobbyCode
                            ? "Entra in una lobby per giocare"
                            : "Solo l'host può avviare una partita"}
                    </div>
                )}
            </div>


            {showSettings && (
                <SettingsPopup
                    fields={gameSettings}
                    onClose={() => setShowSettings(false)}
                    onSave={saveSettings}
                />
            )}
        </div>
    );
}