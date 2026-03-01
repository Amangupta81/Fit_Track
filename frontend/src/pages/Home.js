import { useEffect, useState } from 'react';
import UserNavbar from '../layout/UserNavbar';
import UserFooter from '../layout/UserFooter';
import { Link } from 'react-router-dom';
import sleepImage from '../images/sleep-tracker-study.jpg';
import './Home.css';

function Dashboard() {
  const [userName, setUserName] = useState('User');

  useEffect(() => {
    // animated entrance
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate-fade-up');
        }
      });
    }, { threshold: 0.1 });

    document.querySelectorAll('.animate-on-scroll').forEach(el => observer.observe(el));

    // Get user name
    const userData = JSON.parse(localStorage.getItem('user'));
    if (userData && userData.name) {
      setUserName(userData.name);
    }
  }, []);

  return (
    <div className="home-container">
      <UserNavbar />

      {/* Hero Section */}
      <section className="hero-section">
        <div className="container">
          <h1 className="hero-title animate-on-scroll">Welcome back, {userName}!</h1>
          <p className="hero-subtitle animate-on-scroll delay-100">
            Ready to crush your goals today? Your personal fitness journey continues here.
          </p>
          <Link to="/workouttracker" className="btn hero-btn animate-on-scroll delay-200">
            Start Workout <i className="fas fa-arrow-right ms-2"></i>
          </Link>
        </div>
      </section>

      <div className="container">
        {/* Quick Stats / Dashboard Preview */}
        <div className="stats-container animate-on-scroll delay-100">
          <div className="stat-card">
            <div className="stat-icon bg-orange">
              <i className="fas fa-fire"></i>
            </div>
            <div className="stat-info">
              <h3>--</h3>
              <p>Calories Burned</p>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon bg-blue">
              <i className="fas fa-shoe-prints"></i>
            </div>
            <div className="stat-info">
              <h3>--</h3>
              <p>Steps Taken</p>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon bg-purple">
              <i className="fas fa-bed"></i>
            </div>
            <div className="stat-info">
              <h3>--</h3>
              <p>Hours Slept</p>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon bg-pink">
              <i className="fas fa-weight"></i>
            </div>
            <div className="stat-info">
              <h3>--</h3>
              <p>Current Weight</p>
            </div>
          </div>
        </div>

        {/* Features Grid */}
        <div className="features-section">
          <div className="section-header animate-on-scroll">
            <h2>Explore Features</h2>
          </div>

          <div className="row g-4">
            {/* Workout */}
            <div className="col-md-6 col-lg-3 animate-on-scroll">
              <div className="feature-card-modern">
                <div className="feature-img-wrapper">
                  <img src="https://images.unsplash.com/photo-1517836357463-d25dfeac3438?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80" alt="Workout" />
                </div>
                <div className="feature-content">
                  <div className="feature-icon-overlay">
                    <i className="fas fa-dumbbell"></i>
                  </div>
                  <h3>Workout Tracker</h3>
                  <p>Log your exercises, sets, and reps to build strength and endurance.</p>
                  <Link to="/workouttracker" className="feature-btn">Track Workout</Link>
                </div>
              </div>
            </div>

            {/* Sleep */}
            <div className="col-md-6 col-lg-3 animate-on-scroll delay-100">
              <div className="feature-card-modern">
                <div className="feature-img-wrapper">
                  <img src={sleepImage} alt="Sleep" />
                </div>
                <div className="feature-content">
                  <div className="feature-icon-overlay">
                    <i className="fas fa-moon"></i>
                  </div>
                  <h3>Sleep Tracker</h3>
                  <p>Monitor your sleep patterns to improve rest and recovery.</p>
                  <Link to="/sleeptracker" className="feature-btn">Track Sleep</Link>
                </div>
              </div>
            </div>

            {/* Nutrition */}
            <div className="col-md-6 col-lg-3 animate-on-scroll delay-200">
              <div className="feature-card-modern">
                <div className="feature-img-wrapper">
                  <img src="https://images.unsplash.com/photo-1490645935967-10de6ba17061?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80" alt="Nutrition" />
                </div>
                <div className="feature-content">
                  <div className="feature-icon-overlay">
                    <i className="fas fa-apple-alt"></i>
                  </div>
                  <h3>Nutrition Goals</h3>
                  <p>Plan your meals and track calories for a balanced diet.</p>
                  <Link to="/nutrition" className="feature-btn">Plan Meals</Link>
                </div>
              </div>
            </div>

            {/* BMI */}
            <div className="col-md-6 col-lg-3 animate-on-scroll delay-300">
              <div className="feature-card-modern">
                <div className="feature-img-wrapper">
                  <img src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80" alt="BMI" />
                </div>
                <div className="feature-content">
                  <div className="feature-icon-overlay">
                    <i className="fas fa-calculator"></i>
                  </div>
                  <h3>Calculate BMI</h3>
                  <p>Instant body mass index calculation to check your health status.</p>
                  <Link to="/calculate" className="feature-btn">Check BMI</Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <UserFooter />
    </div>
  );
}

export default Dashboard;
