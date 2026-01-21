import BurgerMianPart from './../../assets/burger-icon 2.png'
import './../CSS/mainPart.css'

function MainPart(){
    return(
        <>
        <div className="mainPart">
            <div className="imgMainPart">
                <img src={BurgerMianPart} alt="" />
            </div>
            <div className="mainPartTexts">
                <h1>Fictional Burger Restaurant</h1>
                <div className="desc">
                    <p>At LA Population Burgers, we believe every bite should tell the story of Los Angeles — bold, diverse, and unforgettable. Born in the heart of LA, our restaurant celebrates the city’s vibrant culture by serving handcrafted burgers inspired by its people, neighborhoods, and flavors.</p>
                </div>
            </div>
        </div>
        </>
    )
}

export default MainPart;