import Burger1 from './../../assets/Photos/burger3.jpg'
import Burger2 from './../../assets/Photos/burger2.jpg'
import Burger5 from './../../assets/Photos/burger 5.jpg'
import Burger6 from './../../assets/Photos/burger 6.jpg'
import FrenchFries from './../../assets/Photos/french fries.jpg'
import Nuggets from './../../assets/Photos/nuggets.jpg'
import OrangeJuice from './../../assets/Photos/orange juice.jpg'
import OnionRings from './../../assets/Photos/onion-rings.jpg'
import RaspBerryJuice from './../../assets/Photos/raspberry juice.jpg'
import './../CSS/menu.css'

function Menu(){

    const menuItems = { 
        menu: [
            {
            typeName: 'Burgers',
            menuType: [
                { name: "Cheeseburger", img: Burger1, price: '$5.99' },
                { name: "Crazy Burger", img: Burger2, price: '$7.99' },
                { name: "Incredible Burger", img: Burger5, price: '$12.99' },
                { name: "Elegant Burger", img: Burger6, price: '$7.79'},
            ]
        },{
            typeName: 'Additionals',
            menuType: [
                { name: 'French Fries', img: FrenchFries, price: '$1.99' },
                { name: 'Crispy Nuggets', img: Nuggets, price: '$3.99' },
                { name: 'Onion Rings', img: OnionRings, price: '$2.99' },
            ]
        },{
            typeName: 'Beverages',
            menuType: [
                { name: 'Orange Juice', img: OrangeJuice, price: '$0.59' },
                { name: 'Raspberry Juice', img: RaspBerryJuice, price: '$0.39' },
            ]
        }
        ]
    }

    return(
        <>
        <div className="menu-2">
            <h1>Menu Items</h1>
            <ul>
            {menuItems.menu.map((type) => (
                <div className="menuType" key={type.typeName}>
                    <h2>{type.typeName}</h2>
                    <div className='carousel'>
                        <div className="group">
                            {type.menuType.map((item) => (
                                <div className="menuItem" key={item.name}>
                                    <img src={item.img} alt="" />
                                    <h3>{item.name} <span>{item.price}</span></h3>
                                </div>
                            ))}
                        </div>
                        <div aria-hidden='true' className="group">
                            {type.menuType.map((item) => (
                                <div className="menuItem" key={item.name + '-clone'}>
                                    <img src={item.img} alt="" />
                                    <h3>{item.name} <span>{item.price}</span></h3>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            ))}
            </ul>
        </div>
        </>
    )
}

export default Menu;