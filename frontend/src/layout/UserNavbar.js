import { Link } from 'react-router-dom';
import logo from '../images/fit_track_logo.jpg';
import { useEffect, useState } from 'react';
import './UserNavbar.css';

function UserNavbar() {
  const [userName, setUserName] = useState('');

  useEffect(() => {
    const userData = JSON.parse(localStorage.getItem('user'));
    if (userData && userData.name) {
      setUserName(userData.name);
    }
  }, []);

  return (
    <nav className="navbar navbar-expand-lg user-navbar fixed-top" id="navbar">
      <div className="container">
        <Link className="navbar-brand" to="/home">
          <img
            src={logo}
            alt="Fit Track Logo"
            className="me-2"
          />
          <span>Fit Track</span>
        </Link>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarSupportedContent"
          aria-controls="navbarSupportedContent"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarSupportedContent">
          <ul className="navbar-nav ms-auto mb-2 mb-lg-0 align-items-center">
            <li className="nav-item"><Link className="nav-link" to="/home">Home</Link></li>
            <li className="nav-item"><Link className="nav-link" to="/dashboard">Dashboard</Link></li>
            <li className="nav-item"><Link className="nav-link" to="/sleeptracker">Sleep</Link></li>
            <li className="nav-item"><Link className="nav-link" to="/workouttracker">Workout</Link></li>
            <li className="nav-item"><Link className="nav-link" to="/nutrition">Nutrition</Link></li>
            <li className="nav-item"><Link className="nav-link" to="/mystats">Stats</Link></li>
            <li className="nav-item"><Link className="nav-link" to="/calculate">BMI</Link></li>
          </ul>

          <div className="dropdown ms-lg-4">
            <a href="#" className="d-flex align-items-center dropdown-toggle" data-bs-toggle="dropdown">
              <img
                src="https://img.icons8.com/color/48/000000/user-male-circle--v1.png"
                alt="Profile"
                width="40"
                height="40"
                className="rounded-circle shadow-sm"
              />
            </a>
            <ul className="dropdown-menu dropdown-menu-end animate slideIn">
              <li className="dropdown-item-text">Hi, {userName || "User"}!</li>
              <li><hr className="dropdown-divider" /></li>
              <li><Link className="dropdown-item" to="/profile">Profile</Link></li>
              <li><Link className="dropdown-item text-danger" to="/logout">Logout</Link></li>
            </ul>
          </div>
        </div>
      </div>
    </nav>
  );
}

export default UserNavbar;
