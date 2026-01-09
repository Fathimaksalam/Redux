import React from 'react'
import { useSelector } from 'react-redux'
import { Link } from 'react-router-dom'

const Header = () => {
    const cartItems = useSelector((store) => store.cart.items)
  return (
    <div className='header'>
        <ul className='nav-items'>
            <li className='nav'>
                <Link to={"/"}>Home</Link>
            </li>
            <li className='nav'>
                <Link to={"/about"}>About</Link>
            </li>
            <li className='nav'>
                <Link to={"/cart"}>Cart - {cartItems.length} Items</Link>

            </li>
        </ul>
    </div>
  )
}

export default Header