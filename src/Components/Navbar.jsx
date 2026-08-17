import { Button } from 'bootstrap'
import React from 'react'
import { Link } from 'react-router-dom'

const Navbar = ({ theme, changeTheme}) => {
  return (

    
    <div className='navcss' >
      <Link to="/" className='link'>Home</Link>
      <Link to="/Products" className='link'>Products</Link>
      <Link to="/Cart" className='link'>Cart</Link>
      <Link to="/Login" className='link'>Login</Link>
      <Link to="/Register" className='link'>Register</Link>

      <button onClick={changeTheme}>{theme === "light" ? "Dark Mode" : "Light mode"}</button>
    </div>
  );
};

export default Navbar
