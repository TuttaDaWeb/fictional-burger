import BurgerPhoto from './../../assets/Photos/burger1.jpg'
import './../CSS/aboutus.css'

function AboutUs({ref, ref2}){
    return(
        <>
        <div ref={ref} className="about">
            <img ref={ref2} src={BurgerPhoto} alt="burger" />
            <div className="desc-aboutus">
                <h1>About Us</h1>
                <h5>We are a Burger Restaurant that is always grad to serve you. Our <strong>Hamburgers</strong> are made with the professional and American aesthetic, which can make <strong>hamburgers</strong> joyful and tasteful</h5>
                <p><h5>We also serve all kinds of <strong>Hamburgers</strong> from Cheeseburger to McDonald's-like foods. They are our machines to power and enjoy our picky tastes. We hope yall enjoy fondly our Burgers.</h5></p>
            </div>
        </div>
        </>
    )
}

export default AboutUs;