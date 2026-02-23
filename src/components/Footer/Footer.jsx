import React from "react";
import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";
import './Footer.css'

const Footer = () => {
  return (
    <footer className="footer">

      <div className="footer-top">

        {/* about */}
        <div className="footer-box">
          <h3>ApiVerse</h3>
          <p>
            Explore live APIs including Weather, Movies, Food & Store — all in
            one modern platform.
          </p>
        </div>

        {/* links */}
        <div className="footer-box">
          <h4>Quick Links</h4>
          <a href="/">Home</a>
          <a href="/about">About</a>
          <a href="/contact">Contact</a>
        </div>

        {/* newsletter */}
        <div className="footer-box">
          <h4>Newsletter</h4>
          <p>Get updates about new APIs & features.</p>

          <div className="newsletter">
            <input type="email" placeholder="Enter your email" />
            <button>Subscribe</button>
          </div>
        </div>

      </div>

      <div className="footer-bottom">

        <div className="social">
          <FaGithub className="footer-icon"/>
          <FaLinkedin className="footer-icon"/>
          <FaEnvelope className="footer-icon"/>
        </div>

        <p>© 2026 ApiVerse. All rights reserved.</p>

      </div>

    </footer>
  );
};

export default Footer;