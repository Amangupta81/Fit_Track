import React from 'react';
import './UserFooter.css';
import {  BsLinkedin, BsGithub,  BsTwitter } from 'react-icons/bs';
import logo from '../images/fit_track_logo.jpg'
export default function UserFooter() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-top">
          <div className="footer-brand">
            <a href="/" className="brand-link">
              <img src={logo}alt="Fit Track Logo"className="brand-logo"/>
              <span className="brand-name">Fit Track</span>
            </a>
          </div>
          <div className="footer-links">
            <div className="footer-section">
              <h3 className="footer-title">About</h3>
              <ul>
                <li><a href="/about">Flowbite</a></li>
                <li><a href="/tailwind">Tailwind CSS</a></li>
              </ul>
            </div>
            <div className="footer-section">
              <h3 className="footer-title">Follow us</h3>
              <ul>
                <li><a href="https://github.com/Amangupta81" target="_blank" rel="noopener noreferrer">Github</a></li>
                <li><a href="https://www.linkedin.com/in/aman-guptaa-/" target="_blank" rel="noopener noreferrer">LinkedIn</a></li>
              </ul>
            </div>
            <div className="footer-section">
              <h3 className="footer-title">Legal</h3>
              <ul>
                <li><a href="/privacy-policy">Privacy Policy</a></li>
                <li><a href="/terms">Terms &amp; Conditions</a></li>
              </ul>
            </div>
          </div>
        </div>

        <hr className="footer-divider" />

        <div className="footer-bottom">
          <span className="footer-copy">
            © 2025 <a href="/">Fit Track™</a>. All Rights Reserved.
          </span>
          <div className="footer-icons">
            <a href="https://www.linkedin.com/in/aman-guptaa-/" aria-label="LinkedIn" target="_blank" rel="noopener noreferrer"><BsLinkedin /></a>
            <a href="https://twitter.com" aria-label="Twitter" target="_blank" rel="noopener noreferrer"><BsTwitter /></a>
            <a href="https://github.com/Amangupta81" aria-label="Github" target="_blank" rel="noopener noreferrer"><BsGithub /></a>
          </div>
        </div>
      </div>
    </footer>
  );
}
