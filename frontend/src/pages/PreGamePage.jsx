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

    const { admin, lobbyCode, playerCount } = useLobby();
    const { gameFields, gameSettings, setGameSettings, gameInfo, setGameInfo } = useGame();

    const { gameSlug } = useParams();

    //variabile per gestire il loading dei dati
    const [infoLoading, setInfoLoading] = useState(true);

    //variabile per sapere se l'utente può avviare una partita
    const permitted = (admin && lobbyCode && playerCount >= gameInfo?.min_players);

    //variabili per la personalizzazione del gioco
    const [showSettings, setShowSettings] = useState(false);



    useEffect(() => {

        //valori di personalizzazioni del gioco di default 
        setGameSettings(gameFields[gameSlug]);

        //chiamata per ottenere le informazioni del gioco
        api.get(`/games/${gameSlug}`)
            .then(res => {
                setGameInfo(res.data);
                setInfoLoading(false);
            })
            .catch(err => console.error(err));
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



    if (infoLoading) {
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

            {
                gameInfo.game_status === 'ready' &&
                <section>
                    <div className="pregame-page__rules-head">
                        <h2 className="pregame-page__title">Regole</h2>
                        {
                            admin &&
                            <button
                                type="button"
                                className="pregame-page__edit"
                                onClick={() => setShowSettings(true)}
                                aria-label="Modifica impostazioni"
                            >
                                <Pencil />
                            </button>
                        }
                    </div>

                    <p className="pregame-page__rules">{gameInfo.description}</p>

                </section>
            }
            {
                gameInfo.game_status === 'coming_soon' &&
                <div className="coming-soon-title">
                    <h1 >COMING SOON...</h1>
                </div>
            }


            {
                //se il gioco è pronto mostro il pulsante gioca
                gameInfo.game_status === 'ready' &&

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
                                :
                                !admin ?
                                    "Solo l'host può avviare una partita"
                                    :
                                    "Numero insufficiente di giocatori"
                            }
                        </div>
                    )}
                </div>
            }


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