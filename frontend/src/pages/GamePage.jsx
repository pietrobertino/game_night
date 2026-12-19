import { useNavigate, useParams } from "react-router-dom"
import { useEffect, useState } from "react"
import RulesPopup from "../components/RulesPopup"
import ImpostorScreen from "../games/Impostor/ImpostorScreen";
import { useLobby } from "../contexts/LobbyContext";
import PlayAgainBtn from "../components/PlayAgainBtn";
import StopGameBtn from "../components/StopGameBtn";
import { useGame } from "../contexts/GameContext";
import { Book } from "react-bootstrap-icons";
import { usePopup } from "../contexts/PopupContext";

export default function GamePage() {

    const navigate = useNavigate();

    const { gameSlug } = useParams();

    const { admin } = useLobby();
    const { gameInfo, inGame } = useGame();
    const { setPopup } = usePopup();

    const [showRules, setShowRules] = useState(false);

    //verifico che l'utente sia arrivato a questa pagina passando prima da PreGamePage (e non semplicemente digitando l'url), controllando se l'utente è in gioco
    useEffect(() => {
        if (!inGame) {
            navigate('/home');
            setPopup('Per accedere alla pagina di gioco devi avviarne uno')
        }
    }, [gameSlug])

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


