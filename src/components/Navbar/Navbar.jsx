import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import './Navbar.css'

const Navbar = () => {
    const [showDrop, setShowDrop] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);

    const toggleMenu = () => {
        setMenuOpen(!menuOpen);
    };

    const closeMenu = () => {
        setMenuOpen(false);
        setShowDrop(false);
    };

    return (
        <div className='navbar'>
            {/* nav logo */}
            <div className="nav-logo">
                <Link to='/' onClick={closeMenu}><h3>Api<span>Verse</span></h3></Link>
            </div>

            {/* hamburger icon */}
            <div className={`hamburger ${menuOpen ? 'active' : ''}`} onClick={toggleMenu}>
                <span></span>
                <span></span>
                <span></span>
            </div>

            {/* nav links */}
            <div className={`nav-links ${menuOpen ? 'active' : ''}`}>
                <Link to='/' onClick={closeMenu}>Home</Link>

                {/* drop down */}
                <div className="dropdown" 
                    onMouseEnter={() => window.innerWidth > 992 && setShowDrop(true)} 
                    onMouseLeave={() => window.innerWidth > 992 && setShowDrop(false)}
                >
                    <span onClick={() => window.innerWidth <= 992 && setShowDrop(!showDrop)}>
                        Explore ▾
                    </span>
                    {showDrop && 
                        <div className='drop-menu'>
                            <Link to="/weather" onClick={closeMenu}>Weather</Link>
                            <Link to="/store" onClick={closeMenu}>Products</Link>
                            <Link to="/food" onClick={closeMenu}>Recipes</Link>
                            <Link to="/movie" onClick={closeMenu}>Movies</Link>
                        </div>
                    }
                </div>

                <Link to='/contact' onClick={closeMenu}>Contact</Link>
                <Link to='/about' onClick={closeMenu}>About</Link>
            </div>
        </div>
    )
}

export default Navbar