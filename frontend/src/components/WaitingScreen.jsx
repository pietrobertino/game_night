import Loader from './Loader';

export default function WaitingScreen({ code, admin }) {

    return (
        <div className="waiting-screen">
            <h2>In attesa che {admin} ti accetti nella sua lobby ({code})</h2>
            <Loader />
        </div>
    )
}