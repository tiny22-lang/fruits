import React from 'react'
import { NavLink } from 'react-router-dom'


const NavBarLink = () => {
  return (
    <div className='navbar'>
      <div>
        <h1>fresh fruits .</h1>
      </div>
      <div className='navbar-links'>
        <NavLink to='/' className='navbar-link'>Show Fruits</NavLink>
        <NavLink to='/addFruit' className='navbar-link'>Add Fruit</NavLink>
      </div>
    </div>
  )
}

export default NavBarLink