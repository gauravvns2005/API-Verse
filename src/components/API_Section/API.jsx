import React from 'react'
import { Link } from 'react-router-dom';
import './API.css'
import { WiDaySunny } from "react-icons/wi";
import { MdMovie } from "react-icons/md";
import { FaHamburger, FaShoppingCart } from "react-icons/fa";

const API = () => {
  return (
    <div className='api'>
      <h2>Explore Available APIs</h2>
      <p className='api-sub'>Choose a category and start searching instantly.</p>

      <div className="api-grid">
        
        <div className="api-card">
            <WiDaySunny className='api-icon'/>
            <h3>Weather</h3>
            <p>Check live weather of any city.</p>
            <Link to='/weather'><button>Check Weather</button></Link>
        </div>

        <div className="api-card">
            <MdMovie className='api-icon'/>
            <h3>Movies</h3>
            <p>Browse trending movies.</p>
            <Link to='/movie'><button>Browse Movies</button></Link>
        </div>

        <div className="api-card">
            <FaHamburger className='api-icon'/>
            <h3>Food</h3>
            <p>Search delicious recipes.</p>
            <Link to='/food'><button>View Recipes</button></Link>
        </div>

        <div className="api-card">
            <FaShoppingCart className='api-icon'/>
            <h3>Store</h3>
            <p>Explore products.</p>
            <Link to='/store'><button>Shop Products</button></Link>
        </div>
      </div>
    </div>
  )
}

export default API
