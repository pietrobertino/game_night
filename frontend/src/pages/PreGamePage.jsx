import { Link, useParams } from "react-router-dom"
import api from "../api";
import { useEffect, useState, useRef } from "react";
import { useLobby } from "../contexts/LobbyContext";
import Loader from "../components/Loader";
import SettingsPopup from "../components/SettingsPopup"
import gameSettings from "../data/gameSettings"
import { People, Pencil } from "react-bootstrap-icons";

export default function PreGamePage() {

    const { admin, lobbyCode } = useLobby();

    const { gameSlug } = useParams();
    const [gameData, setGameData] = useState({});

    //variabili per sapere quando l'utente è arrivato a fondo del testo
    const [hasReachedBottom, setHasReachedBottom] = useState(false);
    const bottomSentinelRef = useRef(null);

    const permitted = (admin && lobbyCode);

    const [showSettings, setShowSettings] = useState(false)
    const settingsFields = gameSettings[gameSlug]     // undefined se il gioco non ha impostazioni

    useEffect(() => {
        setHasReachedBottom(false); // reset se cambi gioco
        api.get(`/games/${gameSlug}`)
            .then(res => {
                const data = Array.isArray(res.data) ? res.data[0] : res.data;
                setGameData(data ?? null);
            })
            .catch(err => console.error(err));
    }, [gameSlug]);

    // Attacca l'observer DOPO che gameData è stato caricato e il DOM è renderizzato
    useEffect(() => {
        if (!gameData) return;
        const target = bottomSentinelRef.current;
        if (!target) return;

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setHasReachedBottom(true);
                    observer.disconnect(); // una volta raggiunto il fondo non serve più osservare
                }
            },
            { threshold: 0.1 }
        );

        observer.observe(target);
        return () => observer.disconnect();
    }, [gameData]);

    const showPlayBtn = (permitted || hasReachedBottom);
    const showMessage = (!permitted && hasReachedBottom);

    //al click del pulsante (verificando che chi lo preme abbia i permessi) dovrei avvaire il gioco, spostare tutti i membri della lobby alla GamePage e mostrare le schermate corrette

    // impostazioni scelte nel popup, es. { impostors: 1, impostorHint: false }
    function saveSettings(settings) {
        setShowSettings(false)
    }

    if (!gameData) {
        return (
            <div className="pregame-page">
                <Loader />
            </div>
        );
    }

    return (
        <div className="pregame-page">
            <section className="pregame-page__top">
                <h1 className="pregame-page__name">{gameData.title}</h1>
                <p className="pregame-page__players">
                    <span>Min {gameData.min_players}</span>
                    <People />
                </p>
            </section>

            <section>
                <div className="pregame-page__rules-head">
                    <h2 className="pregame-page__title">Regole</h2>
                    {settingsFields && (
                        <button
                            type="button"
                            className="pregame-page__edit"
                            onClick={() => setShowSettings(true)}
                            aria-label="Modifica impostazioni"
                        >
                            <Pencil />
                        </button>
                    )}
                </div>

                <p className="pregame-page__rules">{gameData.description}</p>
                <div
                    ref={bottomSentinelRef}
                    className="pregame-page__sentinel"
                    style={{ height: "1px" }}
                />
            </section>

            {showPlayBtn && (
                <div className="pregame-page__cta-bar">
                    <button
                        type="button"
                        className="btn-pill btn-pill--orange pregame-page__play"
                        disabled={!permitted}
                    >
                        <Link to={`/games/${gameSlug}`}>Gioca</Link>
                    </button>

                    {showMessage && (
                        <div className="pregame-page__play__message">
                            {!lobbyCode
                                ? "Entra in una lobby per giocare"
                                : "Solo l'host può avviare una partita"}
                        </div>
                    )}
                </div>
            )}

            {showSettings && (
                <SettingsPopup
                    fields={settingsFields}
                    onClose={() => setShowSettings(false)}
                    onSave={saveSettings}
                />
            )}
        </div>
    );
}