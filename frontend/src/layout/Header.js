import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import fit_logo from '../images/fit_track_logo.jpg';
import './Header.css';

function Header() {
  const navigate = useNavigate();
  const [activeSection, setActiveSection] = useState('');

  useEffect(() => {
    const sections = document.querySelectorAll("section[id]");

    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      {
        threshold: 0.5,
      }
    );

    sections.forEach(section => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="ezy__nav2">
      <nav className="navbar navbar-expand-lg py-3 bg-white fixed-top">
        <div className="container">
          <a className="navbar-brand" href="/">
            <img
              src={fit_logo}
              alt="Fit Track Logo"
              style={{ height: '50px', marginRight: '10px' }}
            />
            <span style={{
              fontSize: '1.5rem',
              fontWeight: '700',
              fontFamily: 'Poppins, sans-serif',        // extra bold
              letterSpacing: '0.5px'
            }}>
              Fit Track</span>
          </a>
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarText"
            aria-controls="navbarText"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span>
              <span></span>
            </span>
          </button>
          <div className="collapse navbar-collapse" id="navbarText">
            <ul className="navbar-nav ms-auto mb-2 mb-lg-0 mt-4 mt-lg-0">
              <li className="nav-item">
                <a className={`nav-link ${activeSection === '' ? 'active' : ''}`} href="/home" style={{
                  fontSize: '1.2rem', fontWeight: '500', fontFamily: 'Poppins, sans-serif'
                }}>Home</a>
              </li>
              <li className="nav-item">
                <a className={`nav-link ${activeSection === 'features' ? 'active' : ''}`} href="#features" style={{
                  fontSize: '1.2rem', fontWeight: '500', fontFamily: 'Poppins, sans-serif'
                }}>Features</a>
              </li>
              <li className="nav-item">
                <a className={`nav-link ${activeSection === 'why-us' ? 'active' : ''}`} href="#why-us" style={{
                  fontSize: '1.2rem', fontWeight: '500', fontFamily: 'Poppins, sans-serif'
                }}>Why us?</a>
              </li>
              <li className="nav-item">
                <a className={`nav-link ${activeSection === 'faqs' ? 'active' : ''}`} href="#faqs" style={{
                  fontSize: '1.2rem', fontWeight: '500', fontFamily: 'Poppins, sans-serif'
                }}>FAQ'S</a>
              </li>
              <li className="nav-item">
                <a className={`nav-link ${activeSection === 'review' ? 'active' : ''}`} href="#review" style={{
                  fontSize: '1.2rem', fontWeight: '500', fontFamily: 'Poppins, sans-serif'
                }}>Review</a>
              </li>
            </ul>
            <ul className="navbar-nav flex-row mb-2 mb-lg-0 ms-lg-3">
              <li className="nav-item me-2">
                <button className="btn btn-primary" onClick={() => navigate('/register')}>
                  Sign Up
                </button>
              </li>
              <li className="nav-item">
                <button className="btn btn-outline-primary" onClick={() => navigate('/login')}>
                  Log In
                </button>
              </li>
            </ul>
          </div>
        </div>
      </nav>
    </div>
  );
}

export default Header;
