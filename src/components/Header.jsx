import React from 'react'
// import {Link} from react-router-dom

function Header() {
  return (
    <div>
        <h1>TRENDIN HEADER</h1>
        <nav>
            <Link to="/">Home</Link>
            <Link to="/About">About</Link>
            <Link to="Contact/">Contact</Link>
        </nav>
    </div>
  )
}

export default Header