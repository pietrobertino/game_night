import 'ldrs/bouncy'

export default function Loader({ wakingUp }) {
    return (
        <div className="loader">
            {
                wakingUp &&
                <h3>In attesa che il server si accenda (non pagherò la versione premium)</h3>
            }
            <l-bouncy color="#e8902a" size="100"></l-bouncy>
        </div>
    )
}
