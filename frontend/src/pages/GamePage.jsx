import { useNavigate, useParams } from "react-router-dom"
import { useEffect, useState } from "react"
import RulesPopup from "../components/RulesPopup"
import ImpostorScreen from "../games/Impostor/ImpostorScreen";
import { useLobby } from "../contexts/LobbyContext";
import PlayAgainBtn from "../components/PlayAgainBtn";
import StopGameBtn from "../components/StopGameBtn";
import { useGame } from "../contexts/GameContext";
import { Book } from "react-bootstrap-icons";
import { useAuth } from "../contexts/AuthContext";
import Loader from "../components/Loader";

export default function GamePage() {


    const { gameSlug } = useParams();

    const { admin } = useLobby();
    const { gameInfo, inGame, gameData } = useGame();
    const { loading } = useAuth();

    const navigate = useNavigate();
    const [showRules, setShowRules] = useState(false);

    useEffect(() => {
        //finché non vengono caricati i dati non faccio nulla
        if (loading) return;
        //se non sei in gioco non puoi stare nella pagina di gioco
        if (!inGame) navigate('/home');
    }, [loading, gameSlug])

    if (!gameData) return <Loader />

    return (
        <div className="game-page">
            <section className="game-page__top">
                <h1 className="pregame-page__name">{gameInfo.title}</h1>

                <button type="button" className="btn-pill btn-pill--orange game-page__rules-btn" onClick={() => setShowRules(true)} aria-label="Regole">
                    <Book />
                </button>
            </section>

            {
                gameSlug === 'impostore' &&
                <ImpostorScreen />
            }




            {showRules && <RulesPopup rules={gameInfo.description} onClose={() => setShowRules(false)} />}

            {
                admin &&
                <div className="game-page__actions">
                    <PlayAgainBtn />
                    <StopGameBtn />
                </div>
            }
        </div>
    )
}


