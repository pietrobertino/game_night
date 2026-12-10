import { useParams } from "react-router-dom";
import { useLobby } from "../contexts/LobbyContext"
import api from "../api";
import { usePopup } from "../contexts/PopupContext";

export default function StopGameBtn() {

    const { lobbyCode } = useLobby();
    const { setAYSPopup } = usePopup();
    const { gameSlug } = useParams();

    function stopGame() {
        api.patch(`/games/${lobbyCode}/stop/${gameSlug}`)

    }

    return (
        <button className="btn-pill btn-pill--red" onClick={() => setAYSPopup({ show: true, message: 'Sei sicuro di voler terminare il gioco?', action: () => stopGame() })}> Termina gioco</button >
    )
}