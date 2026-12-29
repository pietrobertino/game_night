import { createContext, useContext, useEffect, useState } from 'react';
import api from '../api';
import { socket } from '../socket';
import Loader from '../components/Loader';

const AuthContext = createContext();

export function AuthProvider({ children }) {
    const [user, setUser] = useState(null);       // utente loggato (null = nessuno)
    const [loading, setLoading] = useState(true); // true finché non sappiamo se c'è una sessione
    const [wakingUp, setWakingUp] = useState(false); // Nuovo stato per avvisare l'utente
    const [waiting, setWaiting] = useState(false);
    const [favs, setFavs] = useState([]);

    // All'apertura del sito: chiedo al server se il cookie è valido
    useEffect(() => {
        let isMounted = true;
        let retryTimeout;

        // Se dopo 4 secondi non ha ancora risposto, sappiamo che Render si sta svegliando
        const wakeUpTimer = setTimeout(() => {
            if (isMounted) setWakingUp(true);
        }, 4000);

        const checkSession = async () => {
            try {
                const res = await api.get('/accounts/me', { timeout: 5000 });
                if (!isMounted) return;

                setFavs(res.data.favs);
                setUser(res.data.user); // { id, nickname, account_type, lobby_code, admin_id , admission_status }
                if (res.data.user?.admission_status === 'pending') setWaiting(true);
                socket.connect();

                clearTimeout(wakeUpTimer);
                setWakingUp(false);
                setLoading(false);
            } catch (err) {
                if (!isMounted) return;

                // Se il server ha risposto 401 (o 403), è SVEGLIO ma l'utente non ha sessione
                if (err.response && (err.response.status === 401 || err.response.status === 403)) {
                    clearTimeout(wakeUpTimer);
                    setWakingUp(false);
                    setLoading(false);
                } else {
                    // Errore di rete, timeout o 502/503: Render si sta ancora avviando!
                    // NON mettiamo loading a false, riproviamo tra 3 secondi
                    setWakingUp(true);
                    retryTimeout = setTimeout(checkSession, 3000);
                }
            }
        };

        checkSession();

        return () => {
            isMounted = false;
            clearTimeout(wakeUpTimer);
            clearTimeout(retryTimeout);
        };
    }, []);




    // Da chiamare dopo registrazione, login o guest
    const login = (userData) => {
        const userObj = userData.user || userData;
        const favsObj = userData.favs || [];

        setUser(userObj);
        setFavs(favsObj);

        // Assicuriamoci che il socket sia connesso
        if (!socket.connected) {
            socket.connect();
        }
    };

    const logout = async () => {
        try {
            await api.post('/accounts/logout');
        } catch (err) {
            console.error('Logout fallito:', err.response?.status, err.response?.data);
        } finally {
            socket.disconnect();
            setUser(null);
        }
    };

    return (
        <AuthContext.Provider value={{ user, wakingUp, loading, login, logout, setUser, favs, setFavs, waiting, setWaiting }}>
            {(loading || wakingUp) ? <Loader wakingUp={wakingUp} /> : children}
        </AuthContext.Provider>
    );
}

export const useAuth = () => useContext(AuthContext);




