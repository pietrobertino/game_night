import { Link, useLocation, useNavigate } from "react-router-dom"
import logo from "../assets/logo.png"
import { Box, ChevronLeft } from 'react-bootstrap-icons'


export default function AppHeader() {


    const navigate = useNavigate();

    //faccio in modo che se clicco sul tasto della lobby apro e chiudo la pagina della lobby
    const location = useLocation();
    const targetPath = '/lobby';

    //se l'utente è già nella pagina della lobby
    const isAlreadyThere = location.pathname === targetPath;

    //setto la destinazione associata al tasto lobby (o ti rimanda indietro oppure ti porta alla pagina della lobby)
    const destination = isAlreadyThere ? (location.state?.from?.pathname || '/home') : targetPath;

    return (

        <header className="app-header">
            <nav className="app-header__nav">
                <div className="app-header__left">

                    {
                        (location.pathname !== '/home' && !location.pathname.startsWith('/games')) ?
                            <a onClick={() => { isAlreadyThere ? navigate(-1) : navigate('/home') }} className="app-header__logo d-flex align-items-center gap-2">
                                <ChevronLeft />
                                <img src={logo} alt="Game Night" />
                            </a>
                            :
                            <span className="app-header__logo">
                                <img src={logo} alt="Game Night" />
                            </span>
                    }

                </div>
                <Link to={destination} state={isAlreadyThere ? location.state : { from: location }} className="app-header__lobby">
                    <Box />
                    <span>Lobby</span>
                </Link>
            </nav>
        </header>
    )
}
