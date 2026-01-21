import { useState } from 'react';
import './../CSS/navbar.css'

function NavBar(){

    const [toggle, setToggle] = useState(false)
    const [isClosing, setClosing] = useState(false)

    const toggleHandler = () =>{
        if(toggle){
            setClosing(true)
            setTimeout(()=>{
                setClosing(false)
                setToggle(false)
            }, 200)
        }else{
            setToggle(true)
        }
    }

    return(
        <>
        <div className="navbar">
            <h2>Fictional Burger</h2>
            <div className='menu' onClick={toggleHandler}><i class="ri-menu-3-line"></i></div>
            <div className={`mobile-menu ${toggle ? 'active' : ''} ${isClosing ? 'closing' : ''}`}>
                <div className="close" onClick={toggleHandler}><i class="ri-close-large-line"></i></div>
                <div className="options">
                    <a href="#">Itroduction</a>
                    <a href="#">About Us</a>
                    <a href="#">Menu</a>
                    <a href="#">DoorDash(Special)</a>
                </div>
            </div>
        </div>
        </>
    )
}

export default NavBar;