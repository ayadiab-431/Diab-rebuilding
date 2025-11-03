import './LinkPath.css';
import { Link } from 'react-router-dom';

export default function LinkPath ({path, pathName}){
    return(
        <>
            <div className="link-container">
                <Link to={path} id="link">{pathName}</Link>
            </div>
        </>
    );
}