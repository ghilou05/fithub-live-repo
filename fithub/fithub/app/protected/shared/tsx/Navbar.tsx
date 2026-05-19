import { faHouse, faUtensils, faDumbbell, faChartSimple } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import '../scss/navbar.scss';

export default function Navbar() {
    return (
        <div className="navbar">
            <div className="navbar__wrap">
                <div className="navbar__wrap__icon"><FontAwesomeIcon icon={faHouse} style={{color: "#71717a",}} /></div>
                <div className="navbar__wrap__text">HOME</div>
            </div>
            <div className="navbar__wrap">
                <div className="navbar__wrap__icon"><FontAwesomeIcon icon={faUtensils} style={{color: "#71717a",}} /></div>
                <div className="navbar__wrap__text">NUTRITION</div>
            </div>            
            <div className="navbar__wrap">
                <div className="navbar__wrap__icon"><FontAwesomeIcon icon={faDumbbell} style={{color: "#71717a",}} /></div>
                <div className="navbar__wrap__text">WORKOUTS</div>
            </div>            
            <div className="navbar__wrap">
                <div className="navbar__wrap__icon"><FontAwesomeIcon icon={faChartSimple} style={{color: "#71717a",}} /></div>
                <div className="navbar__wrap__text">ANALYTICS</div>
            </div>        
        </div>
    );
}