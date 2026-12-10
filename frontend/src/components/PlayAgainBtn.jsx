import { useParams } from "react-router-dom"
import { useLobby } from "../contexts/LobbyContext";
import { useGame } from "../contexts/GameContext";
import api from "../api";
import { usePopup } from "../contexts/PopupContext";

export default function PlayAgainBtn() {

    const { gameSlug } = useParams();

    const { lobbyCode } = useLobby();
    const { gameSettings } = useGame();
    const { setAYSPopup, setPopup } = usePopup();

    function playAgain() {
        api.post(`/games/${lobbyCode}/start/${gameSlug}`, gameSettings)
            .then(() => setPopup('Nuova partita iniziata'))
            .catch(() => setPopup('Errore nell\'avvio della nuova partita'))
    }

    return (
        <button className=" btn-pill btn-pill--green" onClick={() => setAYSPopup({ show: true, message: 'Sicuro di voler iniziare un\'altra partita?', action: () => playAgain() })}>Gioca ancora</button>
    )
}