export default function Logo({light = false, maxWidth}){
    return (
        <div className="logo" style={{maxWidth: `${maxWidth}`}}>
            <img className="w-100" src={`${import.meta.env.BASE_URL}assets/icons/logo${light ? '-light' : ''}.png`} alt="" />   
        </div>
    );
}