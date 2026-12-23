import { useState } from "react";
import api from "../../api";
import GuessAlert from "../../components/GuessAlert";
import { useGame } from "../../contexts/GameContext"
import { useLobby } from "../../contexts/LobbyContext";
import { usePopup } from "../../contexts/PopupContext";

export default function ImpostorScreen() {

    const { gameData, gameChanges } = useGame();
    const { lobbyCode } = useLobby();
    const { setAYSPopup } = usePopup();
    const [change, setChange] = useState('');

    //chiamata api per indovinare
    function guessWord() {
        setChange('guess');
        api.post(`/games/${lobbyCode}/changes/impostore`, change)
            .then(() => console.log('suca'))
            .catch(err => console.log(err))
    }

    return (
        <>
            {
                gameChanges === 'guess' ?
                    <GuessAlert />
                    :
                    <>
                        <h2 className="game-page__title pb-3">Il tuo ruolo:</h2>
                        <article className="role-card">
                            <img className="role-card__image" src={`/games/impostor/${gameData.role}.svg`} alt={gameData.role} />
                            <h3 className="role-card__name">{gameData.role}</h3>
                        </article>

                        {
                            gameData.role === 'impostore' ?

                                <section className="game-page__hint">
                                    <div>
                                        <h2 className="game-page__title">Suggerimento:</h2>
                                        <p className="game-page__hint-word">{gameData.hint}</p>
                                    </div>

                                    <div className=" d-flex align-items-center gap-3">
                                        {/* <button type="button" className="btn-pill btn-pill--red" onClick={guessWord}>Indovina</button> */}
                                        <button type="button" className="btn-pill btn-pill--orange" disabled={true}>Votazione</button>
                                    </div>
                                </section >

                                :

                                <section className="game-page__hint">
                                    <div>
                                        <h2 className="game-page__title">Parola:</h2>
                                        <p className="game-page__hint-word">{gameData.word}</p>
                                    </div>

                                    <button type="button" className="btn-pill btn-pill--orange" disabled={true}>Votazione</button>

                                </section >
                        }
                    </>
            }
        </>
    )
}