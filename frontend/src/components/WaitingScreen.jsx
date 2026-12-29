import Loader from './Loader';

export default function WaitingScreen({ code, admin }) {

    return (
        <div className="waiting-screen container">
            <h2>In attesa che <span>{admin}</span> ti accetti nella sua lobby <span>{code}</span></h2>
            <Loader />
        </div>
    )
}