import { useEffect } from 'react';
import { bouncy } from 'ldrs';

export default function Loader({ wakingUp }) {

    useEffect(() => {
        bouncy.register();
    }, []);

    return (
        <div className={wakingUp ? 'loader container' : 'loader'}>
            {
                wakingUp &&
                <h3>In attesa che il server si accenda, potrebbero volerci 30 secondi</h3>
            }
            <l-bouncy color="#e8902a" size="100"></l-bouncy>
        </div>
    )
}
