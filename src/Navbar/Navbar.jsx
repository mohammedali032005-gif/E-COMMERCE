import React from 'react'
import "./Navbar.css"
import {Link} from 'react-router-dom'

const Navbar = () => {
  return (
    <div>
      <div className="navbar-container">
        <Link to=''>home</Link>
        <Link to="/contact">contact</Link>
        <Link to="/cards">cards</Link>
        <Link to="/products">products</Link>
        <Link to="/cart">carts</Link>
      </div>
    </div>
  )
}

export default Navbar
