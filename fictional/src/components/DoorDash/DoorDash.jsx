import DoorDashImage from './../../assets/Photos/others/doordash-sign-red-view-counter-point-sale-kiosk-local-restaurant-advertising-delivery-available-174236001.webp'
import './../CSS/doordash.css'

function DoorDash(){
    return(
        <>
        <div className="doordash">
            <div className="imgDoorDash">
                <img src={DoorDashImage} alt="" />
            </div>
            <div className="descDoorDash">
                <h2>We Develiver with <span>DoorDash</span></h2>
            </div>
        </div>
        </>
    )
}

export default DoorDash;