import React from "react";
import { Link } from "react-router-dom";
import "./Hero.css";
import heroImg from "../../assets/hero-img.png";

const Hero = () => {
  return (
    <div className="hero">
      {/* left side */}
      <div className="hero-left">
        <h1>
          Explore Real-Time APIs in
          <br /> <span> One Place</span>
        </h1>
        <p>Movies, Weather, Food & Products — powered by live APIs.</p>
        <p className="hero-sub">
          Discover real-time data from Movies, Weather, Food & Products — all in
          one modern platform. Built for speed, simplicity, and seamless API
          exploration for developers and learners.
        </p>

        {/*btns  */}
        <div className="hero-btns">
          <Link to="/weather" className="get-started">
            Scroll to Explore ↓
          </Link>
          {/* <Link to='#how' className='api-btn'>Browse APIs</Link> */}
        </div>
      </div>

      {/* right */}
      <div className="hero-right">
        <img src={heroImg} alt="" />
      </div>
    </div>
  );
};

export default Hero;
