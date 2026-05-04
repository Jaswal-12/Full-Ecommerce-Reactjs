
import React from 'react'
import { Link } from 'react-router-dom';
import './Navbar.css'

const Navbar = () => {
  return (
    <div>
    <div className='nav'>
        <div className='logo'>Clothify</div>
      <ul>
         <Link to="/">Home</Link>
        <Link to="/products">Products</Link>
        <Link to="/contact">Contact</Link>
        <Link to="/cart">Cart</Link>
        <Link to="/about">About</Link>
        {/* <Link to="/ai">Ai</Link> */}
        </ul>
    </div>
    <div>
      {/* <Dummy/> */}
       {/* <Hero/> */}
        {/* <Footer/> */}
    </div>

     </div>
  )
}

export default Navbar;