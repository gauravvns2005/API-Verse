import React from 'react'
import './HowItWork.css'

const HowItWork = () => {
  return (
    <div className='how' id='how'>
        <h2 className='how-title'>How It Works</h2>
        <p className='how-sub'>Start exploring APIs in just three simple steps.</p>

        <div className="how-grid">

            <div className="how-card">
                <span>01</span>
                <h3>Select API</h3>
                <p>Choose Weather, Movies, Food or Store.</p>
            </div>

            <div className="how-card">
                <span>02</span>
                <h3>Search</h3>
                <p>Enter city, movie or product name.</p>
            </div>

            <div className="how-card">
                <span>03</span>
                <h3>Get Results</h3>
                <p>View live data fetched from APIs.</p>
            </div>
        </div>
    </div>
  )
}

export default HowItWork
