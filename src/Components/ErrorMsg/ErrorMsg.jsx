import './ErrorMsg.css';

export default function ErrorMsg ({msg = ''}){
    return (
        <>
            <span className="err">{msg}</span>
        </>
    );
}